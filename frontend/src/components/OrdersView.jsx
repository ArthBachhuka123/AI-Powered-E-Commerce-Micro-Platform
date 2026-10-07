import React from 'react';
import { X, Package, Undo2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

const OrdersView = () => {
  const { orders, isOrdersOpen, setIsOrdersOpen, returnItem } = useCart();

  if (!isOrdersOpen) return null;

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 transition-opacity"
        onClick={() => setIsOrdersOpen(false)}
      />
      <div className={`fixed top-0 right-0 h-full w-full sm:w-[500px] bg-gray-50 shadow-2xl z-50 flex flex-col transform transition-transform duration-300 ${isOrdersOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        {/* Header */}
        <div className="bg-slate-900 text-white p-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <Package className="w-5 h-5" />
            <h2 className="font-bold text-lg">Your Orders</h2>
          </div>
          <button onClick={() => setIsOrdersOpen(false)} className="hover:bg-white/20 p-2 rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Orders List */}
        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-6">
          {orders.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-500 gap-4">
              <Package className="w-16 h-16 opacity-20" />
              <p>You have no past orders.</p>
              <button 
                onClick={() => setIsOrdersOpen(false)}
                className="mt-4 px-6 py-2 bg-yellow-400 text-gray-900 font-medium rounded-full hover:bg-yellow-500 transition"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            orders.map(order => (
              <div key={order.id} className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
                <div className="bg-gray-100 p-3 border-b border-gray-200 flex justify-between items-center text-sm">
                  <div>
                    <span className="text-gray-500 uppercase font-bold text-[10px]">Order Placed</span>
                    <p className="font-medium text-gray-900">{order.date}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-gray-500 uppercase font-bold text-[10px]">Total</span>
                    <p className="font-bold text-gray-900">${order.total.toFixed(2)}</p>
                  </div>
                  <div className="hidden sm:block text-right">
                    <span className="text-gray-500 uppercase font-bold text-[10px]">Order ID</span>
                    <p className="font-medium text-gray-700">{order.id}</p>
                  </div>
                </div>
                
                <div className="p-4 flex flex-col gap-4">
                  {order.items.length === 0 ? (
                    <div className="text-center text-gray-400 text-sm italic py-2">
                      All items from this order have been returned.
                    </div>
                  ) : (
                    order.items.map(item => (
                      <div key={item.orderItemId} className="flex gap-4 items-center">
                        <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-md border border-gray-200" />
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900 text-sm line-clamp-2">{item.name}</h4>
                          <p className="text-gray-500 text-xs mt-1">Qty: {item.quantity}</p>
                        </div>
                        <div className="flex flex-col items-end gap-2">
                          <div className="font-bold text-gray-900 text-sm">
                            ${(item.price * item.quantity).toFixed(2)}
                          </div>
                          <button 
                            onClick={() => returnItem(item.orderItemId)}
                            className="text-xs flex items-center gap-1 text-indigo-600 hover:text-indigo-800 border border-indigo-200 hover:bg-indigo-50 px-2 py-1 rounded transition-colors"
                          >
                            <Undo2 className="w-3 h-3" />
                            Return
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
};

export default OrdersView;
