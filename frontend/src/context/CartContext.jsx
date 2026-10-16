import React, { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export const useCart = () => {
  return useContext(CartContext);
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [orders, setOrders] = useState([]);
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);
  
  const [returns, setReturns] = useState([]);
  const [isReturnsOpen, setIsReturnsOpen] = useState(false);
  
  const [activeCategory, setActiveCategory] = useState('All');

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prevCart) => 
      prevCart.map((item) => item.id === productId ? { ...item, quantity } : item)
    );
  };

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

  const checkout = () => {
    if (cart.length === 0) return;
    
    // Assign a unique order item ID to each item for individual returning
    const orderItems = cart.map(item => ({
      ...item,
      orderItemId: crypto.randomUUID()
    }));

    const newOrder = {
      id: `ORD-${Date.now()}`,
      date: new Date().toLocaleDateString(),
      items: orderItems,
      total: cartTotal
    };
    
    setOrders(prev => [newOrder, ...prev]);
    setCart([]);
    setIsCartOpen(false);
    setIsOrdersOpen(true);
  };

  const returnItem = (orderItemId) => {
    let returnedItem = null;
    let orderOriginId = null;

    for (const order of orders) {
      const item = order.items.find(i => i.orderItemId === orderItemId);
      if (item) {
        returnedItem = item;
        orderOriginId = order.id;
        break;
      }
    }

    if (returnedItem) {
      setOrders(prevOrders => {
        return prevOrders.map(order => {
          if (order.id === orderOriginId) {
            const updatedItems = order.items.filter(item => item.orderItemId !== orderItemId);
            const newTotal = updatedItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
            return {
              ...order,
              items: updatedItems,
              total: newTotal
            };
          }
          return order;
        });
      });

      setReturns(prevReturns => [
        {
          ...returnedItem,
          returnDate: new Date().toLocaleDateString(),
          originalOrderId: orderOriginId
        },
        ...prevReturns
      ]);
    }
  };

  return (
    <CartContext.Provider value={{ 
      cart, addToCart, removeFromCart, updateQuantity, cartCount, cartTotal,
      isCartOpen, setIsCartOpen,
      searchQuery, setSearchQuery,
      orders, isOrdersOpen, setIsOrdersOpen, checkout,
      returns, isReturnsOpen, setIsReturnsOpen, returnItem,
      activeCategory, setActiveCategory
    }}>
      {children}
    </CartContext.Provider>
  );
};
