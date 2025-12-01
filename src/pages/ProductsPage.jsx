import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import ProductCard from '../components/ProductCard';
import CartModal from '../components/CartModal';
import Alert from '../components/Alert';
import { useCart } from '../context/CartContext';

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { showAlert, alertMessage } = useCart();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch('https://fakestoreapi.com/products');
      if (!response.ok) throw new Error('Failed to fetch products');
      const data = await response.json();
      setProducts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FFFCF2]">
        <Navbar onCartClick={() => setIsCartOpen(true)} />
        <div className="flex items-center justify-center h-[80vh]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-[#EB5E28] mx-auto mb-4"></div>
            <p className="text-[#403D39] text-lg font-medium">Curating Collection...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#FFFCF2]">
        <Navbar onCartClick={() => setIsCartOpen(true)} />
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <p className="text-[#EB5E28] text-lg mb-4 font-bold">Error: {error}</p>
            <button onClick={fetchProducts} className="bg-[#252422] text-white px-6 py-2 rounded-lg hover:bg-[#403D39] transition-colors">
              Retry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFFCF2]">
      <Navbar onCartClick={() => setIsCartOpen(true)} />
      <Alert message={alertMessage} show={showAlert} />
      
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col items-center mb-12">
           <h2 className="text-4xl font-bold text-[#252422] mb-3">Our Collection</h2>
           <div className="w-24 h-1 bg-[#EB5E28] rounded-full"></div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
      
      <CartModal isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  );
};

export default ProductsPage;