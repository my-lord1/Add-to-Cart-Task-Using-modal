import { useCart } from '../context/CartContext';

export default function ProductCard ({ product }) {
  const { addToCart, cart } = useCart();
  const isInCart = cart.some(item => item.id === product.id);
  
  return (
    <div className="bg-white rounded-xl border border-[#CCC5B9] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col h-full">
      <div className="h-64 bg-[#FFFCF2] flex items-center justify-center p-6 relative group">
        <img src={product.image} alt={product.title} className="max-h-full max-w-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-300"/>
      </div>
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="font-bold text-[#252422] mb-2 line-clamp-2 h-12 text-lg leading-tight">
          {product.title}
        </h3>
        <p className="text-sm text-[#403D39] mb-4 line-clamp-2 flex-grow opacity-80">
          {product.description}
        </p>
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-[#CCC5B9]/30">
          <span className="text-2xl font-bold text-[#EB5E28]">
            ${product.price.toFixed(2)}
          </span>
          <button onClick={() => addToCart(product)} className={`px-5 py-2.5 rounded-lg font-semibold text-sm transition-all duration-300 shadow-sm 
          ${isInCart ? 'bg-[#CCC5B9] text-[#252422] cursor-default': 'bg-[#252422] text-white hover:bg-[#EB5E28] hover:shadow-md'}`}>
            {isInCart ? 'In Cart' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
};

