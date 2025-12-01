import { ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Navbar({ onCartClick }) {
  const { getCartCount } = useCart();
  
  return (
    <nav className="bg-[#252422] text-[#FFFCF2] shadow-md sticky top-0 z-40">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold tracking-wide">FavStore</h1>
          <button onClick={onCartClick} className="relative flex items-center gap-2 hover:bg-[#403D39] px-4 py-2 rounded-lg transition-all duration-300">
            <ShoppingCart size={24} />
            <span className="font-semibold">Cart</span>
            {getCartCount() > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#EB5E28] text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center shadow-sm">
                {getCartCount()}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
};

