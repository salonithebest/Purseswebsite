import React, { useEffect, useState } from 'react';
import { Container, Spinner, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaBoxOpen, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import { formatINR } from '../utils/api';

const ORDER_STEPS = ['pending', 'confirmed', 'shipped', 'delivered'];

const OrderDetails = () => {
  const { authFetch, isAuthenticated } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [cancellingId, setCancellingId] = useState('');

  useEffect(() => {
    const fetchOrders = async () => {
      if (!isAuthenticated) {
        setLoading(false);
        return;
      }

      try {
        const response = await authFetch('/api/orders');
        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.message || 'Unable to load orders');
        }
        setOrders(data.orders || []);
      } catch (err) {
        setError(err.message || 'Failed to load orders. Make sure the backend server is running.');
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [authFetch, isAuthenticated]);

  const handleCancelOrder = async (orderId) => {
    setCancellingId(orderId);
    try {
      const response = await authFetch(`/api/orders/${orderId}/cancel`, {
        method: 'PATCH',
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Unable to cancel order');
      }
      setOrders((prev) =>
        prev.map((order) => (String(order._id || order.id) === String(orderId) ? data.order : order))
      );
      toast.success('Order cancelled');
    } catch (err) {
      toast.error(err.message || 'Failed to cancel order');
    } finally {
      setCancellingId('');
    }
  };

  if (!isAuthenticated) {
    return (
      <Container className="py-5 text-center">
        <div className="bg-white border rounded-4 p-5 shadow-sm mx-auto" style={{ maxWidth: 500 }}>
          <FaBoxOpen size={44} color="var(--brand-primary)" className="mb-3" />
          <h2 className="fw-bold mb-2">Sign in to view your orders</h2>
          <p className="text-muted mb-4">Track deliveries, review receipts, and manage past purchases.</p>
          <Link to="/login" className="btn-luxury text-decoration-none">
            Go to Login
          </Link>
        </div>
      </Container>
    );
  }

  if (loading) {
    return (
      <Container className="py-5 text-center">
        <Spinner animation="border" variant="success" />
        <p className="text-muted mt-3">Loading your orders...</p>
      </Container>
    );
  }

  return (
    <section className="py-4 py-md-5">
      <Container style={{ maxWidth: 960 }}>
        <h1 className="section-heading mb-4">My Orders</h1>

        {error && <Alert variant="danger">{error}</Alert>}

        {!error && orders.length === 0 ? (
          <div className="bg-white border rounded-4 p-5 text-center shadow-sm">
            <FaBoxOpen size={44} color="var(--brand-gold)" className="mb-3" />
            <h2 className="fw-bold mb-2">No orders yet</h2>
            <p className="text-muted mb-4">When you place an order, it will appear right here.</p>
            <Link to="/search" className="btn-luxury text-decoration-none">
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="d-flex flex-column gap-4">
            {orders.map((order) => {
              const orderId = order._id || order.id;
              const status = order.status || 'pending';
              const stepIdx = ORDER_STEPS.indexOf(status);
              const canCancel = status === 'pending' || status === 'confirmed';

              const createdDate = order.createdAt ? new Date(order.createdAt) : null;
              const estimatedDelivery = createdDate
                ? new Date(createdDate.getTime() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })
                : 'TBD';

              return (
                <div key={orderId} className="bg-white border rounded-4 p-3 p-md-4 shadow-sm">
                  <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 pb-3 border-bottom mb-3">
                    <div>
                      <div className="small text-muted">Order ID</div>
                      <div className="fw-bold" style={{ fontSize: '0.95rem', wordBreak: 'break-all' }}>
                        #{String(orderId).slice(-8).toUpperCase()}
                      </div>
                    </div>
                    <div className="d-flex align-items-center gap-2 flex-wrap">
                      <span className={`status-pill ${status}`}>{status}</span>
                      <span className={`status-pill ${order.paymentStatus || 'pending'}`}>
                        Payment: {order.paymentStatus || 'pending'}
                      </span>
                    </div>
                  </div>

                  {/* Order progress tracker */}
                  {status !== 'cancelled' && (
                    <div className="d-flex justify-content-between align-items-center mb-4 px-1">
                      {ORDER_STEPS.map((step, i) => {
                        const completed = stepIdx >= i;
                        return (
                          <div key={step} className="text-center flex-fill position-relative">
                            <div
                              className="mx-auto mb-1 d-flex align-items-center justify-content-center rounded-circle"
                              style={{
                                width: 26,
                                height: 26,
                                background: completed ? 'var(--brand-primary)' : '#e6e2d8',
                                color: completed ? '#fff' : '#888',
                                fontSize: '0.7rem',
                              }}
                            >
                              {completed ? <FaCheckCircle size={13} /> : i + 1}
                            </div>
                            <span
                              className="text-capitalize"
                              style={{
                                fontSize: '0.72rem',
                                fontWeight: completed ? 700 : 500,
                                color: completed ? 'var(--brand-primary)' : '#888',
                              }}
                            >
                              {step}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  <div className="row g-3 mb-3 small">
                    <div className="col-sm-6">
                      <div className="text-muted">Placed On</div>
                      <div className="fw-semibold">
                        {createdDate ? createdDate.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : 'N/A'}
                      </div>
                    </div>
                    <div className="col-sm-6">
                      <div className="text-muted">Estimated Delivery</div>
                      <div className="fw-semibold">{status === 'cancelled' ? 'Cancelled' : estimatedDelivery}</div>
                    </div>
                    {(order.customerName || order.address) && (
                      <div className="col-12">
                        <div className="text-muted">Shipping To</div>
                        <div className="fw-semibold">
                          {[order.customerName, order.phone].filter(Boolean).join(' · ')}
                        </div>
                        {order.address && <div className="text-muted">{order.address}</div>}
                      </div>
                    )}
                  </div>

                  <div className="border-top pt-3 mb-3">
                    {order.items?.map((item, idx) => (
                      <div
                        key={idx}
                        className="d-flex justify-content-between align-items-center py-2 small"
                        style={{ borderBottom: idx < order.items.length - 1 ? '1px dashed #ece8de' : 'none' }}
                      >
                        <span>
                          <strong>{item.title || item.name || 'Product'}</strong> × {item.quantity}
                        </span>
                        <span className="fw-semibold">{formatINR((item.price || 0) * item.quantity)}</span>
                      </div>
                    ))}
                  </div>

                  <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 pt-2 border-top">
                    <div>
                      <span className="small text-muted me-2">
                        {order.paymentMethod === 'razorpay' ? 'Online Payment' : 'Cash on Delivery'}
                      </span>
                      <strong style={{ fontSize: '1.15rem', color: 'var(--brand-primary)' }}>
                        Total: {formatINR(order.totalAmount || 0)}
                      </strong>
                    </div>

                    {canCancel && (
                      <button
                        type="button"
                        disabled={cancellingId === orderId}
                        onClick={() => handleCancelOrder(orderId)}
                        className="btn btn-outline-danger btn-sm rounded-pill d-inline-flex align-items-center gap-1"
                      >
                        <FaTimesCircle size={12} />
                        {cancellingId === orderId ? 'Cancelling...' : 'Cancel Order'}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Container>
    </section>
  );
};

export default OrderDetails;
