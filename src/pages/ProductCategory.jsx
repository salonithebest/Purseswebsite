import React, { useState, useEffect } from 'react';
import '/src/pages/Home.css';

import { Container, Row, Col, Nav, Card } from 'react-bootstrap';
import AOS from 'aos';
import 'aos/dist/aos.css';

const ProductCategories = () => {
  const [activeTab, setActiveTab] = useState('new-arrivals');

  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  const categories = [
    { key: 'new-arrivals', label: 'New Arrivals' },
    { key: 'trending', label: 'Trending' },
    { key: 'best-sellers', label: 'Best Sellers' },
    { key: 'hot-sales', label: 'Hot Sales' }
  ];

  const products = {
    'new-arrivals': [
      { name: 'College Backpack Bag', price: 3535, originalPrice: 4000, image:'/public/images/new1.jpeg' },
      { name: 'Women Backpack bag', price: 2500, originalPrice: 3000, image: '/public/images/new2.jpeg' },
      { name: 'Hand Held Bag', price: 9999, originalPrice: 12000, image: '/public/images/new3.jpeg' },
      { name: 'Red leather bag', price: 3500, originalPrice: 4500, image: '/public/images/new4.jpeg' }
    ],
    'trending': [
      { name: 'Designer Clutch', price: 8500, originalPrice: 10000, image: '/public/images/trend4.jpeg' },
      { name: 'Vintage Satchel', price: 6500, originalPrice: 8000, image: '/public/images/trend2.jpeg' },
      { name: 'Modern Tote', price: 4500, originalPrice: 6000, image: '/public/images/trend3.jpeg' },
      { name: 'Crossbody Bag', price: 3500, originalPrice: 5000, image: '/public/images/trend1.jpeg' }
    ],
    'best-sellers': [
      { name: 'Premium Handbag', price: 15500, originalPrice: 20000, image: '/public/images/bestsell1.jpeg' },
      { name: 'Classic Purse', price: 9500, originalPrice: 12000, image: '/public/images/bestsell2.jpeg' },
      { name: 'Evening Bag', price: 7500, originalPrice: 9000, image: '/public/images/bestsell3.jpeg' },
      { name: 'Day Pack', price: 5500, originalPrice: 7000, image: '/public/images/bestsell4.jpeg' }
    ],
    'hot-sales': [
      { name: 'Sale Handbag', price: 2500, originalPrice: 5000, image: '/public/images/trend4.jpeg' },
      { name: 'Clearance Tote', price: 1500, originalPrice: 3500, image: '/public/images/trend3.jpeg' },
      { name: 'Discount Backpack', price: 3000, originalPrice: 6000, image: '/public/images/new1.jpeg' },
      { name: 'Special Offer Bag', price: 2000, originalPrice: 4000, image: '/public/images/bestsell3.jpeg' }
    ]
  };

  return (
    <section className="category-section-gradient py-5">
      <Container className="w-100">
        <div className="text-center mb-5">
          <h2 className="fw-bold mb-3" data-aos="fade-down">Our Products</h2>
          <p className="text-muted" data-aos="fade-up" data-aos-delay="100">
            From celebrity inspired womens fashion to the latest in trend lead styles.
          </p>
        </div>
        
        <Nav variant="pills" className="justify-content-center mb-5 category-nav">
          {categories.map((category) => (
            <Nav.Item key={category.key}>
              <Nav.Link
                active={activeTab === category.key}
                onClick={() => setActiveTab(category.key)}
                className="mx-2 category-tab"
                data-aos="zoom-in"
                data-aos-delay="200"
              >
                {category.label}
              </Nav.Link>
            </Nav.Item>
          ))}
        </Nav>

        <Row>
         {products[activeTab].map((product, index) => (
  <Col key={index} sm={6} lg={3} className="mb-4">
    <Card
      className="border-0 shadow-sm h-100 product-card"
      data-aos="fade-up"
      data-aos-delay={index * 100}
    >
      <div
        className="card-img-top position-relative overflow-hidden d-flex justify-content-center align-items-center"
        style={
          activeTab === 'trending'
            ? { width: '300px', height: '500px', margin: '0 auto', background: 'transparent' }
            : activeTab === 'best-sellers'
              ? { width: '280px', height: '400px', margin: '0 auto', background: 'transparent' }
              : activeTab === 'hot-sales'
                ? { width: '260px', height: '370px', margin: '0 auto', background: 'transparent' }
                : { height: '340px', background: 'transparent' }
        }
      >
        <img
          src={product.image}
          alt={product.name}
          className="img-fluid text-center"
          style={
            activeTab === 'trending'
              ? { width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s' }
              : activeTab === 'best-sellers'
                ? { width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s' }
                : activeTab === 'hot-sales'
                  ? { width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s' }
                  : { width: '100%', height: '100%', objectFit: 'contain', transition: 'transform 0.4s' }
          }
        />
      </div>
      <Card.Body className="text-center">
        <Card.Title className="h6 mb-2">{product.name}</Card.Title>
        <div className="d-flex justify-content-center align-items-center gap-2">
          <span className="fw-bold text-primary price-rupee" data-aos="zoom-in" data-aos-delay={index * 120}>
            ₹{product.price.toLocaleString()}
          </span>
          <span className="text-muted text-decoration-line-through small">
            ₹{product.originalPrice.toLocaleString()}
          </span>
        </div>
        
      </Card.Body>
    </Card>
  </Col>
))}       

<div className="brand-marquee-wrapper py-3">
  <div className="brand-marquee">
    <span className="brand-logo">VOGUE</span>
    <span className="brand-logo">BAZAAR</span>
    <span className="brand-logo">COSMOPOLITAN</span>
    <span className="brand-logo">ELLE</span>
    <span className="brand-logo">GRAZIA</span>
    <span className="brand-logo">BAZAAR</span>
    <span className="brand-logo">COSMOPOLITAN</span>
    <span className="brand-logo">ELLE</span>
    {/* Repeat for smooth loop */}
    <span className="brand-logo">VOGUE</span>
    <span className="brand-logo">BAZAAR</span>
    <span className="brand-logo">COSMOPOLITAN</span>
    <span className="brand-logo">ELLE</span>
    <span className="brand-logo">GRAZIA</span>
    <span className="brand-logo">BAZAAR</span>
    <span className="brand-logo">COSMOPOLITAN</span>
    <span className="brand-logo">ELLE</span>
  </div>
</div>
           </Row>
      </Container>
    </section>
  );
};

export default ProductCategories;

