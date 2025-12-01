import { ShoppingCart, X, Plus, Minus, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function CartModal ({ isOpen, onClose }) {
  const { cart, removeFromCart, updateQuantity, getCartTotal } = useCart();
  
  if (!isOpen) return null;
  
  return (
    <div className="fixed inset-0 bg-[#252422]/60 backdrop-blur-md flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
      <div className="bg-[#FFFCF2] rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl border border-[#CCC5B9]">
        <div className="bg-[#252422] text-[#FFFCF2] p-6 flex justify-between items-center">
          <h2 className="text-2xl font-bold tracking-tight">Shopping Cart</h2>
          <button onClick={onClose} className="hover:bg-white/10 rounded-full p-2 transition-colors">
            <X size={24} />
          </button>
        </div>
        
        <div className="flex-grow overflow-y-auto p-6 bg-[#FFFCF2]">
          {cart.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingCart size={64} className="mx-auto text-[#CCC5B9] mb-4" />
              <p className="text-[#403D39] text-lg font-medium">Your cart is empty</p>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-4 bg-white border border-[#CCC5B9]/40 rounded-xl p-4 hover:shadow-md transition-shadow">
                  <img src={item.image} alt={item.title} className="w-20 h-20 object-contain p-1"/>
                  <div className="flex-grow">
                    <h3 className="font-bold text-[#252422] text-sm sm:text-base mb-1 line-clamp-1">
                      {item.title}
                    </h3>
                    <p className="text-[#EB5E28] font-bold mb-2">
                      ${item.price.toFixed(2)}
                    </p>
                    <div className="flex items-center gap-2">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="bg-[#FFFCF2] border border-[#CCC5B9] hover:border-[#403D39] text-[#252422] rounded p-1 transition-colors">
                        <Minus size={16} />
                      </button>
                      <span className="font-semibold w-8 text-center text-[#252422]">
                        {item.quantity}
                      </span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="bg-[#FFFCF2] border border-[#CCC5B9] hover:border-[#403D39] text-[#252422] rounded p-1 transition-colors">
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-col justify-between items-end">
                    <button onClick={() => removeFromCart(item.id)} className="text-[#403D39] hover:text-red-600 hover:bg-red-50 rounded p-2 transition-colors" title="Remove from cart">
                      <Trash2 size={20} />
                    </button>
                    <span className="font-bold text-lg text-[#252422]">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        
        {cart.length > 0 && (
          <div className="border-t border-[#CCC5B9] p-6 bg-white">
            <div className="flex justify-between items-center mb-4">
              <span className="text-xl font-bold text-[#403D39]">Total:</span>
              <span className="text-3xl font-bold text-[#252422]">
                ${getCartTotal().toFixed(2)}
              </span>
            </div>
            <button className="w-full bg-[#EB5E28] text-white py-4 rounded-xl font-bold text-lg hover:bg-[#d44d1c] shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5">
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

