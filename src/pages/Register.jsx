import React, { useMemo, useState } from 'react';
import { Container, Row, Col, Form, Spinner, Alert } from 'react-bootstrap';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import { apiUrl } from '../utils/api';
import './register.css';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Register = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    cpassword: '',
  });
  const [touched, setTouched] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);

  const errors = useMemo(() => {
    const next = {};
    if (!form.name.trim()) next.name = 'Name is required';
    if (!form.email.trim()) next.email = 'Email is required';
    else if (!emailPattern.test(form.email.trim())) next.email = 'Enter a valid email address';
    if (!form.password) next.password = 'Password is required';
    else if (form.password.length < 6) next.password = 'Minimum 6 characters required';
    if (!form.cpassword) next.cpassword = 'Please confirm your password';
    else if (form.password !== form.cpassword) next.cpassword = 'Passwords do not match';
    return next;
  }, [form]);

  const isValid = Object.keys(errors).length === 0;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setServerError('');
  };

  const handleBlur = (e) => {
    setTouched((prev) => ({ ...prev, [e.target.name]: true }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({ name: true, email: true, password: true, cpassword: true });
    if (!isValid) return;

    setLoading(true);
    setServerError('');
    try {
      const res = await fetch(apiUrl('/api/auth/register'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          password: form.password,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Registration failed');
      }

      if (data.token && data.user) {
        login({ token: data.token, user: data.user });
        toast.success('Account created! Welcome to LuxuryLife.');
        navigate('/', { replace: true });
      } else {
        toast.success('Account created! Please sign in.');
        navigate('/login');
      }
    } catch (err) {
      setServerError(err.message || 'Could not connect to server. Make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth-page">
      <Container fluid className="px-0">
        <Row className="g-0 h-100">
          <Col md={6} lg={5} className="auth-form-col">
            <div className="auth-card">
              <div className="text-center mb-4">
                <h1 className="fw-bold mb-1" style={{ fontSize: '2rem' }}>Create Account</h1>
                <p className="text-muted small mb-0">Join LuxuryLife for exclusive access &amp; 15% off with WELCOME15</p>
              </div>

              {serverError && <Alert variant="danger" className="py-2 small">{serverError}</Alert>}

              <Form onSubmit={handleSubmit} noValidate>
                <Form.Group className="mb-3" controlId="regName">
                  <Form.Label className="small fw-semibold">Full Name</Form.Label>
                  <Form.Control
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Enter your name"
                    isInvalid={touched.name && Boolean(errors.name)}
                  />
                  <Form.Control.Feedback type="invalid">{errors.name}</Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-3" controlId="regEmail">
                  <Form.Label className="small fw-semibold">Email address</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="you@example.com"
                    isInvalid={touched.email && Boolean(errors.email)}
                  />
                  <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-3" controlId="regPassword">
                  <Form.Label className="small fw-semibold">Password</Form.Label>
                  <Form.Control
                    type="password"
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Minimum 6 characters"
                    isInvalid={touched.password && Boolean(errors.password)}
                  />
                  <Form.Control.Feedback type="invalid">{errors.password}</Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-4" controlId="regConfirmPassword">
                  <Form.Label className="small fw-semibold">Confirm Password</Form.Label>
                  <Form.Control
                    type="password"
                    name="cpassword"
                    value={form.cpassword}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Re-enter your password"
                    isInvalid={touched.cpassword && Boolean(errors.cpassword)}
                  />
                  <Form.Control.Feedback type="invalid">{errors.cpassword}</Form.Control.Feedback>
                </Form.Group>

                <button type="submit" className="btn-luxury w-100 py-2" disabled={loading}>
                  {loading ? (
                    <>
                      <Spinner animation="border" size="sm" /> Creating account...
                    </>
                  ) : (
                    'Create Account'
                  )}
                </button>

                <div className="text-center mt-4 small text-muted">
                  Already have an account?{' '}
                  <Link to="/login" className="auth-link">
                    Sign in here
                  </Link>
                </div>
              </Form>
            </div>
          </Col>

          <Col md={6} lg={7} className="d-none d-md-block auth-image-col">
            <div className="auth-image-overlay">
              <h2 className="fw-bold mb-2" style={{ fontSize: '2.2rem' }}>
                Join Our Community
              </h2>
              <p className="mb-0" style={{ opacity: 0.9, maxWidth: 440 }}>
                Unlock early previews, faster checkout, saved favorites, and personalized recommendations.
              </p>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Register;
