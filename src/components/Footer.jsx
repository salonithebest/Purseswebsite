import React, { useState } from 'react';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaInstagram, FaFacebookF, FaTwitter, FaYoutube } from 'react-icons/fa';
import { toast } from 'react-toastify';

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      toast.error('Please enter a valid email address.');
      return;
    }
    toast.success('Thank you for subscribing to LuxuryLife updates!');
    setEmail('');
  };

  return (
    <footer className="footer-luxury mt-auto">
      <Container>
        <Row className="g-4 mb-4">
          <Col xs={12} md={4}>
            <div
              className="font-serif mb-3"
              style={{ fontWeight: 700, letterSpacing: 1, fontSize: '1.65rem', color: '#fff' }}
            >
              Luxury<span style={{ color: 'var(--brand-gold)' }}>Life</span>
            </div>
            <p style={{ fontSize: '0.92rem', color: '#c8cec9', lineHeight: 1.7, maxWidth: 320 }}>
              Timeless elegance. Meticulously crafted handbags for the modern wardrobe. Discover your next statement piece.
            </p>
          </Col>

          <Col xs={6} md={2}>
            <div className="footer-heading">Shop</div>
            <ul className="list-unstyled mb-0">
              <li><Link to="/search" className="footer-link">All Handbags</Link></li>
              <li><Link to="/new-arrivals" className="footer-link">New Arrivals</Link></li>
              <li><Link to="/best-sellers" className="footer-link">Best Sellers</Link></li>
              <li><Link to="/holiday-collection" className="footer-link">Holiday Collection</Link></li>
            </ul>
          </Col>

          <Col xs={6} md={2}>
            <div className="footer-heading">Account</div>
            <ul className="list-unstyled mb-0">
              <li><Link to="/profile" className="footer-link">My Profile</Link></li>
              <li><Link to="/order-details" className="footer-link">My Orders</Link></li>
              <li><Link to="/wishlist" className="footer-link">Wishlist</Link></li>
              <li><Link to="/about-us" className="footer-link">About Us</Link></li>
            </ul>
          </Col>

          <Col xs={12} md={4}>
            <div className="footer-heading">Newsletter</div>
            <p style={{ fontSize: '0.86rem', color: '#c8cec9' }} className="mb-2">
              Join our list for early access to new collections and exclusive offers.
            </p>
            <Form onSubmit={handleSubscribe} className="d-flex gap-2 mb-3">
              <Form.Control
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                aria-label="Newsletter email address"
                style={{
                  backgroundColor: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  color: '#fff',
                  borderRadius: 999,
                  fontSize: '0.88rem',
                }}
              />
              <Button type="submit" className="btn-gold text-nowrap px-3 py-2" style={{ fontSize: '0.84rem' }}>
                Subscribe
              </Button>
            </Form>
            <div className="d-flex gap-2">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="footer-social" aria-label="Instagram">
                <FaInstagram size={16} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="footer-social" aria-label="Facebook">
                <FaFacebookF size={16} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="footer-social" aria-label="Twitter">
                <FaTwitter size={16} />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="footer-social" aria-label="YouTube">
                <FaYoutube size={16} />
              </a>
            </div>
          </Col>
        </Row>

        <hr style={{ borderColor: 'rgba(255,255,255,0.14)' }} />
        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2 pt-1">
          <small style={{ color: '#b4bbb6' }}>
            &copy; {new Date().getFullYear()} LuxuryLife. All rights reserved.
          </small>
          <small style={{ color: '#b4bbb6' }}>
            Complimentary gift wrap &nbsp;·&nbsp; 14-day easy returns
          </small>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
