# Project Roadmap

## Sprint 1: Foundation & Frontend MVP (Completed)
- [x] Initialize React (Vite) frontend with Tailwind CSS.
- [x] Design and implement the responsive Product Catalog grid layout.
- [x] Generate 100 RAG-ready products with deep metadata and Unsplash images.
- [x] Build global State management (`CartContext`) for Cart, Orders, and Returns.
- [x] Implement the Search Autocomplete and functional Category filters.
- [x] Build the sliding drawer ecosystem (`CartViewer`, `OrdersView`, `ReturnsView`, `ChatDrawer`).
- [x] Implement the mock end-to-end checkout and item return flow.

## Sprint 2: AI Core & RAG Pipeline (Next)
- [ ] Initialize Python (FastAPI) backend.
- [ ] Scaffold LangGraph agent structure.
- [ ] Setup local Vector Database (ChromaDB/FAISS).
- [ ] Embed the 100 RAG-ready products into the Vector Store.
- [ ] Implement the `Product RAG` node to retrieve relevant context.
- [ ] Build API endpoints to handle chat interactions.

## Sprint 3: Integration & Action Execution
- [ ] Connect the frontend Chat Widget to the FastAPI backend (REST/WebSockets).
- [ ] Develop the `Action Execution` node in LangGraph (e.g., `add_to_cart` tool).
- [ ] Sync backend AI actions with the frontend React Context state.
- [ ] End-to-end testing of the "Chat-to-Cart" and "Chat-to-Return" workflows.

## Future Sprints (Phase 2)
- [ ] Migrate mock SQLite to actual PostgreSQL.
- [ ] Migrate local Vector Store to `pgvector`.
- [ ] Add user authentication (Firebase).
- [ ] Deploy platform (Vercel/Render).
