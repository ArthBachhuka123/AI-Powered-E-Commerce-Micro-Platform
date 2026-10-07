import config from './config';

/**
 * API Service Stubs for Future Backend Integration
 * These functions will connect the React UI to the FastAPI/LangGraph backend.
 */

/**
 * Sends a message to the LangGraph AI agent and receives a conversational or action-based response.
 * @param {string} message - The user's input message.
 * @param {object} cartContext - The current state of the cart to pass as context.
 * @returns {Promise<object>} The response from the AI.
 */
export const fetchChatbotResponse = async (message, cartContext) => {
  console.log('STUB: fetchChatbotResponse', { message, cartContext });
  // TODO: Implement actual API call to FastAPI/LangGraph endpoint
  // return await fetch(config.langGraphEndpoint, { ... });
  
  return {
    text: "This is a placeholder response from the frontend stub.",
    actions: []
  };
};

/**
 * Synchronizes the frontend cart state with the SQLite database.
 * @param {Array} cartItems - List of items currently in the cart.
 * @returns {Promise<boolean>} Success status.
 */
export const syncCartToSQLite = async (cartItems) => {
  console.log('STUB: syncCartToSQLite', { cartItems });
  // TODO: Implement API call to update the cart in the SQLite DB
  
  return true;
};

/**
 * Searches the ChromaDB vector store for products matching a query.
 * @param {string} query - The search query for semantic matching.
 * @returns {Promise<Array>} List of relevant product objects.
 */
export const vectorSearchProducts = async (query) => {
  console.log('STUB: vectorSearchProducts', { query });
  // TODO: Implement vector search via backend endpoint
  
  return [];
};
