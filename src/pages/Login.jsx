import React, { useState } from 'react';
import { Container, Row, Col, Form, Alert, Spinner } from 'react-bootstrap';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import { apiUrl } from '../utils/api';
import './register.css';

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const redirectTo = location.state?.from || '/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password) {
      setError('Please enter both your email and password.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch(apiUrl('/api/auth/login'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Login failed');
      }

      login({ token: data.token, user: data.user });
      toast.success(`Welcome back, ${data.user?.name?.split(' ')[0] || 'friend'}!`);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err.message || 'Unable to reach server. Please ensure the backend is running.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="auth-page">
      <Container fluid className="px-0">
        <Row className="g-0 h-100">
          <Col md={6} lg={5} className="auth-form-col">
            <div className="auth-card">
              <div className="text-center mb-4">
                <h1 className="fw-bold mb-1" style={{ fontSize: '2rem' }}>Welcome Back</h1>
                <p className="text-muted small mb-0">Sign in to access your bag, wishlist, and orders</p>
              </div>

              {error && <Alert variant="danger" className="py-2 small">{error}</Alert>}

              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3" controlId="loginEmail">
                  <Form.Label className="small fw-semibold">Email address</Form.Label>
                  <Form.Control
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-4" controlId="loginPassword">
                  <Form.Label className="small fw-semibold">Password</Form.Label>
                  <Form.Control
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </Form.Group>

                <button type="submit" className="btn-luxury w-100 py-2" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Spinner animation="border" size="sm" /> Signing in...
                    </>
                  ) : (
                    'Sign In'
                  )}
                </button>

                <div className="text-center mt-4 small text-muted">
                  New to LuxuryLife?{' '}
                  <Link to="/register" className="auth-link">
                    Create an account
                  </Link>
                </div>
              </Form>
            </div>
          </Col>

          <Col md={6} lg={7} className="d-none d-md-block auth-image-col">
            <div className="auth-image-overlay">
              <h2 className="fw-bold mb-2" style={{ fontSize: '2.2rem' }}>
                Elevated Everyday Luxury
              </h2>
              <p className="mb-0" style={{ opacity: 0.9, maxWidth: 440 }}>
                Sign in to enjoy seamless checkout, saved wishlists, and real-time order tracking.
              </p>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Login;
