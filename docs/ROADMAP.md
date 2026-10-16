# Project Roadmap

## Sprint 1: Foundation & Frontend MVP (Completed ✅)
- [x] Initialize React (Vite) frontend with Tailwind CSS.
- [x] Design and implement the responsive Product Catalog grid layout.
- [x] Generate 100 RAG-ready products (25 base × 4 variants) with rich metadata and Unsplash images.
- [x] Build global state management (`CartContext`) for Cart, Orders, and Returns.
- [x] Implement Search Autocomplete and functional Category filters.
- [x] Build the sliding drawer ecosystem (`CartViewer`, `OrdersView`, `ReturnsView`, `ChatDrawer`).
- [x] Implement mock end-to-end checkout and per-item return flow.

## Sprint 2: AI Core & Backend Pipeline (Completed ✅)
- [x] Initialize Python 3.12 FastAPI backend managed with `uv`.
- [x] Scaffold LangGraph `StateGraph` with two nodes: `retrieve_relevant_products` and `generate_answer`.
- [x] Implement keyword + price-based deterministic product retrieval (Node 1).
- [x] Integrate ChatGroq LLM for conversational responses with product context (Node 2).
- [x] Implement in-memory multi-turn conversation history via `MemorySaver` checkpointer.
- [x] Build `POST /api/chat` endpoint and configure CORS for the frontend origin.
- [x] Implement action block parsing — LLM outputs a JSON array of UI actions, backend parses and strips it.

## Sprint 3: Integration & Action Execution (Completed ✅)
- [x] Connect the frontend Chat Widget (`ChatDrawer.jsx`) to the FastAPI backend via REST.
- [x] Pass the full 100-product catalog in every chat request to enable backend-side filtering.
- [x] Parse and execute backend-returned actions against `CartContext` (ADD_TO_CART, CHECKOUT, RETURN_LAST_ORDER, OPEN_CART, etc.).
- [x] Render AI responses using `react-markdown` with styled components.
- [ ] Sync backend AI actions with a persistent database (currently in-memory only).
- [ ] End-to-end automated testing of "Chat-to-Cart" and "Chat-to-Return" workflows.

## Future Sprints (Phase 2)
- [ ] Replace keyword product filter with semantic vector search (ChromaDB or `pgvector`).
- [ ] Persist cart and order data to SQLite (then migrate to PostgreSQL).
- [ ] Add user authentication (Firebase or Supabase).
- [ ] Deploy platform (Vercel for frontend / Render for backend).
- [ ] Migrate to PostgreSQL with `pgvector` for consolidated relational + vector storage.

