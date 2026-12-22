import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { FaArrowRight, FaShieldAlt, FaTruck, FaUndo, FaGem } from 'react-icons/fa';
import './Home.css';

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <>
      <section className="home-hero">
        <Container>
          <div className="home-hero-content">
            <span className="home-hero-eyebrow">New Season Edit</span>
            <h1 className="home-hero-title">
              Timeless Luxury, Carried Effortlessly
            </h1>
            <p className="home-hero-subtitle">
              Discover our curated range of designer totes, sculpted crossbodies, and evening clutches crafted to elevate every moment.
            </p>
            <div className="d-flex flex-wrap gap-3 justify-content-center justify-content-md-start">
              <button
                type="button"
                className="btn-luxury"
                onClick={() => navigate('/search')}
              >
                Shop Collection <FaArrowRight size={13} />
              </button>
              <button
                type="button"
                className="btn-luxury-outline"
                onClick={() => navigate('/new-arrivals')}
              >
                Explore New Arrivals
              </button>
            </div>
          </div>
        </Container>
      </section>

      <section className="feature-strip py-4">
        <Container>
          <Row className="g-3">
            <Col xs={6} lg={3}>
              <div className="feature-item">
                <div className="feature-icon"><FaTruck size={18} /></div>
                <div>
                  <div className="fw-semibold small">Free Shipping</div>
                  <div className="text-muted" style={{ fontSize: '0.78rem' }}>Orders over ₹5,000</div>
                </div>
              </div>
            </Col>
            <Col xs={6} lg={3}>
              <div className="feature-item">
                <div className="feature-icon"><FaGem size={17} /></div>
                <div>
                  <div className="fw-semibold small">Curated Quality</div>
                  <div className="text-muted" style={{ fontSize: '0.78rem' }}>Premium craftsmanship</div>
                </div>
              </div>
            </Col>
            <Col xs={6} lg={3}>
              <div className="feature-item">
                <div className="feature-icon"><FaUndo size={16} /></div>
                <div>
                  <div className="fw-semibold small">Easy Returns</div>
                  <div className="text-muted" style={{ fontSize: '0.78rem' }}>14-day hassle-free</div>
                </div>
              </div>
            </Col>
            <Col xs={6} lg={3}>
              <div className="feature-item">
                <div className="feature-icon"><FaShieldAlt size={17} /></div>
                <div>
                  <div className="fw-semibold small">Secure Checkout</div>
                  <div className="text-muted" style={{ fontSize: '0.78rem' }}>COD &amp; Online Payments</div>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
};

export default HomePage;
