import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    // Basic validation
    if (!email || !password) {
      setError('Please fill in all fields');
      setIsSubmitting(false);
      return;
    }

    // Simulate API call
    setTimeout(() => {
      console.log('Login submitted:', { email, password });
      setIsSubmitting(false);
      // Handle successful login logic here
    }, 1000);
  };

  return (
    <Container fluid className="vh-100 p-0">
      <Row className="h-100 g-0">
        {/* Form Column (40%) */}
        <Col 
          md={5} 
          className="d-flex align-items-center justify-content-center"
          style={{
            background: 'linear-gradient(135deg, #e0f7fa, #80deea, #4dd0e1, #26c6da)'
          }}
        >
          <div className="p-4" style={{ width: '100%', maxWidth: '400px' }}>
            <h2 className="text-center mb-4">Welcome Back</h2>
            <p className="text-center mb-4 text-muted">Sign in to continue to your account</p>
            
            {error && <Alert variant="danger">{error}</Alert>}

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3" controlId="formEmail">
                <Form.Label>Email address</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="Enter email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </Form.Group>

              <Form.Group className="mb-4" controlId="formPassword">
                <Form.Label>Password</Form.Label>
                <Form.Control
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </Form.Group>

              <Button 
                variant="primary" 
                type="submit" 
                className="w-100 mb-3"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Signing in...' : 'Sign In'}
              </Button>

              <div className="text-center mt-3">
                <a href="#" className="text-decoration-none">Forgot password?</a>
              </div>
              <div className="text-center mt-3">
              <span className="text-white">Create an Account? </span>
                <Link to="/register" className="register-link">Register here</Link>
              </div>
            </Form>
          </div>
        </Col>

        {/* Image Column (70%) */}
        <Col md={7} className="h-100 d-none d-md-block p-0">
          <div 
            style={{
              height: '100%',
              backgroundImage: 'url(/public/images/Box2.jpg)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundColor: '#f8f9fa' // fallback color
            }}
            aria-label="Modern workspace with laptop, plants, and natural lighting in a bright office setting"
          />
        </Col>
      </Row>
    </Container>
  );
};

export default Login;