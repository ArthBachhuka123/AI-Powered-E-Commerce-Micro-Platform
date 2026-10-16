# System Architecture

## System Flow
The architecture decouples the React frontend from AI processing on the FastAPI backend.

1. **User Action**: The user types a message in the Chat Drawer (AI Widget) in the React frontend.
2. **API Request**: `ChatDrawer.jsx` calls `fetchChatbotResponse()` in `services/api.js`, which POSTs to `http://localhost:8000/api/chat` with the user's message and the full product catalog.
3. **Agent Orchestration**: The FastAPI backend feeds the request into a compiled LangGraph `StateGraph`.
4. **Retrieval Node**: `retrieve_relevant_products` filters the catalog by category keywords and price constraints extracted from the user's message.
5. **Generation Node**: `generate_answer` sends the filtered products as context to the LLM (ChatGroq), which produces a conversational response and optionally a JSON action block.
6. **Action Parsing**: The backend parses any ` ```json ... ``` ` block from the LLM response, strips it from the visible text, and returns clean text + structured actions.
7. **UI Update**: `ChatDrawer.jsx` renders the AI text (via `react-markdown`) and executes the returned actions directly against `CartContext` (e.g., `addToCart`, `checkout`, `returnItem`).

---

## Backend (FastAPI + LangGraph)

### Tech Stack
- **Runtime**: Python 3.12+, managed with `uv`
- **Web Framework**: FastAPI with Uvicorn
- **AI Orchestration**: LangGraph (`StateGraph` with `MemorySaver` checkpointer)
- **LLM**: ChatGroq (model: `openai/gpt-oss-20b`, temperature 0)
- **Data Validation**: Pydantic v2

### Request / Response Schema

**Incoming request** (`POST /api/chat`):
```python
class ChatRequest(BaseModel):
    message: str
    thread_id: str = "default_user_1"   # used for per-user conversation memory
    products: list[dict[str, Any]]       # full 100-product catalog sent from frontend
```

**Response** (`200 OK`):
```json
{
  "text": "Here are some great headphones...",
  "actions": [
    { "type": "ADD_TO_CART", "product_id": "prod-069" }
  ]
}
```

### LangGraph State Schema
```python
class ChatState(TypedDict):
    messages: Annotated[list, add_messages]      # full conversation history (MemorySaver)
    products: list[dict[str, Any]]               # full catalog passed in from frontend
    relevant_products: list[dict[str, Any]]      # filtered subset for the current turn
    actions: list[dict[str, Any]]                # parsed UI action objects
```

### Graph Nodes

```
START → retrieve_relevant_products → generate_answer → END
```

#### Node 1: `retrieve_relevant_products`
A deterministic keyword + price filter (no vector DB required):
- **Category matching**: Maps keywords (e.g. `"phone"`, `"tv"`, `"hat"`) to catalog categories.
- **Price filtering**: Extracts budget constraints via regex (e.g. `"under $500"`).
- **Stock filtering**: Filters for `inStock: true` if the user mentions "in stock" or "available".
- **Fallback**: Preserves the previous turn's `relevant_products` for follow-up questions, or returns up to 10 sample products if no context exists.

#### Node 2: `generate_answer` (async)
- Minifies relevant products to `{id, name, price, category, inStock, rating}` to respect token limits.
- Sends a `SystemMessage` containing product context and formatting/action rules, plus the last 6 conversation messages.
- Calls `llm.ainvoke()` asynchronously.
- Parses any ` ```json [...] ``` ` block from the LLM response into structured action objects.
- Strips the JSON block from visible text before returning.

### Conversation Memory
`MemorySaver` is used as the LangGraph checkpointer. Each request passes `{"configurable": {"thread_id": request.thread_id}}` so multi-turn conversation context is preserved per user session in memory.

### CORS
Configured to allow requests from `http://localhost:5173` (Vite dev server).

---

## Frontend (React + Vite)

### Tech Stack
- **Framework**: React 18 (Vite)
- **Styling**: Tailwind CSS v3
- **Icons**: Lucide React
- **Markdown Rendering**: `react-markdown`

### Component Tree
```
main.jsx
└── CartProvider (CartContext.jsx)
    └── App.jsx
        ├── Navbar.jsx          — Search, category sub-nav, cart/orders/returns triggers
        ├── ProductCard.jsx[]   — Rendered per filtered product
        ├── ChatDrawer.jsx      — AI chat widget (calls backend, executes actions)
        ├── CartViewer.jsx      — Sliding drawer: cart items, quantity control, checkout
        ├── OrdersView.jsx      — Sliding drawer: past orders, per-item return button
        └── ReturnsView.jsx     — Sliding drawer: returned items with badge
```

