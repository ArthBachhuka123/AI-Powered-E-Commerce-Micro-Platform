import React from 'react';
import { X, Undo2, CheckCircle2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ReturnsView = () => {
  const { returns, isReturnsOpen, setIsReturnsOpen } = useCart();

  if (!isReturnsOpen) return null;

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 transition-opacity"
        onClick={() => setIsReturnsOpen(false)}
      />
      <div className={`fixed top-0 right-0 h-full w-full sm:w-[500px] bg-gray-50 shadow-2xl z-50 flex flex-col transform transition-transform duration-300 ${isReturnsOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        {/* Header */}
        <div className="bg-slate-900 text-white p-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <Undo2 className="w-5 h-5" />
            <h2 className="font-bold text-lg">Your Returns</h2>
          </div>
          <button onClick={() => setIsReturnsOpen(false)} className="hover:bg-white/20 p-2 rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Returns List */}
        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
          {returns.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-500 gap-4">
              <Undo2 className="w-16 h-16 opacity-20" />
              <p>You have no returned items.</p>
              <button 
                onClick={() => setIsReturnsOpen(false)}
                className="mt-4 px-6 py-2 bg-gray-200 text-gray-900 font-medium rounded-full hover:bg-gray-300 transition"
              >
                Close Window
              </button>
            </div>
          ) : (
            returns.map(item => (
              <div key={item.orderItemId} className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden flex gap-4 p-4 relative">
                {/* Visual Returned Status Badge */}
                <div className="absolute top-2 right-2 bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  Returned
                </div>
                
                <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-md border border-gray-200 shrink-0" />
                <div className="flex-1 flex flex-col justify-center">
                  <h4 className="font-medium text-gray-900 text-sm line-clamp-2 pr-20">{item.name}</h4>
                  <div className="mt-2 text-sm text-gray-500">
                    <p>Qty Returned: <span className="font-medium text-gray-900">{item.quantity}</span></p>
                    <p>Refunded: <span className="font-bold text-gray-900">${(item.price * item.quantity).toFixed(2)}</span></p>
                  </div>
                  <div className="mt-1 text-[10px] text-gray-400 uppercase tracking-wide">
                    Original Order: {item.originalOrderId}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
};

export default ReturnsView;
