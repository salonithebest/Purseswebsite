import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Form, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { FaTrash, FaPlus, FaMinus, FaArrowLeft, FaTag, FaLock } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { useCart } from '../context/useCartHook';
import { useAuth } from '../context/AuthContext';
import {
  FALLBACK_IMAGE,
  formatINR,
  getProductId,
  getProductTitle,
  normalizeImagePath,
  parsePrice,
  PROMO_CODES,
} from '../utils/api';

const loadRazorpayScript = () =>
  new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });

const Cart = () => {
  const {
    cartItems,
    calculateOrderTotals,
    buyNow,
    createRazorpayOrder,
    verifyRazorpayPayment,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState('');
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState('');

  const [checkoutData, setCheckoutData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || '',
    paymentMethod: 'cod',
  });

  useEffect(() => {
    if (user) {
      setCheckoutData((prev) => ({
        ...prev,
        name: prev.name || user.name || '',
        email: prev.email || user.email || '',
        phone: prev.phone || user.phone || '',
        address: prev.address || user.address || '',
      }));
    }
  }, [user]);

  const totals = calculateOrderTotals(appliedPromo);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    if (PROMO_CODES[code]) {
      setAppliedPromo(code);
      toast.success(`Promo code ${code} applied (${PROMO_CODES[code].label})`);
    } else {
      toast.error('Invalid promo code. Try LUXURY10 or WELCOME15.');
    }
  };

  const handleBuyNow = async () => {
    setFormError('');
    if (cartItems.length === 0) return;

    if (!isAuthenticated) {
      toast.info('Please sign in to place your order.');
      navigate('/login', { state: { from: '/cart' } });
      return;
    }

    if (
      !checkoutData.name.trim() ||
      !checkoutData.email.trim() ||
      !checkoutData.phone.trim() ||
      !checkoutData.address.trim()
    ) {
      setFormError('Please complete your full name, email, phone number, and shipping address.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(checkoutData.email.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setLoading(true);
    try {
      const order = await buyNow({
        customerName: checkoutData.name.trim(),
        email: checkoutData.email.trim(),
        phone: checkoutData.phone.trim(),
        address: checkoutData.address.trim(),
        paymentMethod: checkoutData.paymentMethod,
        promoCode: appliedPromo,
      });

      if (checkoutData.paymentMethod === 'razorpay') {
        const razorpayOrder = await createRazorpayOrder(order.id, totals.total);
        const isLoaded = await loadRazorpayScript();
        if (!isLoaded) {
          throw new Error('Unable to load Razorpay checkout script.');
        }

        const options = {
          key: import.meta.env.VITE_RAZORPAY_KEY_ID || '',
          amount: razorpayOrder.amount,
          currency: 'INR',
          name: 'LuxuryLife',
          description: 'LuxuryLife Order Payment',
          order_id: razorpayOrder.id,
          prefill: {
            name: checkoutData.name.trim(),
            email: checkoutData.email.trim(),
            contact: checkoutData.phone.trim(),
          },
          notes: { orderId: order.id },
          handler: async (response) => {
            try {
              await verifyRazorpayPayment({
                orderId: order.id,
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              });
              toast.success('Payment verified! Order confirmed.');
              navigate('/order-details');
            } catch (verifyError) {
              toast.error(verifyError.message || 'Payment verification failed');
            }
          },
          theme: { color: '#154734' },
        };

        const rzp = new window.Razorpay(options);
        rzp.open();
      } else {
        toast.success('Order placed successfully!');
        navigate('/order-details');
      }
    } catch (err) {
      setFormError(err.message || 'Unable to place order. Please ensure the backend server is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-4 py-md-5">
      <Container>
        <button
          type="button"
          onClick={() => navigate('/search')}
          className="border-0 bg-transparent d-inline-flex align-items-center gap-2 fw-semibold mb-3 p-0"
          style={{ color: 'var(--brand-primary)', cursor: 'pointer' }}
        >
          <FaArrowLeft size={14} /> Continue shopping
        </button>

        <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4">
          <h1 className="section-heading mb-0">Shopping Bag</h1>
          {cartItems.length > 0 && (
            <button
              type="button"
              onClick={() => {
                clearCart();
                toast.info('Shopping bag cleared');
              }}
              className="btn btn-link text-danger text-decoration-none small p-0"
            >
              Clear bag
            </button>
          )}
        </div>

        {cartItems.length === 0 ? (
          <div className="bg-white border rounded-4 p-5 text-center shadow-sm">
            <div style={{ fontSize: '3.5rem' }} className="mb-3">🛍️</div>
            <h2 className="fw-bold mb-2">Your shopping bag is empty</h2>
            <p className="text-muted mb-4">
              Discover our curated collection of timeless luxury handbags.
            </p>
            <button type="button" className="btn-luxury" onClick={() => navigate('/search')}>
              Explore Collection
            </button>
          </div>
        ) : (
          <Row className="g-4 align-items-start">
            <Col lg={7} xl={8}>
              <div className="bg-white border rounded-4 overflow-hidden shadow-sm">
                {cartItems.map((item, idx) => {
                  const itemId = getProductId(item);
                  const unitPrice = parsePrice(item.price);
                  return (
                    <div
                      key={itemId}
                      className={`p-3 p-md-4 d-flex gap-3 align-items-center ${
                        idx < cartItems.length - 1 ? 'border-bottom' : ''
                      }`}
                    >
                      <img
                        src={normalizeImagePath(item.image)}
                        alt={getProductTitle(item)}
                        onClick={() => navigate(`/product/${encodeURIComponent(itemId)}`, { state: { product: item } })}
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = FALLBACK_IMAGE;
                        }}
                        style={{
                          width: 84,
                          height: 102,
                          objectFit: 'cover',
                          borderRadius: 10,
                          cursor: 'pointer',
                          flexShrink: 0,
                          backgroundColor: '#f4f1ea',
                        }}
                      />

                      <div className="flex-grow-1" style={{ minWidth: 0 }}>
                        <div className="d-flex justify-content-between align-items-start gap-2 mb-1">
                          <h3
                            className="mb-0 fw-semibold text-truncate"
                            style={{ fontSize: '1rem', fontFamily: 'Montserrat, sans-serif', cursor: 'pointer' }}
                            onClick={() => navigate(`/product/${encodeURIComponent(itemId)}`, { state: { product: item } })}
                          >
                            {getProductTitle(item)}
                          </h3>
                          <button
                            type="button"
                            onClick={() => removeFromCart(itemId)}
                            aria-label="Remove item"
                            className="border-0 bg-transparent text-danger p-1 flex-shrink-0"
                          >
                            <FaTrash size={14} />
                          </button>
                        </div>

                        <p className="text-muted small mb-2">{formatINR(unitPrice)} each</p>

                        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2">
                          <div
                            className="d-inline-flex align-items-center gap-2 px-2 py-1"
                            style={{ background: '#f5f2ea', borderRadius: 999 }}
                          >
                            <button
                              type="button"
                              onClick={() => updateQuantity(itemId, -1)}
                              aria-label="Decrease quantity"
                              className="border-0 bg-transparent p-1 d-flex align-items-center"
                            >
                              <FaMinus size={10} />
                            </button>
                            <span className="fw-bold small" style={{ minWidth: 20, textAlign: 'center' }}>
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

                          <span className="fw-bold" style={{ color: 'var(--brand-primary)', fontSize: '1.05rem' }}>
                            {formatINR(unitPrice * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Col>

            <Col lg={5} xl={4}>
              <div
                className="bg-white border rounded-4 p-4 shadow-sm"
                style={{ position: 'sticky', top: 120 }}
              >
                <h2 className="fw-bold mb-3" style={{ fontSize: '1.3rem' }}>
                  Order Summary
                </h2>

                {/* Promo code */}
                <Form onSubmit={handleApplyPromo} className="d-flex gap-2 mb-3">
                  <div className="position-relative flex-grow-1">
                    <FaTag
                      size={12}
                      color="#888"
                      style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }}
                    />
                    <Form.Control
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Promo code (LUXURY10)"
                      style={{ paddingLeft: 32, borderRadius: 999, fontSize: '0.86rem' }}
                    />
                  </div>
                  <button type="submit" className="btn-luxury-outline py-1 px-3" style={{ fontSize: '0.84rem' }}>
                    Apply
                  </button>
                </Form>

                <div className="d-grid gap-2 small mb-3 pb-3 border-bottom">
                  <div className="d-flex justify-content-between text-muted">
                    <span>Subtotal</span>
                    <span>{formatINR(totals.subtotal)}</span>
                  </div>
                  {totals.discount > 0 && (
                    <div className="d-flex justify-content-between fw-semibold" style={{ color: 'var(--brand-primary)' }}>
                      <span>Discount ({totals.promoCode})</span>
                      <span>-{formatINR(totals.discount)}</span>
                    </div>
                  )}
                  <div className="d-flex justify-content-between text-muted">
                    <span>Shipping</span>
                    <span>{totals.shipping === 0 ? 'Free' : formatINR(totals.shipping)}</span>
                  </div>
                  <div className="d-flex justify-content-between text-muted">
                    <span>GST (5%)</span>
                    <span>{formatINR(totals.tax)}</span>
                  </div>
                </div>

                <div className="d-flex justify-content-between align-items-center mb-4">
                  <span className="fw-bold">Total</span>
                  <span className="fw-bold" style={{ fontSize: '1.35rem', color: 'var(--brand-primary)' }}>
                    {formatINR(totals.total)}
                  </span>
                </div>

                <div className="p-3 rounded-3 mb-3" style={{ background: '#f8f6f0', border: '1px solid var(--brand-border)' }}>
                  <h3 className="fw-bold mb-3" style={{ fontSize: '0.95rem', fontFamily: 'Montserrat, sans-serif' }}>
                    Shipping Details
                  </h3>
                  {formError && <Alert variant="danger" className="py-2 small">{formError}</Alert>}
                  <div className="d-grid gap-2">
                    <Form.Control
                      value={checkoutData.name}
                      onChange={(e) => setCheckoutData({ ...checkoutData, name: e.target.value })}
                      placeholder="Full name"
                      size="sm"
                    />
                    <Form.Control
                      type="email"
                      value={checkoutData.email}
                      onChange={(e) => setCheckoutData({ ...checkoutData, email: e.target.value })}
                      placeholder="Email address"
                      size="sm"
                    />
                    <Form.Control
                      type="tel"
                      value={checkoutData.phone}
                      onChange={(e) => setCheckoutData({ ...checkoutData, phone: e.target.value })}
                      placeholder="Phone number"
                      size="sm"
                    />
                    <Form.Control
                      as="textarea"
                      rows={2}
                      value={checkoutData.address}
                      onChange={(e) => setCheckoutData({ ...checkoutData, address: e.target.value })}
                      placeholder="Full shipping address"
                      size="sm"
                    />
                    <Form.Select
                      value={checkoutData.paymentMethod}
                      onChange={(e) => setCheckoutData({ ...checkoutData, paymentMethod: e.target.value })}
                      size="sm"
                    >
                      <option value="cod">Cash on Delivery (Recommended)</option>
                      <option value="razorpay">Razorpay Online Payment</option>
                    </Form.Select>
                  </div>
                </div>

                <button
                  type="button"
                  className="btn-luxury w-100 py-2"
                  disabled={loading}
                  onClick={handleBuyNow}
                >
                  <FaLock size={12} /> {loading ? 'Placing Order...' : `Place Order · ${formatINR(totals.total)}`}
                </button>
              </div>
            </Col>
          </Row>
        )}
      </Container>
    </section>
  );
};

export default Cart;