### Global State: `CartContext`
A single React Context manages the full e-commerce state:

| State             | Type      | Description                                              |
|-------------------|-----------|----------------------------------------------------------|
| `cart`            | `array`   | Items in the cart (each with `quantity`)                 |
| `orders`          | `array`   | Completed orders (each item has a `orderItemId`)         |
| `returns`         | `array`   | Returned items (with `returnDate`, `originalOrderId`)    |
| `searchQuery`     | `string`  | Live search query driving product grid filtering         |
| `activeCategory`  | `string`  | Active category filter (`"All"` by default)              |
| `isCartOpen`      | `boolean` | Controls CartViewer drawer visibility                    |
| `isOrdersOpen`    | `boolean` | Controls OrdersView drawer visibility                    |
| `isReturnsOpen`   | `boolean` | Controls ReturnsView drawer visibility                   |

**Key operations**:
- `addToCart(product)` — Increments quantity if already in cart, otherwise appends.
- `removeFromCart(productId)` — Removes item from cart array.
- `updateQuantity(productId, quantity)` — Updates quantity; removes item if `<= 0`.
- `checkout()` — Moves cart to orders (assigns `orderItemId` per item via `crypto.randomUUID()`), clears cart, opens Orders drawer.
- `returnItem(orderItemId)` — Removes item from its order, recalculates order total, pushes to returns array.

### AI Action Execution (ChatDrawer)
When the backend returns an `actions` array, `ChatDrawer.jsx` loops over it and calls the corresponding `CartContext` function:

| Action type          | Effect                                              |
|----------------------|-----------------------------------------------------|
| `ADD_TO_CART`        | Calls `addToCart(product)` for matched `product_id` |
| `REMOVE_FROM_CART`   | Calls `removeFromCart(product_id)`                  |
| `CHECKOUT`           | Calls `checkout()`                                  |
| `OPEN_CART`          | Sets `isCartOpen = true`                            |
| `OPEN_ORDERS`        | Sets `isOrdersOpen = true`                          |
| `OPEN_RETURNS`       | Sets `isReturnsOpen = true`                         |
| `RETURN_LAST_ORDER`  | Calls `returnItem()` on all items of `orders[0]`    |

### Product Catalog (`data/products.js`)
- 25 base products across 5 categories: **Mobile Phones**, **TVs**, **Clothes**, **Hats**, **Accessories**.
- Each base product is expanded into **4 variants**: Standard Edition, Pro Edition, Premium Bundle, Refurbished — generating **100 total products**.
- Schema per product: `id`, `name`, `brand`, `category`, `price`, `rating`, `reviewCount`, `image` (Unsplash URL), `inStock`, `description`, `features[]`, `specs{}`.

### Services Layer (`services/`)
- **`api.js`**: `fetchChatbotResponse(message, products)` — active POST to the backend. `syncCartToSQLite` and `vectorSearchProducts` are stubs for future use.
- **`config.js`**: Placeholder config for Firebase and ChromaDB (commented out, for Phase 2).

---

## Data Flow Diagram

```
User types message in ChatDrawer
        │
        ▼
fetchChatbotResponse(message, products[100])
        │  POST /api/chat
        ▼
FastAPI → LangGraph workflow.ainvoke()
        │
        ├─ Node 1: retrieve_relevant_products
        │     keyword/price filter → relevant_products[:10]
        │
        └─ Node 2: generate_answer (async)
              minify products → build SystemMessage
              → ChatGroq.ainvoke()
              → parse JSON action block
              → return { text, actions }
        │
        ▼
ChatDrawer renders text via react-markdown
ChatDrawer loops actions → calls CartContext functions
```

---

## Database Strategy
- **Phase 1 (Current)**: No persistent database. Product catalog is a static JS file. Conversation history is held in-memory via LangGraph `MemorySaver`.
- **Phase 2 (Planned)**: SQLite for relational data (users, orders). ChromaDB or `pgvector` for semantic product search to replace the current keyword filter.
- **Phase 3 (Scale)**: PostgreSQL with `pgvector`, Firebase Auth, cloud deployment (Vercel/Render).
