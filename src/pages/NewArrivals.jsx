import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import ProductCard from '../components/ProductCard';
import './HolidayCollection.css';

const newArrivalProducts = [
  { id: 'new-1', image: '/images/newarr1.webp', title: 'Marcy Tote Bag', brand: 'Coach', category: 'Tote', price: 5999, discountPrice: 5499, rating: 4.8 },
  { id: 'new-2', image: '/images/riya1.jpg', title: 'Selene Hobo Bag', brand: 'LuxuryLife', category: 'Shoulder Bag', price: 4999, discountPrice: 4499, rating: 4.7 },
  { id: 'new-3', image: '/images/newarr3.webp', title: 'Selene Mini Hobo', brand: 'LuxuryLife', category: 'Shoulder Bag', price: 3499, discountPrice: 2999, rating: 4.6 },
  { id: 'new-4', image: '/images/newarr4.webp', title: 'Moira Crossbody Bag', brand: 'Gucci', category: 'Crossbody', price: 3999, discountPrice: 3499, rating: 4.7 },
  { id: 'new-5', image: '/images/newarr5.webp', title: 'Melissa Structured Tote', brand: 'Prada', category: 'Tote', price: 5999, discountPrice: 5499, rating: 4.9 },
  { id: 'new-6', image: '/images/newarr6.webp', title: 'Melissa Soft Tote', brand: 'LuxuryLife', category: 'Tote', price: 4999, discountPrice: 4499, rating: 4.6 },
  { id: 'new-7', image: '/images/newarr7.webp', title: 'Harbour Crossbody Bag', brand: 'Coach', category: 'Crossbody', price: 3499, discountPrice: 2999, rating: 4.5 },
  { id: 'new-8', image: '/images/newarr8.webp', title: 'Ace Leather Tote', brand: 'Dior', category: 'Tote', price: 3999, discountPrice: 3499, rating: 4.8 },
  { id: 'new-9', image: '/images/newarr9.webp', title: 'Sally Shoulder Bag', brand: 'Saint Laurent', category: 'Shoulder Bag', price: 4999, discountPrice: 4499, rating: 4.7 },
  { id: 'new-10', image: '/images/newarr10.webp', title: 'Cece Shoulder Bag', brand: 'Chanel', category: 'Shoulder Bag', price: 3499, discountPrice: 2999, rating: 4.6 },
  { id: 'new-11', image: '/images/newarr11.webp', title: 'Dusk Crossbody Bag', brand: 'LuxuryLife', category: 'Crossbody', price: 3999, discountPrice: 3499, rating: 4.8 },
];

const NewArrival = () => (
  <div>
    <div className="collection-banner">
      <img src="/images/NewArrivals.webp" alt="New Arrivals" />
      <div className="collection-banner-overlay">
        <h1>New Arrivals</h1>
        <p>Freshly crafted silhouettes just landed in our seasonal edit.</p>
      </div>
    </div>
    <Container className="py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <span className="text-muted small">{newArrivalProducts.length} new pieces</span>
      </div>
      <Row className="g-3 g-md-4">
        {newArrivalProducts.map((product) => (
          <Col key={product.id} xs={12} sm={6} md={4} lg={3}>
            <ProductCard product={product} badgeText="New" />
          </Col>
        ))}
      </Row>
    </Container>
  </div>
);

export default NewArrival;
