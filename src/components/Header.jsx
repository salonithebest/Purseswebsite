import React, { useState } from 'react';
import {
  FaShoppingCart,
  FaUser,
  FaClipboardList,
  FaSignOutAlt,
  FaHeart,
  FaBars,
  FaTimes,
} from 'react-icons/fa';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import './Header.css';
import Search from './Search';
import { useCart } from '../context/useCartHook';
import { useAuth } from '../context/AuthContext';

const navLinks = [
  { to: '/', label: 'Home', end: true },
  { to: '/search', label: 'Shop All' },
  { to: '/holiday-collection', label: 'Holiday Collection' },
  { to: '/new-arrivals', label: 'New Arrivals' },
  { to: '/best-sellers', label: 'Best Sellers' },
  { to: '/about-us', label: 'About Us' },
];

const Header = () => {
  const navigate = useNavigate();
  const { getCartCount, wishlistItems, openCart } = useCart();
  const { user, logout, isAuthenticated } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const itemCount = getCartCount();
  const wishlistCount = wishlistItems.length;

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
    navigate('/login');
  };

  return (
    <header className="ll-header">
      <div className="ll-announcement">
        Free shipping on orders above ₹5,000 &nbsp;·&nbsp; Use code <strong>LUXURY10</strong> for 10% off
      </div>

      <div className="ll-topbar">
        <div className="d-flex align-items-center gap-2">
          <button
            type="button"
            className="ll-mobile-toggle"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
          </button>
          <Link to="/" className="ll-logo" onClick={() => setMobileOpen(false)}>
            Luxury<span>Life</span>
          </Link>
        </div>

        <div className="ll-actions">
          <Link to="/wishlist" className="ll-icon-btn" aria-label="Wishlist">
            <FaHeart size={16} />
            <span className="ll-action-label">Wishlist</span>
            {wishlistCount > 0 && <span className="ll-badge-count">{wishlistCount}</span>}
          </Link>

          <button
            type="button"
            className="ll-icon-btn"
            onClick={openCart}
            aria-label="Open shopping cart"
          >
            <FaShoppingCart size={16} />
            <span className="ll-action-label">Cart</span>
            {itemCount > 0 && <span className="ll-badge-count">{itemCount}</span>}
          </button>

          <Link to="/order-details" className="ll-icon-btn" aria-label="My Orders">
            <FaClipboardList size={16} />
            <span className="ll-action-label">Orders</span>
          </Link>

          {isAuthenticated ? (
            <>
              <Link to="/profile" className="ll-icon-btn" aria-label="Profile">
                <FaUser size={15} />
                <span className="ll-action-label">{user?.name?.split(' ')[0] || 'Account'}</span>
              </Link>
              <button
                type="button"
                className="ll-icon-btn d-none d-sm-inline-flex"
                onClick={handleLogout}
                aria-label="Logout"
              >
                <FaSignOutAlt size={15} />
                <span className="ll-action-label">Logout</span>
              </button>
            </>
          ) : (
            <Link to="/login" className="ll-icon-btn" aria-label="Login">
              <FaUser size={15} />
              <span className="ll-action-label">Login</span>
            </Link>
          )}
        </div>
      </div>

      <nav className="ll-navbar" aria-label="Main navigation">
        <div className="ll-navbar-inner">
          <div className="ll-nav-links">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) => `ll-nav-link ${isActive ? 'active' : ''}`}
              >
                {link.label}
              </NavLink>
            ))}
          </div>
          <Search />
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <div className={`ll-mobile-menu ${mobileOpen ? 'open' : ''}`}>
        <Search onSubmitted={() => setMobileOpen(false)} />
        <div className="d-flex flex-column gap-1 mt-1">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) => `ll-nav-link ${isActive ? 'active' : ''}`}
            >
              {link.label}
            </NavLink>
          ))}
          {isAuthenticated && (
            <button
              type="button"
              onClick={handleLogout}
              className="ll-nav-link text-start border-0 bg-transparent text-danger"
            >
              <FaSignOutAlt className="me-2" /> Logout
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
