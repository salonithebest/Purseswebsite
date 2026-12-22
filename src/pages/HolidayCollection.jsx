import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import ProductCard from '../components/ProductCard';
import './HolidayCollection.css';

const holidayProducts = [
  { id: 'holi-1', image: '/images/holi1.jpg', title: 'Martina Holiday Tote', brand: 'LuxuryLife', category: 'Tote', price: 5999, discountPrice: 5499, rating: 4.8 },
  { id: 'holi-2', image: '/images/holi2.webp', title: 'Destiny Evening Tote', brand: 'LuxuryLife', category: 'Tote', price: 4999, discountPrice: 4499, rating: 4.7 },
  { id: 'holi-3', image: '/images/holi3.jpg', title: 'Soleil Festive Crossbody', brand: 'Dior', category: 'Crossbody', price: 3499, discountPrice: 2999, rating: 4.6 },
  { id: 'holi-4', image: '/images/holi4.webp', title: 'Amalfi Shoulder Bag', brand: 'Gucci', category: 'Shoulder Bag', price: 3999, discountPrice: 3499, rating: 4.7 },
  { id: 'holi-5', image: '/images/holi5.webp', title: 'Velvet Martina Tote', brand: 'LuxuryLife', category: 'Tote', price: 5999, discountPrice: 5499, rating: 4.9 },
  { id: 'holi-6', image: '/images/holi6.jpg', title: 'Destiny Gold Clasp Tote', brand: 'Prada', category: 'Tote', price: 4999, discountPrice: 4499, rating: 4.6 },
  { id: 'holi-7', image: '/images/holi7.webp', title: 'Soleil Pearl Crossbody', brand: 'Chanel', category: 'Crossbody', price: 3499, discountPrice: 2999, rating: 4.8 },
  { id: 'holi-8', image: '/images/holi8.webp', title: 'Amalfi Ivory Shoulder Bag', brand: 'LuxuryLife', category: 'Shoulder Bag', price: 3999, discountPrice: 3499, rating: 4.5 },
  { id: 'holi-9', image: '/images/holi9.webp', title: 'Destiny Crimson Tote', brand: 'Dior', category: 'Tote', price: 4999, discountPrice: 4499, rating: 4.7 },
  { id: 'holi-10', image: '/images/holi10.webp', title: 'Soleil Midnight Crossbody', brand: 'Saint Laurent', category: 'Crossbody', price: 3499, discountPrice: 2999, rating: 4.8 },
  { id: 'holi-11', image: '/images/holi11.webp', title: 'Amalfi Champagne Bag', brand: 'LuxuryLife', category: 'Shoulder Bag', price: 3999, discountPrice: 3499, rating: 4.6 },
];

const HolidayCollection = () => (
  <div>
    <div className="collection-banner">
      <img src="/images/HolidayCollect.webp" alt="Holiday Collection" />
      <div className="collection-banner-overlay">
        <h1>Holiday Collection</h1>
        <p>Celebratory silhouettes and limited-edition finishes designed for unforgettable evenings.</p>
      </div>
    </div>
    <Container className="py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <span className="text-muted small">{holidayProducts.length} pieces</span>
      </div>
      <Row className="g-3 g-md-4">
        {holidayProducts.map((product) => (
          <Col key={product.id} xs={12} sm={6} md={4} lg={3}>
            <ProductCard product={product} badgeText="Holiday" />
          </Col>
        ))}
      </Row>
    </Container>
  </div>
);

export default HolidayCollection;
