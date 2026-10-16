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
export const fetchChatbotResponse = async (message, products) => {
  try {
    const response = await fetch('http://localhost:8000/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ message: message, products: products })
    });

    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error communicating with AI:", error);
    return {
      text: "Sorry, I am having trouble connecting to the server right now.",
      actions: []
    };
  }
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
