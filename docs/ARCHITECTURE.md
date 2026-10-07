# System Architecture

## System Flow
The architecture is designed to decouple the frontend UI from the complex AI processing on the backend.
1. **User Action**: The user interacts with the React frontend (e.g., browsing products, typing in the chat widget).
2. **API Request**: The Vite application sends REST/WebSocket requests to the FastAPI backend.
3. **Agent Orchestration**: The FastAPI backend routes the request to the LangGraph AI agent.
4. **Data Retrieval (RAG)**: For product queries, the agent queries the Vector Store to retrieve contextually relevant product embeddings.
5. **Execution**: The agent either streams a conversational response back or executes a specific tool (like adding an item to the cart or checking out).
6. **UI Update**: The frontend receives the response and updates the React state (e.g., Cart context).

## Frontend State Management (Sprint 1 Complete)
The React frontend utilizes a global `CartContext` to manage the entire mock e-commerce flow seamlessly without a backend yet:
- **Cart Pipeline**: Products are added to the `cart` array. The UI reflects the count and total immediately.
- **Checkout Pipeline**: The `checkout()` function moves items from the `cart` to the `orders` array, generating unique order and item IDs, simulating a successful purchase.
- **Returns Pipeline**: The `returnItem()` function locates an item in `orders`, extracts it, recalculates the order total, and pushes it into the `returns` array.
- **Filtering**: Real-time filtering is handled by listening to both `activeCategory` (sub-nav buttons) and `searchQuery` (autocomplete search bar).

## Data Schema (RAG-Ready)
The product catalog is structured precisely for semantic vector embedding. Each of the 100 generated products contains rich metadata:
```json
{
  "id": "prod-001",
  "name": "Sony WH-1000XM5 Wireless Headphones - Standard Edition",
  "brand": "Sony",
  "category": "Accessories",
  "price": 399.99,
  "rating": 4.8,
  "reviewCount": 1420,
  "image": "https://images.unsplash.com/...",
  "inStock": true,
  "description": "Industry-leading noise canceling with two processors...",
  "features": ["Industry-leading ANC", "30-hour battery", "Multipoint connection"],
  "specs": {
    "connectivity": "Bluetooth 5.2",
    "weight": "250g",
    "variant": "Standard Edition"
  }
}
```

## LangGraph Design (Upcoming)
### State Schema
```python
from typing import TypedDict, Annotated, Sequence
from langchain_core.messages import BaseMessage
import operator

class AgentState(TypedDict):
    messages: Annotated[Sequence[BaseMessage], operator.add]
    user_intent: str
    cart_items: list[dict]
    product_context: list[dict]
```

### Nodes
1. **Router**: Analyzes the incoming user message and routes it to the appropriate specialized node.
2. **Product RAG**: Converts the user's query into an embedding and searches the Vector Store for closest product matches.
3. **Action Execution**: Executes tools that interact directly with the database (`add_to_cart`, `checkout`, `return_item`).
4. **General QA**: Handles fallback conversational queries.

## Database Strategy
- **Phase 1 (MVP)**: SQLite for relational data; ChromaDB/FAISS for vector embeddings.
- **Phase 2 (Scale)**: PostgreSQL with `pgvector` to consolidate relational and vector data.
