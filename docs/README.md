# AI-Powered E-Commerce Micro-Platform

## Elevator Pitch
Welcome to the AI-Powered E-Commerce Micro-Platform, built for the Microsoft Engage program! This platform redefines the shopping experience by integrating a state-of-the-art Agentic AI powered by LangGraph. It's not just a chatbot; it's a proactive shopping assistant that understands your catalog through Retrieval-Augmented Generation (RAG) and can execute actions on your behalf seamlessly.

## Value Proposition
- **Agentic AI**: Our AI doesn't just answer questions—it acts. With LangGraph at its core, the agent can add items to your cart, check out, return items, and guide you through the product catalog.
- **RAG-Powered Insights**: Leveraging a localized vector database, the assistant provides highly relevant product recommendations based on deep semantic search across a highly detailed, real-world product catalog.
- **Seamless E-Commerce Flow**: A complete frontend implementation featuring seamless sliding drawers for Cart, Checkout, Orders, and Returns views, allowing users to manage their entire lifecycle without losing context or enduring page reloads.

## High-Level Tech Stack
- **Frontend (Sprint 1 Complete)**: React (Vite), Tailwind CSS, Lucide React
- **Backend / AI Framework**: Python (FastAPI), LangChain, LangGraph
- **Database (Phase 1)**: SQLite (relational data), ChromaDB/FAISS (local vector embeddings)
- **Database (Phase 2)**: PostgreSQL with `pgvector`

## Prerequisites
- Node.js (v18+)
- Python (3.10+)
- Git

## Local Setup Instructions

1. **Clone the repository:**
   ```bash
   git clone <repository_url>
   cd AI-Powered-E-Commerce-Micro-Platform
   ```

2. **Run the Frontend (Currently Active):**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   *The frontend MVP is complete and runs entirely on React state, simulating full e-commerce flows (Search, Cart, Orders, Returns) and providing a highly polished UI.*

3. **Backend Setup (Upcoming in Sprint 2):**
   ```bash
   cd backend
   python -m venv venv
   # Windows: venv\Scripts\activate
   # Mac/Linux: source venv/bin/activate
   pip install -r requirements.txt
   python scripts/init_db.py
   uvicorn main:app --reload
   ```
