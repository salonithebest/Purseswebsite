import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import ProductCard from '../components/ProductCard';
import './HolidayCollection.css';

const bestSellerProducts = [
  { id: 'best-1', image: '/images/newarr11.webp', title: 'Dusk Signature Crossbody', brand: 'LuxuryLife', category: 'Crossbody', price: 5999, discountPrice: 5499, rating: 4.9, reviews: 312 },
  { id: 'best-2', image: '/images/newarr10.webp', title: 'Cece Classic Shoulder Bag', brand: 'Chanel', category: 'Shoulder Bag', price: 4999, discountPrice: 4499, rating: 4.8, reviews: 245 },
  { id: 'best-3', image: '/images/newarr9.webp', title: 'Sally Leather Shoulder Bag', brand: 'Saint Laurent', category: 'Shoulder Bag', price: 3499, discountPrice: 2999, rating: 4.7, reviews: 189 },
  { id: 'best-4', image: '/images/newarr8.webp', title: 'Ace Classic Tote', brand: 'Dior', category: 'Tote', price: 3999, discountPrice: 3499, rating: 4.8, reviews: 204 },
  { id: 'best-5', image: '/images/newarr7.webp', title: 'Harbour Everyday Crossbody', brand: 'Coach', category: 'Crossbody', price: 5999, discountPrice: 5499, rating: 4.9, reviews: 176 },
  { id: 'best-6', image: '/images/newarr6.webp', title: 'Melissa Atelier Tote', brand: 'Prada', category: 'Tote', price: 4999, discountPrice: 4499, rating: 4.7, reviews: 142 },
  { id: 'best-7', image: '/images/newarr5.webp', title: 'Harbour Mini Crossbody', brand: 'LuxuryLife', category: 'Crossbody', price: 3499, discountPrice: 2999, rating: 4.6, reviews: 129 },
  { id: 'best-8', image: '/images/newarr4.webp', title: 'Moira Evening Crossbody', brand: 'Gucci', category: 'Crossbody', price: 3999, discountPrice: 3499, rating: 4.8, reviews: 198 },
  { id: 'best-9', image: '/images/newarr3.webp', title: 'Selene Sculpted Hobo', brand: 'LuxuryLife', category: 'Shoulder Bag', price: 4999, discountPrice: 4499, rating: 4.7, reviews: 163 },
  { id: 'best-10', image: '/images/newarr2.webp', title: 'Cece Mini Shoulder Bag', brand: 'Dior', category: 'Shoulder Bag', price: 3499, discountPrice: 2999, rating: 4.6, reviews: 118 },
  { id: 'best-11', image: '/images/newarr1.webp', title: 'Marcy Icon Tote', brand: 'Louis Vuitton', category: 'Tote', price: 3999, discountPrice: 3499, rating: 4.9, reviews: 277 },
];

const BestSeller = () => (
  <div>
    <div className="collection-banner">
      <img src="/images/bestsellerbg.webp" alt="Best Sellers" />
      <div className="collection-banner-overlay">
        <h1>Best Sellers</h1>
        <p>Timeless icons chosen again and again by our community.</p>
      </div>
    </div>
    <Container className="py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <span className="text-muted small">{bestSellerProducts.length} top-rated pieces</span>
      </div>
      <Row className="g-3 g-md-4">
        {bestSellerProducts.map((product) => (
          <Col key={product.id} xs={12} sm={6} md={4} lg={3}>
            <ProductCard product={product} badgeText="Best Seller" />
          </Col>
        ))}
      </Row>
    </Container>
  </div>
);

export default BestSeller;
