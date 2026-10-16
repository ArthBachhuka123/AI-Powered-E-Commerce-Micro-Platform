import React, { useState } from 'react';
import { Bot, X, Send, Sparkles } from 'lucide-react';
import { products } from "../data/products";
import { fetchChatbotResponse } from '../services/api';
import ReactMarkdown from 'react-markdown';
import { useCart } from '../context/CartContext';

const ChatDrawer = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    { role: 'ai', text: "Hi! I'm your AI shopping assistant. How can I help you find products today?" }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const { 
    addToCart, removeFromCart, checkout, setIsCartOpen, 
    setIsOrdersOpen, setIsReturnsOpen, orders, returnItem
  } = useCart();

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    const userMsg = message;

    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setMessage('');
    setIsLoading(true);

    try {
      // Backend handles memory now, just send message and products
      const data = await fetchChatbotResponse(userMsg, products);
      setMessages(prev => [...prev, { role: 'ai', text: data.text }]);

      // Execute any actions returned by the backend
      if (data.actions && data.actions.length > 0) {
        data.actions.forEach(action => {
          if (action.type === 'ADD_TO_CART') {
            const productToAdd = products.find(p => p.id == action.product_id);
            if (productToAdd) addToCart(productToAdd);
          } else if (action.type === 'REMOVE_FROM_CART') {
            removeFromCart(action.product_id);
          } else if (action.type === 'CHECKOUT') {
            checkout();
          } else if (action.type === 'OPEN_CART') {
            setIsCartOpen(true);
          } else if (action.type === 'OPEN_ORDERS') {
            setIsOrdersOpen(true);
          } else if (action.type === 'OPEN_RETURNS') {
            setIsReturnsOpen(true);
          } else if (action.type === 'RETURN_LAST_ORDER') {
            if (orders && orders.length > 0) {
              const lastOrder = orders[0];
              lastOrder.items.forEach(item => {
                returnItem(item.orderItemId);
              });
            }
          }
        });
      }
    } catch (err) {
      setMessages(prev => [...prev, { role: 'ai', text: "Sorry, I am having trouble connecting to the server." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 p-4 rounded-full bg-indigo-600 text-white shadow-lg hover:bg-indigo-700 hover:scale-105 transition-all duration-300 z-50 flex items-center justify-center group ${isOpen ? 'scale-0' : 'scale-100'}`}
        aria-label="Open AI Assistant"
      >
        <Sparkles className="w-7 h-7" />
        <span className="absolute right-full mr-4 bg-gray-900 text-white text-sm px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          AI Shopping Assistant
        </span>
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 transition-opacity"
          onClick={() => setIsOpen(false)}
        />
      )}

      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-[400px] bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="bg-indigo-600 text-white p-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2 rounded-lg">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-semibold text-lg leading-tight">AI Assistant</h2>
              <p className="text-indigo-200 text-xs">Powered by LangGraph</p>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 hover:bg-white/20 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 bg-gray-50 flex flex-col gap-4">
          {messages.map((msg, index) => (
            <div key={index} className={`flex items-start gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
              {msg.role === 'ai' && (
                <div className="bg-indigo-100 p-2 rounded-full shrink-0">
                  <Bot className="w-5 h-5 text-indigo-700" />
                </div>
              )}
              <div className={`p-4 text-sm shadow-sm ${msg.role === 'user' ? 'bg-indigo-600 text-white rounded-2xl rounded-tr-sm' : 'bg-white border border-gray-200 rounded-2xl rounded-tl-sm text-gray-800'}`}>
                {msg.role === 'user' ? (
                  msg.text
                ) : (
                  <div className="text-gray-800">
                    <ReactMarkdown
                      components={{
                        p: ({ node, ...props }) => <p className="mb-3 last:mb-0 leading-relaxed" {...props} />,
                        ul: ({ node, ...props }) => <ul className="list-disc ml-5 mb-3 space-y-2 marker:text-indigo-500" {...props} />,
                        ol: ({ node, ...props }) => <ol className="list-decimal ml-5 mb-3 space-y-3 marker:text-indigo-600 marker:font-bold" {...props} />,
                        li: ({ node, ...props }) => <li className="pl-1 text-gray-800 leading-relaxed" {...props} />,
                        strong: ({ node, ...props }) => <strong className="font-bold text-indigo-900" {...props} />,
                        em: ({ node, ...props }) => <em className="italic text-gray-600" {...props} />
                      }}
                    >
                      {msg.text}
                    </ReactMarkdown>
                  </div>
                )}
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex items-start gap-3">
              <div className="bg-indigo-100 p-2 rounded-full shrink-0">
                <Bot className="w-5 h-5 text-indigo-700" />
              </div>
              <div className="bg-white border border-gray-200 rounded-2xl rounded-tl-sm p-4 shadow-sm flex items-center gap-1">
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></span>
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
              </div>
            </div>
          )}
        </div>

        <div className="p-4 bg-white border-t border-gray-100 shrink-0">
          <form
            onSubmit={handleSendMessage}
            className="flex items-center gap-2 bg-gray-100 rounded-full p-1 pr-2 border border-gray-200 focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-100 transition-all"
          >
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask me anything..."
              className="flex-1 bg-transparent px-4 py-2 text-sm focus:outline-none"
            />
            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-700 text-white p-2 rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={!message.trim() || isLoading}
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
          <div className="text-center mt-2">
            <span className="text-[10px] text-gray-400">AI can make mistakes. Verify important info.</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default ChatDrawer;
