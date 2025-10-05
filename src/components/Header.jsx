import React from 'react';
import './Header.css';
import { FaShoppingCart, FaUser } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';
import Search from './Search';
import { useCart } from '../context/CartContext';

const Header = ({ onCartClick }) => {
  const navigate = useNavigate();
  const { cartItems } = useCart();

  const redirectToHome = () => navigate('/');
  const redirectToLogin = () => navigate('/login');
  const redirectToHolidayColl = () => navigate('/holiday-collection');

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + (parseInt(item.price.replace(/[^\d]/g, '')) || 0) * item.quantity,
    0
  );
  const itemCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  return (
    <div
      className="header-container"
      style={{
        width: '100%',
        backgroundColor: '#fff',
        boxShadow: '0 2px 4px rgba(0,0,0,0.07)',
        position: 'relative',
        zIndex: 1000,
      }}
    >
      {/* First Line */}
      <div
        className="top-bar"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 32px 8px 32px',
          borderBottom: '1px solid #eee',
        }}
      >
        {/* Logo/Home Link */}
        <div
          className="logo-text"
          style={{
            color: 'darkgreen',
            fontWeight: 'bold',
            fontSize: '28px',
            fontFamily: 'Georgia',
            cursor: 'pointer',
          }}
          onClick={redirectToHome}
        >
          LuxuryLife
        </div>

        {/* Right Section: Price, Cart, Login */}
        <div className="user-section" style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
          <div style={{ fontSize: '16px', marginRight: '10px' }}>Rs. {totalPrice.toLocaleString()}</div>
          <button
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
            }}
            onClick={onCartClick}
          >
            <FaShoppingCart size={18} style={{ marginRight: '6px' }} />
            <span style={{ fontSize: '16px' }}>
              My Cart{itemCount > 0 ? ` (${itemCount})` : ''}
            </span>
          </button>
          <button
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
            }}
            onClick={redirectToLogin}
          >
            <FaUser size={18} style={{ marginRight: '6px' }} />
            <span style={{ fontSize: '16px' }}>Login</span>
          </button>
        </div>
      </div>

      {/* Second Line - Navigation & Search */}
      <div
        className="nav-bar"
        style={{
          width: '100%',
          backgroundColor: '#e6ffd7',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 32px',
        }}
      >
        {/* Navigation Links */}
        <div className="nav-links" style={{ display: 'flex', gap: '40px', fontSize: '16px', fontWeight: 'normal' }}>
          <NavLink to="/holiday-collection" className={({ isActive }) => (isActive ? 'nav-link-item active' : 'nav-link-item')}>
            Holiday Collection
          </NavLink>
          <NavLink to="/new-arrivals" className={({ isActive }) => (isActive ? 'nav-link-item active' : 'nav-link-item')}>
            New Arrivals
          </NavLink>
          <NavLink to="/best-sellers" className={({ isActive }) => (isActive ? 'nav-link-item active' : 'nav-link-item')}>
            Best Sellers
          </NavLink>
          <NavLink to="/about-us" className={({ isActive }) => (isActive ? 'nav-link-item active' : 'nav-link-item')}>
            About Us
          </NavLink>
        </div>

        {/* Search Bar Right-aligned */}
        <div style={{ marginLeft: 'auto', width: '50%' }}>
          <Search />
        </div>
      </div>
    </div>
  );
};

const NavLink = ({ children, to, onClick }) => {
  const style = {
    cursor: 'pointer',
    color: '#000',
    textDecoration: 'none',
    padding: '4px 8px',
    borderRadius: '3px',
    transition: 'background-color 0.2s',
  };

  return to ? (
    <Link to={to} style={style} className="nav-link-item">
      {children}
    </Link>
  ) : (
    <span onClick={onClick} style={style} className="nav-link-item">
      {children}
    </span>
  );
};

export default Header;
