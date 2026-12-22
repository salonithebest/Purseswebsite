import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaTrash, FaPlus, FaMinus, FaTimes, FaShoppingBag } from 'react-icons/fa';
import { useCart } from '../context/useCartHook';
import { FALLBACK_IMAGE, formatINR, getProductId, getProductTitle, normalizeImagePath, parsePrice } from '../utils/api';

const Sidebar = ({ isOpen, onClose }) => {
  const { cartItems, updateQuantity, removeFromCart, calculateOrderTotals } = useCart();
  const navigate = useNavigate();

  if (!isOpen) return null;

  const totals = calculateOrderTotals();

  const handleCheckout = () => {
    onClose();
    navigate('/cart');
  };

  return (
    <>
      <div
        onClick={onClose}
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.45)',
          zIndex: 1999,
        }}
      />
      <aside
        role="dialog"
        aria-label="Shopping cart drawer"
        style={{
          position: 'fixed',
          top: 0,
          right: 0,
          width: 'min(420px, 100vw)',
          height: '100vh',
          backgroundColor: '#fff',
          boxShadow: '-8px 0 32px rgba(0,0,0,0.16)',
          zIndex: 2000,
          display: 'flex',
          flexDirection: 'column',
          animation: 'slideInRight 0.25s ease-out',
        }}
      >
        <div
          style={{
            padding: '18px 20px',
            borderBottom: '1px solid var(--brand-border)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            backgroundColor: 'var(--brand-bg)',
          }}
        >
          <div className="d-flex align-items-center gap-2">
            <FaShoppingBag color="var(--brand-primary)" />
            <h2 className="m-0" style={{ fontSize: '1.2rem', fontWeight: 700 }}>
              Your Bag ({cartItems.reduce((sum, i) => sum + i.quantity, 0)})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart drawer"
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: '#555',
              width: 34,
              height: 34,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <FaTimes size={16} />
          </button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '16px' }}>
          {cartItems.length === 0 ? (
            <div className="h-100 d-flex flex-column align-items-center justify-content-center text-center px-3">
              <div style={{ fontSize: '3rem', marginBottom: '0.75rem' }}>🛍️</div>
              <p className="fw-semibold mb-1" style={{ fontSize: '1.05rem' }}>
                Your bag is empty
              </p>
              <p className="text-muted small mb-4">Explore our curated handbags and add your favorites.</p>
              <button
                type="button"
                className="btn-luxury"
                onClick={() => {
                  onClose();
                  navigate('/search');
                }}
              >
                Explore Collection
              </button>
            </div>
          ) : (
            <div className="d-flex flex-column gap-3">
              {cartItems.map((item) => {
                const itemId = getProductId(item);
                const unitPrice = parsePrice(item.price);
                return (
                  <div
                    key={itemId}
                    style={{
                      display: 'flex',
                      gap: '12px',
                      padding: '12px',
                      border: '1px solid var(--brand-border)',
                      borderRadius: '12px',
                      backgroundColor: '#fff',
                      alignItems: 'center',
                    }}
                  >
                    <img
                      src={normalizeImagePath(item.image)}
                      alt={getProductTitle(item)}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = FALLBACK_IMAGE;
                      }}
                      style={{
                        width: 68,
                        height: 82,
                        objectFit: 'cover',
                        borderRadius: '8px',
                        flexShrink: 0,
                        backgroundColor: '#f4f1ea',
                      }}
                    />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p
                        className="mb-1 fw-semibold text-truncate"
                        style={{ fontSize: '0.9rem', color: 'var(--brand-charcoal)' }}
                      >
                        {getProductTitle(item)}
                      </p>
                      <p className="mb-2 fw-bold" style={{ fontSize: '0.88rem', color: 'var(--brand-primary)' }}>
                        {formatINR(unitPrice * item.quantity)}
                      </p>
                      <div className="d-flex align-items-center justify-content-between">
                        <div
                          className="d-inline-flex align-items-center gap-2 px-2 py-1"
                          style={{ background: '#f5f2ea', borderRadius: '999px' }}
                        >
                          <button
                            type="button"
                            onClick={() => updateQuantity(itemId, -1)}
                            aria-label="Decrease quantity"
                            className="border-0 bg-transparent p-1 d-flex align-items-center"
                          >
                            <FaMinus size={10} />
                          </button>
                          <span style={{ fontSize: '0.82rem', fontWeight: 600, minWidth: 16, textAlign: 'center' }}>
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(itemId, 1)}
                            aria-label="Increase quantity"
                            className="border-0 bg-transparent p-1 d-flex align-items-center"
                          >
                            <FaPlus size={10} />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(itemId)}
                          aria-label="Remove item"
                          className="border-0 bg-transparent text-danger p-1"
                        >
                          <FaTrash size={13} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {cartItems.length > 0 && (
          <div
            style={{
              padding: '18px 20px',
              borderTop: '1px solid var(--brand-border)',
              backgroundColor: 'var(--brand-bg)',
            }}
          >
            {totals.shipping > 0 ? (
              <p className="small text-muted mb-2">
                Add <strong>{formatINR(5000 - totals.subtotal)}</strong> more for <strong>free shipping</strong>!
              </p>
            ) : (
              <p className="small fw-semibold mb-2" style={{ color: 'var(--brand-primary)' }}>
                You&apos;ve unlocked free shipping!
              </p>
            )}
            <div className="d-flex justify-content-between small text-muted mb-1">
              <span>Subtotal</span>
              <span>{formatINR(totals.subtotal)}</span>
            </div>
            <div className="d-flex justify-content-between small text-muted mb-2 pb-2 border-bottom">
              <span>Shipping</span>
              <span>{totals.shipping === 0 ? 'Free' : formatINR(totals.shipping)}</span>
            </div>
            <div className="d-flex justify-content-between fw-bold mb-3">
              <span>Estimated Total</span>
              <span style={{ color: 'var(--brand-primary)' }}>{formatINR(totals.total)}</span>
            </div>
            <button type="button" className="btn-luxury w-100" onClick={handleCheckout}>
              View Cart &amp; Checkout
            </button>
          </div>
        )}
      </aside>
    </>
  );
};

export default Sidebar;
