/**
 * Configuration for External Services
 * Environment variables should be defined in a .env file at the root of the frontend.
 */

export const config = {
  // Firebase Configuration (Phase 2 Auth/DB)
  firebase: {
    // apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    // authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    // projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    // storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    // messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    // appId: import.meta.env.VITE_FIREBASE_APP_ID
  },

  // LangGraph API (Backend Agent Orchestration)
  // langGraphEndpoint: import.meta.env.VITE_LANGGRAPH_API_ENDPOINT || 'http://localhost:8000/api/chat',

  // ChromaDB Vector Database (RAG)
  // chromaDbHost: import.meta.env.VITE_CHROMADB_HOST || 'http://localhost:8000',
};

export default config;
