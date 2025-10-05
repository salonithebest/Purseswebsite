import React, { useState, useEffect } from 'react';
import { Form, Button, Card, Container, Spinner, Alert, Row, Col } from 'react-bootstrap';
import { useNavigate, Link } from 'react-router-dom';
import './register.css';

const Register = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    cpassword: '',
  });

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);
  const [isValid, setIsValid] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    setServerError('');
  };

  useEffect(() => {
    validateForm();
  }, [form]);

  const validateForm = () => {
    const newErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.email) newErrors.email = 'Email is required';
    else if (!emailPattern.test(form.email)) newErrors.email = 'Invalid email format';

    if (!form.password) newErrors.password = 'Password is required';
    else if (form.password.length < 6) newErrors.password = 'Minimum 6 characters';

    if (!form.cpassword) newErrors.cpassword = 'Confirm your password';
    else if (form.password !== form.cpassword) newErrors.cpassword = 'Passwords do not match';

    setErrors(newErrors);
    setIsValid(Object.keys(newErrors).length === 0);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isValid) return;

    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          password: form.password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Registration failed');
      }

      // Registration successful
      navigate('/');
    } catch (err) {
      setServerError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container fluid className="vh-100 p-0">
      <Row className="h-100 g-0">
        {/* Form Column (40%) */}
        <Col 
          md={5}
          className="d-flex align-items-center justify-content-center p-4"
          style={{
            background: 'linear-gradient(135deg, #e0f7fa, #80deea, #4dd0e1, #26c6da)'
          }}
        >
          <Card className="register-card p-4 shadow-lg" style={{ width: '100%', maxWidth: '400px' }}>
            <h3 className="text-center mb-4 text-white">Register</h3>
            <Form onSubmit={handleSubmit} noValidate>
              {serverError && <Alert variant="danger" className="fade-in-error">{serverError}</Alert>}

              <Form.Group className="mb-3">
                <Form.Label className="text-white">Name</Form.Label>
                <Form.Control
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  isInvalid={!!errors.name}
                />
                {errors.name && <div className="fade-in-error">{errors.name}</div>}
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label className="text-white">Email address</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter email"
                  isInvalid={!!errors.email}
                />
                {errors.email && <div className="fade-in-error">{errors.email}</div>}
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label className="text-white">Password</Form.Label>
                <Form.Control
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Password"
                  isInvalid={!!errors.password}
                />
                {errors.password && <div className="fade-in-error">{errors.password}</div>}
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label className="text-white">Confirm Password</Form.Label>
                <Form.Control
                  type="password"
                  name="cpassword"
                  value={form.cpassword}
                  onChange={handleChange}
                  placeholder="Confirm Password"
                  isInvalid={!!errors.cpassword}
                />
                {errors.cpassword && <div className="fade-in-error">{errors.cpassword}</div>}
              </Form.Group>

              <Button
                type="submit"
                className={`w-100 mt-2 ${isValid ? 'btn-success' : 'glass-button'}`}
                disabled={!isValid || loading}
              >
                {loading ? <Spinner animation="border" size="sm" /> : 'Register'}
              </Button>

              <div className="text-center mt-3">
                <span className="text-white">Already a user? </span>
                <Link to="/login" className="login-link">Login here</Link>
              </div>
            </Form>
          </Card>
        </Col>

        {/* Image Column (70%) */}
        <Col md={7} className="h-100 d-none d-md-block p-0 position-relative">
          <div className="bg-dark h-100 w-100">
            <img
              src="/public/images/Box2.jpg"
              alt="Modern workspace with clean desk setup, laptop, smartphone, and coffee cup on a wooden surface with morning sunlight"
              className="h-100 w-100 object-fit-cover"
              style={{ opacity: 0.9 }}
            />
          </div>
          <div className="position-absolute bottom-0 start-0 p-5 text-white">
            <h2 className="fw-bold">Join Our Community</h2>
            <p className="mb-0">Create an account to get started!</p>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default Register;
