from fastapi.openapi.utils import status_code_ranges
from fastapi import FastAPI, HTTPException 
from fastapi.middleware.cors import CORSMiddleware 
from pydantic import BaseModel, Field
from dotenv import load_dotenv 
import os 
import re
from typing import Any, TypedDict, Annotated
import json 

from langchain_groq import ChatGroq
from langchain_openrouter import ChatOpenRouter
from langchain.messages import SystemMessage, HumanMessage, AIMessage
from langgraph.graph import StateGraph, START, END 
from langgraph.checkpoint.memory import MemorySaver
from langgraph.graph.message import add_messages

load_dotenv() 

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
llm = ChatGroq(
    model="openai/gpt-oss-20b",
    temperature=0,
    api_key=os.getenv("GROQ_API_KEY"),
)
    
# 1. Incoming requests from React
class ChatRequest(BaseModel):
    message: str 
    thread_id: str = "default_user_1"
    products: list[dict[str, Any]] = Field(default_factory=list)

# 2. Data passed between Langgraph Nodes ( State ) 
class ChatState(TypedDict):
    messages: Annotated[list, add_messages]
    products: list[dict[str, Any]]
    relevant_products: list[dict[str,Any]]
    actions: list[dict[str, Any]]

# 3. Retrieve the products matching the question (node 1)
def retrieve_relevant_products(state: ChatState):
    question = state["messages"][-1].content.lower()
    products = state["products"]
    
    category_map = {
        "tv": "tvs", "tvs": "tvs", "television": "tvs",
        "phone": "mobile phones", "phones": "mobile phones", "mobile": "mobile phones", "smartphone": "mobile phones",
        "cloth": "clothes", "clothes": "clothes", "shirt": "clothes", "apparel": "clothes",
        "hat": "hats", "hats": "hats", "cap": "hats",
        "access": "accessories", "accessories": "accessories", "watch": "accessories", "earbud": "accessories"
    }
    
    category = None
    for key, val in category_map.items():
        if key in question:
            category = val
            break

    # Basic budget extraction
    match = re.search(
        r"(?:under|below|less than)\s*\$?\s*(\d+(?:\.\d+)?)",
        question
    )
    max_price = float(match.group(1)) if match else None

    if not category and max_price is None and "in stock" not in question:
        # If it's a conversational follow-up and we already have products in context, keep them.
        if state.get("relevant_products"):
            return {}
        else:
            # If no context, just provide a general sample
            return {"relevant_products": products[:10]}

    # Filter the product catalog
    candidates = products

    if category:
        candidates = [
            p for p in candidates
            if p.get("category", "").lower() == category
        ]

    if max_price is not None:
        candidates = [
            p for p in candidates
            if isinstance(p.get("price"), (int, float))
            and p["price"] <= max_price
        ]

    if "in stock" in question or "available" in question:
        candidates = [
            p for p in candidates if p.get("inStock") is True
        ]

    # Keep the result small enough for the LLM
    return {"relevant_products": candidates[:10]}

# 4. Generates answer from the retrieved products (node 2)
async def generate_answer(state: ChatState):
    # Minify the product context to strictly necessary fields to avoid token limits
    minified_products = []
    for p in state.get("relevant_products", []):
        minified_products.append({
            "id": p.get("id"),
            "name": p.get("name"),
            "price": p.get("price"),
            "category": p.get("category"),
            "inStock": p.get("inStock"),
            "rating": p.get("rating")
        })

    product_context = json.dumps(minified_products, ensure_ascii=False)
    
    sys_msg = SystemMessage(
        content=(
            "You are a helpful, professional shopping assistant. "
            "Recommend products ONLY from the supplied catalog. "
            "Use their actual prices, ratings, stock, and specs. "
            "FORMATTING RULES:\n"
            "- NEVER use markdown tables. They look terrible on mobile.\n"
            "- Always present lists as clean, numbered lists (1., 2., 3.).\n"
            "- For each item, put the Name in **bold**, followed by Price and a VERY brief 1-sentence summary.\n"
            "- Do NOT output the entire spec sheet or every detail unless explicitly requested by the user.\n"
            "- Keep answers structured, pleasing to the eyes, and easy to read.\n\n"
            f"Here are the currently relevant matching products from the catalog (DO NOT invent products): {product_context}\n\n"
            "ACTIONS:\n"
            "You can trigger UI actions by outputting a JSON array of action objects at the very end of your response.\n"
            "```json\n"
            "[\n  { \"action\": \"ADD_TO_CART\", \"product_id\": \"123\" },\n  { \"action\": \"CHECKOUT\" }\n]\n"
            "```\n"
            "Available actions:\n"
            "- `ADD_TO_CART` (requires `product_id`)\n"
            "- `REMOVE_FROM_CART` (requires `product_id`)\n"
            "- `CHECKOUT` (to buy items in cart)\n"
            "- `RETURN_LAST_ORDER` (to return/cancel the most recent order)\n"
            "- `OPEN_CART` (to view cart)\n"
            "- `OPEN_ORDERS` (to view past orders)\n"
            "- `OPEN_RETURNS` (to view returned items)\n"
            "Only output the JSON block if the user explicitly requests one of these actions."
        )
    )

    recent_messages = state["messages"][-6:]
    messages = [sys_msg] + recent_messages

    response = await llm.ainvoke(messages)
    text_content = response.content
    actions = []

    # Parse for the JSON action block
    json_match = re.search(r"```json\s*(\[.*?\]|\{.*?\})\s*```", text_content, flags=re.DOTALL)
    if json_match:
        try:
            action_data = json.loads(json_match.group(1))
            if isinstance(action_data, dict):
                action_data = [action_data]
                
            for act in action_data:
                act_type = act.get("action")
                if act_type:
                    actions.append({
                        "type": act_type,
                        "product_id": act.get("product_id")
                    })
            # Remove the json block from the visible text so the user doesn't see it
            text_content = text_content[:json_match.start()].strip()
        except Exception:
            pass

    return {"messages": [AIMessage(content=text_content)], "actions": actions}

# 5. Build Graph 
graph = StateGraph(ChatState) 
graph.add_node("retrieve_relevant_products", retrieve_relevant_products)
graph.add_node("generate_answer", generate_answer) 
graph.add_edge(START,"retrieve_relevant_products")
graph.add_edge("retrieve_relevant_products","generate_answer" )
graph.add_edge("generate_answer", END)

memory = MemorySaver()
workflow = graph.compile(checkpointer=memory)

## Endpoint to receive user messages and return AI responses (code of post request written in api.js in frontend)
@app.post("/api/chat")
async def chat_endpoint(request: ChatRequest):
    if not request.message: 
        raise HTTPException(status_code = 400, detail= "message cannot be empty")
    try:
        config = {"configurable": {"thread_id": request.thread_id}}
        
        result = await workflow.ainvoke({
            "messages": [HumanMessage(content=request.message)],
            "products": request.products,
        }, config=config)

        final_message = result["messages"][-1].content

        return {
            "text": final_message,
            "actions": result.get("actions", []),
        }
    
    except Exception as e:
        import traceback
        traceback.print_exc()
        raise HTTPException(
            status_code=500,
            detail=f"Unable to generate a response: {str(e)}",
        )

@app.get("/")
async def root():
    return {"message": "Welcome to the AI-Powered E-Commerce Platform"}
