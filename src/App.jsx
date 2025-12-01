import React from 'react';
import { CartProvider } from './context/CartContext';
import ProductsPage from './pages/ProductsPage';

function App() {
  return (
    <CartProvider>
      <ProductsPage />
    </CartProvider>
  );
}

export default App;