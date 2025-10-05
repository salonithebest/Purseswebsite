import React from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { FaInstagram, FaFacebookF, FaTwitter, FaYoutube } from "react-icons/fa";

const Footer = () => (
  <footer
    className="footer-luxury"
    style={{
      background: "linear-gradient(135deg, #232526 0%, #434345 100%)",
      color: "#e0e0e0",
      paddingTop: "48px",
      paddingBottom: "28px",
    }}
  >
    <Container fluid="lg">
      <Row className="mb-4 justify-content-center">
        {/* Brand + Description */}
        <Col md={4} className="mb-4 mb-md-0">
          <div
            style={{
              fontWeight: 700,
              letterSpacing: 2,
              fontSize: 26,
              color: "#fff",
              marginBottom: 18,
            }}
          >
            Luxury<span style={{ color: "#e0e0e0", fontWeight: 700 }}>Life</span>
          </div>
          <div style={{ fontSize: "1.04rem", color: "#cccccc", lineHeight: 1.6 }}>
            Timeless elegance. Meticulously crafted handbags for the modern woman. Discover your next statement piece.
          </div>
        </Col>

        {/* Quick Links */}
        <Col md={2} className="mb-4 mb-md-0">
          <div
            style={{
              color: "#fff",
              fontWeight: 700,
              textTransform: "uppercase",
              marginBottom: 18,
              letterSpacing: "1.5px",
              fontSize: 16,
            }}
          >
            Quick Links
          </div>
          <ul className="list-unstyled" style={{ lineHeight: 2 }}>
            <li>
              <a href="/collections" className="footer-link" style={{ color: "#e0e0e0", textDecoration: "none" }}>Collections</a>
            </li>
            <li>
              <a href="/about" className="footer-link" style={{ color: "#e0e0e0", textDecoration: "none" }}>About Us</a>
            </li>
            <li>
              <a href="/contact" className="footer-link" style={{ color: "#e0e0e0", textDecoration: "none" }}>Contact</a>
            </li>
            <li>
              <a href="/care" className="footer-link" style={{ color: "#e0e0e0", textDecoration: "none" }}>Care Guide</a>
            </li>
          </ul>
        </Col>

        {/* Newsletter */}
        <Col md={3} className="mb-4 mb-md-0">
          <div
            style={{
              color: "#fff",
              fontWeight: 700,
              textTransform: "uppercase",
              marginBottom: 18,
              letterSpacing: "1.5px",
              fontSize: 16,
            }}
          >
            Newsletter
          </div>
          <Form>
            <Form.Group controlId="formEmail">
              <Form.Control
                type="email"
                placeholder="Your email"
                className="mb-2"
                style={{
                  backgroundColor: "#222",
                  border: "none",
                  color: "#fff",
                  borderRadius: 5,
                }}
              />
            </Form.Group>
            <Button
              variant="light"
              size="sm"
              className="fw-bold"
              style={{
                padding: "5px 20px",
                borderRadius: 5,
                color: "#222",
                fontWeight: 600,
              }}
            >
              Subscribe
            </Button>
          </Form>
        </Col>

        {/* Social Links */}
        <Col md={3} className="text-md-end">
          <div
            style={{
              color: "#fff",
              fontWeight: 700,
              textTransform: "uppercase",
              marginBottom: 18,
              letterSpacing: "1.5px",
              fontSize: 16,
            }}
          >
            Follow Us
          </div>
          <div className="d-flex justify-content-md-end gap-3">
            <a href="https://instagram.com" className="footer-social" style={{ color: "#e0e0e0" }}><FaInstagram size={22} /></a>
            <a href="https://facebook.com" className="footer-social" style={{ color: "#e0e0e0" }}><FaFacebookF size={22} /></a>
            <a href="https://twitter.com" className="footer-social" style={{ color: "#e0e0e0" }}><FaTwitter size={22} /></a>
            <a href="https://youtube.com" className="footer-social" style={{ color: "#e0e0e0" }}><FaYoutube size={22} /></a>
          </div>
        </Col>
      </Row>
      <hr style={{ borderColor: "#494949" }} />
      <Row>
        <Col className="text-center">
          <small style={{ color: "#bdbdbd" }}>
            &copy; {new Date().getFullYear()} LuxuryLife. All rights reserved.
          </small>
        </Col>
      </Row>
    </Container>
  </footer>
);

export default Footer;
