import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import './Home.css';

const TwoImagesSection = () => {
  const navigate = useNavigate();

  const spotlights = [
    {
      id: 11,
      image: '/images/Box1.webp',
      eyebrow: 'Signature Crossbody',
      title: 'Soleil Crossbody Bag',
      price: 2999,
      originalPrice: 3499,
      brand: 'LuxuryLife',
      category: 'Crossbody',
      color: 'Tan',
      rating: 4.8,
      reviews: 198,
      description: 'Effortless daytime crossbody bag with adjustable strap and buttery vegan leather finish.',
    },
    {
      id: 12,
      image: '/images/Box2.jpg',
      eyebrow: 'Everyday Icon',
      title: 'Martina Tote Bag',
      price: 3499,
      originalPrice: 3999,
      brand: 'LuxuryLife',
      category: 'Tote',
      color: 'Brown',
      rating: 4.7,
      reviews: 245,
      description: 'Everyday carryall tote featuring structured gussets and a dedicated interior sleeve.',
    },
  ];

  const handleViewProduct = (product) => {
    navigate(`/product/${product.id}`, {
      state: {
        product: {
          ...product,
          discountPrice: product.price,
          price: product.originalPrice,
        },
      },
    });
  };

  return (
    <section className="py-3">
      <Container fluid className="px-0">
        <Row className="g-0">
          {spotlights.map((item) => (
            <Col key={item.id} xs={12} md={6}>
              <div
                className="split-banner-card"
                onClick={() => handleViewProduct(item)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') handleViewProduct(item); }}
              >
                <img src={item.image} alt={item.title} loading="lazy" />
                <div className="split-banner-overlay">
                  <span
                    className="text-uppercase mb-1"
                    style={{ fontSize: '0.75rem', letterSpacing: '2px', color: '#e8d5a8', fontWeight: 600 }}
                  >
                    {item.eyebrow}
                  </span>
                  <h3 className="fw-bold mb-2" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.2rem)' }}>
                    {item.title}
                  </h3>
                  <span
                    className="d-inline-flex align-items-center gap-2 fw-semibold"
                    style={{ fontSize: '0.92rem', borderBottom: '1px solid #fff', paddingBottom: 3 }}
                  >
                    Shop Now <FaArrowRight size={12} />
                  </span>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default TwoImagesSection;
