import React from 'react';
import { Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const NotFound = () => (
  <Container className="py-5 text-center">
    <div className="bg-white border rounded-4 p-5 shadow-sm mx-auto" style={{ maxWidth: 520 }}>
      <div
        className="font-serif fw-bold mb-2"
        style={{ fontSize: '4rem', color: 'var(--brand-gold)', lineHeight: 1 }}
      >
        404
      </div>
      <h1 className="fw-bold mb-2" style={{ fontSize: '1.6rem' }}>
        Page not found
      </h1>
      <p className="text-muted mb-4">
        The page you&apos;re looking for doesn&apos;t exist or may have moved.
      </p>
      <div className="d-flex flex-wrap justify-content-center gap-2">
        <Link to="/" className="btn-luxury text-decoration-none">
          Back Home
        </Link>
        <Link to="/search" className="btn-luxury-outline text-decoration-none">
          Shop Handbags
        </Link>
      </div>
    </div>
  </Container>
);

export default NotFound;
