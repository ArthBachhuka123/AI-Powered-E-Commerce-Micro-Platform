import React, { useMemo } from 'react';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import ChatDrawer from './components/ChatDrawer';
import CartViewer from './components/CartViewer';
import OrdersView from './components/OrdersView';
import ReturnsView from './components/ReturnsView';
import { products } from './data/products';
import { useCart } from './context/CartContext';

function App() {
  const { searchQuery, activeCategory } = useCart();

  // Filter products based on search query AND active category
  const filteredProducts = useMemo(() => {
    let result = products;

    if (activeCategory !== 'All') {
      result = result.filter(product => product.category === activeCategory);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        product => 
          product.name.toLowerCase().includes(query) || 
          product.category.toLowerCase().includes(query)
      );
    }
    
    return result;
  }, [searchQuery, activeCategory]);

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <Navbar />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              {searchQuery 
                ? `Search Results for "${searchQuery}"` 
                : activeCategory !== 'All' 
                  ? `${activeCategory} Products` 
                  : "Featured Products"}
            </h1>
            <p className="text-gray-600">
              {searchQuery 
                ? `Found ${filteredProducts.length} items.` 
                : "Discover our AI-curated selection of premium items."}
            </p>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-gray-500">
            <h2 className="text-xl font-bold mb-2">No products found</h2>
            <p>Try searching for a different keyword or category.</p>
          </div>
        )}
      </main>

      <ChatDrawer />
      <CartViewer />
      <OrdersView />
      <ReturnsView />
      
      <footer className="bg-slate-900 text-gray-400 py-8 text-center text-sm">
        <p>&copy; {new Date().getFullYear()} A-Store. Built for Microsoft Engage.</p>
      </footer>
    </div>
  );
}

export default App;
