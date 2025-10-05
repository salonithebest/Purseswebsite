import React from 'react';
import { useCart } from '../context/CartContext';

const Sidebar = ({ isOpen, onClose }) => {
  const { cartItems, getTotalPrice } = useCart();

  if (!isOpen) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        right: 0,
        width: '320px',
        height: '100%',
        backgroundColor: '#fff',
        boxShadow: '-2px 0 8px rgba(0,0,0,0.2)',
        zIndex: 999,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div style={{ padding: 20, borderBottom: '1px solid #ddd', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Your Cart</h2>
        <button onClick={onClose} style={{ cursor: 'pointer' }}>X</button>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '0 20px' }}>
        {cartItems.length === 0 ? (
          <p>Your cart is empty</p>
        ) : (
          cartItems.map((item, index) => (
            <div key={index} style={{ marginBottom: 15, borderBottom: '1px solid #eee', paddingBottom: 10 }}>
              <div style={{ fontWeight: 'bold' }}>{item.title}</div>
              <div>Qty: {item.quantity}</div>
              <div>Price: Rs. {item.price}</div>
            </div>
          ))
        )}
      </div>

      <div style={{ padding: 20, borderTop: '1px solid #ddd' }}>
        <div style={{ fontWeight: 'bold', marginBottom: 10 }}>
          Total: Rs. {getTotalPrice().toFixed(2)}
        </div>
        <button style={{
          width: '100%',
          padding: 10,
          backgroundColor: 'darkgreen',
          color: '#fff',
          border: 'none',
          borderRadius: 4,
          cursor: 'pointer',
          fontSize: '16px'
        }}>
          Buy Now
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
