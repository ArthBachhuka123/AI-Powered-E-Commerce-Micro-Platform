import React, { useState, useEffect, useRef } from 'react';
import { Search, ShoppingCart, Store } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';

const Navbar = () => {
  const { 
    cartCount, 
    setIsCartOpen, 
    searchQuery, 
    setSearchQuery, 
    setIsOrdersOpen,
    setIsReturnsOpen,
    activeCategory,
    setActiveCategory
  } = useCart();
  
  const [showAutocomplete, setShowAutocomplete] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const wrapperRef = useRef(null);

  const categories = ["All", "Mobile Phones", "TVs", "Clothes", "Hats", "Accessories"];
  const allCategories = [...new Set(products.map(p => p.category))];
  
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSuggestions([]);
      return;
    }
    
    const query = searchQuery.toLowerCase();
    
    const matchedCategories = allCategories
      .filter(cat => cat.toLowerCase().includes(query))
      .map(cat => ({ type: 'category', text: cat }));
      
    const matchedProducts = products
      .filter(p => p.name.toLowerCase().includes(query))
      .slice(0, 5)
      .map(p => ({ type: 'product', text: p.name, id: p.id }));

    setSuggestions([...matchedCategories, ...matchedProducts]);
  }, [searchQuery]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setShowAutocomplete(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSuggestionClick = (text) => {
    setSearchQuery(text);
    setShowAutocomplete(false);
    setActiveCategory('All'); 
  };

  const handleLogoClick = () => {
    setSearchQuery('');
    setActiveCategory('All');
    setIsOrdersOpen(false);
    setIsReturnsOpen(false);
  };

  const handleCategoryClick = (category) => {
    setActiveCategory(category);
    setSearchQuery(''); 
  };

  return (
    <header className="bg-slate-900 text-white sticky top-0 z-40">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
        
        {/* Logo Area */}
        <div 
          onClick={handleLogoClick}
          className="flex items-center gap-2 cursor-pointer hover:border-white border border-transparent p-1 rounded-sm"
        >
          <Store className="w-8 h-8 text-yellow-400" />
          <span className="font-bold text-xl tracking-tight hidden sm:block">A-Store</span>
        </div>
        
        {/* Search Bar with Autocomplete */}
        <div ref={wrapperRef} className="flex-1 max-w-3xl flex relative">
          <div className="relative flex-1">
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowAutocomplete(true);
              }}
              onFocus={() => setShowAutocomplete(true)}
              placeholder="Search products..." 
              className="w-full px-4 py-2 text-gray-900 rounded-l-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
            {showAutocomplete && suggestions.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white text-gray-900 shadow-xl rounded-md border border-gray-200 overflow-hidden z-50 max-h-80 overflow-y-auto">
                {suggestions.map((suggestion, idx) => (
                  <div 
                    key={idx}
                    onClick={() => handleSuggestionClick(suggestion.text)}
                    className="px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center justify-between border-b border-gray-50 last:border-none"
                  >
                    <span className="text-sm font-medium">{suggestion.text}</span>
                    <span className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">{suggestion.type}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
          <button className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-5 rounded-r-md transition-colors flex items-center justify-center">
            <Search className="w-5 h-5" />
          </button>
        </div>
        
        {/* Actions */}
        <div className="flex items-center gap-4">
          <div className="hidden lg:flex flex-col cursor-pointer hover:border-white border border-transparent p-1 rounded-sm">
            <span className="text-xs text-gray-300">Hello, Sign in</span>
            <span className="text-sm font-bold">Account & Lists</span>
          </div>
          
          <div 
            onClick={() => setIsReturnsOpen(true)}
            className="hidden lg:flex flex-col cursor-pointer hover:border-white border border-transparent p-1 rounded-sm"
          >
            <span className="text-xs text-gray-300">Track &</span>
            <span className="text-sm font-bold">Returns</span>
          </div>

          <div 
            onClick={() => setIsOrdersOpen(true)}
            className="hidden lg:flex flex-col cursor-pointer hover:border-white border border-transparent p-1 rounded-sm"
          >
            <span className="text-xs text-gray-300">Your</span>
            <span className="text-sm font-bold">Orders</span>
          </div>
          
          <div 
            onClick={() => setIsCartOpen(true)}
            className="flex items-center cursor-pointer hover:border-white border border-transparent p-1 rounded-sm relative"
          >
            <ShoppingCart className="w-8 h-8" />
            <span className="absolute top-0 right-0 -mt-1 -mr-1 bg-yellow-400 text-gray-900 text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
              {cartCount}
            </span>
            <span className="text-sm font-bold ml-1 hidden sm:block mt-auto">Cart</span>
          </div>
        </div>
      </div>
      
      {/* Sub Nav */}
      <div className="bg-slate-800 text-white text-sm h-10 flex items-center px-4 overflow-x-auto hide-scrollbar gap-5 shadow-md">
        {categories.map((cat) => (
          <button 
            key={cat}
            onClick={() => handleCategoryClick(cat)}
            className={`whitespace-nowrap hover:border-white border p-1 rounded-sm transition-colors ${
              activeCategory === cat ? 'border-white bg-slate-700 font-medium' : 'border-transparent'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
    </header>
  );
};

export default Navbar;
