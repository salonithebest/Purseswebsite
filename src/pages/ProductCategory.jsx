import React, { useState } from 'react';
import { Container, Row, Col, Nav } from 'react-bootstrap';
import ProductCard from '../components/ProductCard';
import './Home.css';

const categories = [
  { key: 'new-arrivals', label: 'New Arrivals' },
  { key: 'trending', label: 'Trending' },
  { key: 'best-sellers', label: 'Best Sellers' },
  { key: 'hot-sales', label: 'Hot Sales' },
];

const catalogByTab = {
  'new-arrivals': [
    { id: 'cat-na-1', title: 'College Backpack Bag', brand: 'Coach', category: 'Backpack', price: 4000, discountPrice: 3535, rating: 4.5, image: '/images/new1.jpeg' },
    { id: 'cat-na-2', title: 'Structured Carryall Tote', brand: 'Prada', category: 'Tote', price: 3000, discountPrice: 2500, rating: 4.6, image: '/images/new2.jpeg' },
    { id: 'cat-na-3', title: 'Hand Held Luxury Bag', brand: 'Fendi', category: 'Top Handle', price: 12000, discountPrice: 9999, rating: 4.9, image: '/images/new3.jpeg' },
    { id: 'cat-na-4', title: 'Crimson Leather Saddle', brand: 'Dior', category: 'Shoulder Bag', price: 4500, discountPrice: 3500, rating: 4.7, image: '/images/new4.jpeg' },
  ],
  trending: [
    { id: 'cat-tr-1', title: 'Designer Evening Clutch', brand: 'Saint Laurent', category: 'Clutch', price: 10000, discountPrice: 8500, rating: 4.8, image: '/images/trend4.jpeg' },
    { id: 'cat-tr-2', title: 'Vintage Satchel', brand: 'Givenchy', category: 'Top Handle', price: 8000, discountPrice: 6500, rating: 4.7, image: '/images/trend2.jpeg' },
    { id: 'cat-tr-3', title: 'Modern Rockstud Tote', brand: 'Valentino', category: 'Tote', price: 6000, discountPrice: 4500, rating: 4.6, image: '/images/trend3.jpeg' },
    { id: 'cat-tr-4', title: 'Minimalist Crossbody', brand: 'Bottega Veneta', category: 'Crossbody', price: 5000, discountPrice: 3500, rating: 4.6, image: '/images/trend1.jpeg' },
  ],
  'best-sellers': [
    { id: 'cat-bs-1', title: 'Premium Top Handle', brand: 'Hermès', category: 'Top Handle', price: 20000, discountPrice: 15500, rating: 5.0, image: '/images/bestsell1.jpeg' },
    { id: 'cat-bs-2', title: 'Classic Cream Hobo', brand: 'LuxuryLife', category: 'Shoulder Bag', price: 12000, discountPrice: 9500, rating: 4.8, image: '/images/bestsell2.jpeg' },
    { id: 'cat-bs-3', title: 'Golden Evening Bag', brand: 'Dior', category: 'Clutch', price: 9000, discountPrice: 7500, rating: 4.7, image: '/images/bestsell3.jpeg' },
    { id: 'cat-bs-4', title: 'Destiny Day Pack', brand: 'Coach', category: 'Backpack', price: 7000, discountPrice: 5500, rating: 4.5, image: '/images/bestsell4.jpeg' },
  ],
  'hot-sales': [
    { id: 'cat-hs-1', title: 'Sale Evening Clutch', brand: 'Saint Laurent', category: 'Clutch', price: 5000, discountPrice: 2500, rating: 4.6, image: '/images/trend4.jpeg' },
    { id: 'cat-hs-2', title: 'Clearance Studded Tote', brand: 'Valentino', category: 'Tote', price: 3500, discountPrice: 1500, rating: 4.4, image: '/images/trend3.jpeg' },
    { id: 'cat-hs-3', title: 'Discount Travel Tote', brand: 'Louis Vuitton', category: 'Tote', price: 6000, discountPrice: 3000, rating: 4.7, image: '/images/new1.jpeg' },
    { id: 'cat-hs-4', title: 'Special Offer Clutch', brand: 'Dior', category: 'Clutch', price: 4000, discountPrice: 2000, rating: 4.5, image: '/images/bestsell3.jpeg' },
  ],
};

const brandLogos = ['VOGUE', 'BAZAAR', 'COSMOPOLITAN', 'ELLE', 'GRAZIA', 'MARIE CLAIRE'];

const ProductCategories = () => {
  const [activeTab, setActiveTab] = useState('new-arrivals');

  return (
    <>
      <section className="category-section-gradient py-5">
        <Container>
          <div className="text-center mb-4">
            <h2 className="section-heading">Curated Collections</h2>
            <p className="section-subtitle">
              From runway-inspired icons to effortless everyday companions.
            </p>
          </div>

          <Nav variant="pills" className="category-nav mb-4" role="tablist">
            {categories.map((category) => (
              <Nav.Item key={category.key}>
                <Nav.Link
                  as="button"
                  type="button"
                  active={activeTab === category.key}
                  onClick={() => setActiveTab(category.key)}
                  className="category-tab"
                >
                  {category.label}
                </Nav.Link>
              </Nav.Item>
            ))}
          </Nav>

          <Row className="g-3 g-md-4">
            {catalogByTab[activeTab].map((product) => (
              <Col key={product.id} xs={12} sm={6} lg={3}>
                <ProductCard product={product} />
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <div className="brand-marquee-wrapper" aria-label="As featured in">
        <div className="brand-marquee">
          {[...brandLogos, ...brandLogos, ...brandLogos].map((logo, idx) => (
            <span key={`${logo}-${idx}`} className="brand-logo">
              {logo}
            </span>
          ))}
        </div>
      </div>
    </>
  );
};

export default ProductCategories;
