import React from 'react';
import { useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const ProductDetail = () => {
  const location = useLocation();
  const { product } = location.state || {};
  const { addToCart } = useCart();

  if (!product) {
    return <div>Product not found</div>;
  }

  const handleAddToCart = () => {
    addToCart(product);
    toast.success(`${product.title} added to cart!`);
  };

  return (
    <div style={{ maxWidth: 700, margin: '40px auto', padding: 16, border: '1px solid #ddd', borderRadius: 8 }}>
      <img
        src={product.image}
        alt={product.title}
        style={{ width: '100%', height: 350, objectFit: 'cover', borderRadius: 8 }}
      />
      <h2>{product.title}</h2>
      <h4 style={{ color: 'red' }}>{product.price}</h4>
      <button
        style={{
          width: '100%',
          padding: 10,
          margin: '20px 0',
          fontSize: 16,
          background: '#222',
          color: '#fff',
          border: 'none',
          borderRadius: 4,
        }}
        onClick={handleAddToCart}
      >
        Add to Cart
      </button>
      <p><strong>Color:</strong> Brown</p>
      <p><strong>Offers:</strong> Additional 5% off up to ₹100 on all prepaid orders</p>
      <details>
        <summary>Description</summary>
        <p>High-quality handcrafted designer tote bag for holidays & luxury fashion looks.</p>
      </details>
      <ToastContainer position="top-right" autoClose={2000} hideProgressBar closeOnClick pauseOnHover />
    </div>
  );
};

export default ProductDetail;
