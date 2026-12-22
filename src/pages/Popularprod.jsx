import React, { useEffect } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import ProductCard from '../components/ProductCard';
import './Home.css';

const popularProducts = [
  {
    id: 'pop-dior-1',
    title: 'Dior Classic Lady Tote',
    brand: 'Dior',
    category: 'Tote',
    price: 9499,
    discountPrice: 7999,
    rating: 4.9,
    reviews: 182,
    color: 'Black',
    image: '/images/_dior-removebg-preview.png',
    description: 'Signature quilted silhouette with gold-tone charms and structured top handles.',
  },
  {
    id: 'pop-dior-2',
    title: 'Dior Micro Elegance Bag',
    brand: 'Dior',
    category: 'Crossbody',
    price: 6499,
    discountPrice: 5499,
    rating: 4.8,
    reviews: 145,
    color: 'Beige',
    image: '/images/dior2-removebg-preview.png',
    description: 'Compact day-to-evening bag crafted for effortless elegance.',
  },
  {
    id: 'pop-lv-3',
    title: 'Louis Vuitton Signature Purse',
    brand: 'Louis Vuitton',
    category: 'Shoulder Bag',
    price: 10999,
    discountPrice: 9299,
    rating: 4.9,
    reviews: 230,
    color: 'Brown',
    image: '/images/LvPurse-removebg-preview.png',
    description: 'Refined monogram aesthetic paired with supple leather trim.',
  },
  {
    id: 'pop-prada-4',
    title: 'Prada Galleria Mini',
    brand: 'Prada',
    category: 'Top Handle',
    price: 7499,
    discountPrice: 6199,
    rating: 4.7,
    reviews: 164,
    color: 'Black',
    image: '/images/prada2-removebg-preview.png',
    description: 'Architectural leather handbag with signature enamel triangle emblem.',
  },
];

const PopularProducts = () => {
  useEffect(() => {
    AOS.init({ duration: 750, once: true });
  }, []);

  return (
    <section className="py-5">
      <Container>
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end text-center text-md-start mb-4 gap-2">
          <div>
            <h2 className="section-heading" data-aos="fade-up">Popular This Week</h2>
            <p className="text-muted mb-0" data-aos="fade-up" data-aos-delay="80">
              Our most coveted silhouettes loved by collectors.
            </p>
          </div>
          <Link to="/search" className="btn-luxury-outline align-self-center align-self-md-end text-decoration-none">
            View All Handbags
          </Link>
        </div>

        <Row className="g-3 g-md-4">
          {popularProducts.map((product, idx) => (
            <Col key={product.id} xs={12} sm={6} lg={3} data-aos="fade-up" data-aos-delay={idx * 70}>
              <ProductCard product={product} badgeText="Popular" containImage />
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default PopularProducts;
