import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Form, Alert, Spinner } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { FaBoxOpen, FaHeart, FaSignOutAlt, FaUser } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/useCartHook';

const Profile = () => {
  const { user, isAuthenticated, authFetch, updateUser, logout } = useAuth();
  const { wishlistItems, getCartCount } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    address: user?.address || '',
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [orderCount, setOrderCount] = useState(0);

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || '',
        phone: user.phone || '',
        address: user.address || '',
      });
    }
  }, [user]);

  useEffect(() => {
    if (!isAuthenticated) return;
    let cancelled = false;

    const loadOrdersCount = async () => {
      try {
        const res = await authFetch('/api/orders');
        if (!res.ok) return;
        const data = await res.json();
        if (!cancelled) setOrderCount((data.orders || []).length);
      } catch {
        // Ignore offline error
      }
    };

    loadOrdersCount();
    return () => {
      cancelled = true;
    };
  }, [authFetch, isAuthenticated]);

  if (!isAuthenticated) {
    return (
      <Container className="py-5 text-center">
        <div className="bg-white border rounded-4 p-5 shadow-sm mx-auto" style={{ maxWidth: 480 }}>
          <FaUser size={40} color="var(--brand-primary)" className="mb-3" />
          <h2 className="fw-bold mb-2">Sign in to your account</h2>
          <p className="text-muted mb-4">Manage your saved shipping details, orders, and wishlist.</p>
          <Link to="/login" className="btn-luxury text-decoration-none">
            Go to Login
          </Link>
        </div>
      </Container>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.name.trim()) {
      setError('Name cannot be empty.');
      return;
    }

    setSaving(true);
    try {
      const res = await authFetch('/api/auth/profile', {
        method: 'PUT',
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Unable to update profile');
      updateUser(data.user);
      toast.success('Profile updated successfully');
    } catch (err) {
      setError(err.message || 'Could not update profile');
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="py-4 py-md-5">
      <Container style={{ maxWidth: 900 }}>
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4">
          <h1 className="section-heading mb-0">My Account</h1>
          <button
            type="button"
            onClick={() => {
              logout();
              navigate('/login');
            }}
            className="btn btn-outline-danger btn-sm rounded-pill d-inline-flex align-items-center gap-2 px-3"
          >
            <FaSignOutAlt size={13} /> Logout
          </button>
        </div>

        <Row className="g-3 mb-4">
          <Col sm={4}>
            <Link to="/order-details" className="text-decoration-none">
              <div className="bg-white border rounded-4 p-4 text-center shadow-sm h-100">
                <FaBoxOpen size={24} color="var(--brand-primary)" className="mb-2" />
                <div className="fw-bold fs-4 text-dark">{orderCount}</div>
                <div className="small text-muted">Orders Placed</div>
              </div>
            </Link>
          </Col>
          <Col sm={4}>
            <Link to="/wishlist" className="text-decoration-none">
              <div className="bg-white border rounded-4 p-4 text-center shadow-sm h-100">
                <FaHeart size={24} color="var(--brand-gold)" className="mb-2" />
                <div className="fw-bold fs-4 text-dark">{wishlistItems.length}</div>
                <div className="small text-muted">Saved Wishlist</div>
              </div>
            </Link>
          </Col>
          <Col sm={4}>
            <Link to="/cart" className="text-decoration-none">
              <div className="bg-white border rounded-4 p-4 text-center shadow-sm h-100">
                <FaUser size={24} color="var(--brand-primary)" className="mb-2" />
                <div className="fw-bold fs-4 text-dark">{getCartCount()}</div>
                <div className="small text-muted">Items in Bag</div>
              </div>
            </Link>
          </Col>
        </Row>

        <div className="bg-white border rounded-4 p-4 shadow-sm">
          <h2 className="fw-bold mb-3" style={{ fontSize: '1.3rem' }}>
            Profile &amp; Default Shipping
          </h2>
          {error && <Alert variant="danger" className="py-2 small">{error}</Alert>}

          <Form onSubmit={handleSubmit}>
            <Row className="g-3">
              <Col md={6}>
                <Form.Group controlId="profileName">
                  <Form.Label className="small fw-semibold">Full Name</Form.Label>
                  <Form.Control
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="profileEmail">
                  <Form.Label className="small fw-semibold">Email</Form.Label>
                  <Form.Control value={user?.email || ''} disabled readOnly />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="profilePhone">
                  <Form.Label className="small fw-semibold">Phone Number</Form.Label>
                  <Form.Control
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                </Form.Group>
              </Col>
              <Col md={12}>
                <Form.Group controlId="profileAddress">
                  <Form.Label className="small fw-semibold">Default Shipping Address</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    placeholder="Street, apartment, city, state, PIN code"
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                  />
                </Form.Group>
              </Col>
            </Row>

            <button type="submit" className="btn-luxury mt-4" disabled={saving}>
              {saving ? (
                <>
                  <Spinner animation="border" size="sm" /> Saving...
                </>
              ) : (
                'Save Changes'
              )}
            </button>
          </Form>
        </div>
      </Container>
    </section>
  );
};

export default Profile;
