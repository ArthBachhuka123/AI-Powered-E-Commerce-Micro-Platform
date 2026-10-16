# AI-Powered E-Commerce Micro-Platform

## Elevator Pitch
Welcome to the AI-Powered E-Commerce Micro-Platform, built for the Microsoft Engage program! This platform redefines the shopping experience by integrating a state-of-the-art Agentic AI powered by LangGraph. It's not just a chatbot — it's a proactive shopping assistant that recommends products from your catalog and can execute real UI actions (add to cart, checkout, return items) on your behalf.

## Value Proposition
- **Agentic AI**: The AI doesn't just answer questions — it acts. Backed by a live FastAPI + LangGraph pipeline, the agent can add items to your cart, trigger checkout, open your orders, and return items directly from the chat interface.
- **Smart Product Retrieval**: The backend filters the 100-product catalog in real time using keyword and price-based matching, providing highly relevant recommendations without needing a vector database.
- **Seamless E-Commerce Flow**: A complete frontend featuring elegant sliding drawers for Cart, Checkout, Orders, and Returns — users manage their entire shopping lifecycle without page reloads.

## Tech Stack

| Layer      | Technology                                         |
|------------|----------------------------------------------------|
| Frontend   | React 18, Vite, Tailwind CSS v3, Lucide React, `react-markdown` |
| Backend    | Python 3.12+, FastAPI, Uvicorn                     |
| AI Agent   | LangGraph (`StateGraph` + `MemorySaver`), LangChain |
| LLM        | ChatGroq (`openai/gpt-oss-20b`)                    |
| Dependency Manager | `uv` (Python)                              |
| Phase 2    | SQLite + ChromaDB / `pgvector`, Firebase Auth      |

## Prerequisites
- Node.js (v18+)
- Python 3.12+
- [`uv`](https://docs.astral.sh/uv/) (Python package manager)
- Git

## Local Setup Instructions

### 1. Clone the repository
```bash
git clone <repository_url>
cd AI-Powered-E-Commerce-Micro-Platform
```

### 2. Run the Backend
```bash
cd backend
uv sync
uv run uvicorn main:app --reload
```
The backend will start at `http://localhost:8000`.

Add your API keys to `backend/.env`:
```
GROQ_API_KEY=your_groq_api_key_here
OPENROUTER_API_KEY=your_openrouter_api_key_here
```

### 3. Run the Frontend
```bash
cd frontend
npm install
npm run dev
```
The frontend will start at `http://localhost:5173` and connect to the backend automatically.

> **Note**: Both the backend and frontend must be running simultaneously for the AI chat to work.

## Project Structure
```
AI-Powered-E-Commerce-Micro-Platform/
├── backend/
│   ├── main.py          # FastAPI app, LangGraph agent, /api/chat endpoint
│   ├── pyproject.toml   # Python dependencies (managed by uv)
│   └── .env             # API keys (not committed to git)
├── frontend/
│   ├── src/
│   │   ├── components/  # Navbar, ProductCard, ChatDrawer, CartViewer, OrdersView, ReturnsView
│   │   ├── context/     # CartContext.jsx — global state
│   │   ├── data/        # products.js — 100 product catalog
│   │   └── services/    # api.js, config.js
│   └── package.json
└── docs/
    ├── README.md
    ├── ARCHITECTURE.md
    ├── ROADMAP.md
    └── UI_UX_SPEC.md
```
