import React, { useEffect } from 'react';
import '/src/pages/Home.css';

import AOS from 'aos';
import 'aos/dist/aos.css';
import { Container, Row, Col, Card } from 'react-bootstrap';
const PopularProducts = () => { 
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  const products = [
    { id: 1, price: "₹7,999", image: "/public/images/_dior-removebg-preview.png" },
    { id: 2, price: "₹5,499", image: "/public/images/dior2-removebg-preview.png" },
    { id: 3, price: "₹9,299", image: "/public/images/LvPurse-removebg-preview.png" },
    { id: 4, price: "₹6,199", image: "/public/images/prada2-removebg-preview.png" }
  ];

  return (
    <Container className="w-100">
      <div className="text-center mb-5">
        <h1 className="fw-bold mb-3 clr" data-aos="fade-up">Popular This Week</h1>
        <p className="text-muted" data-aos="fade-up" data-aos-delay="100">Discover our most loved handbags</p>
      </div>
      <Row>
        {products.map((product) => (
          <Col key={product.id} sm={6} lg={3} className="mb-4">
            <Card className="border-0 h-100 product-card">
              <div 
                className="card-img-top position-relative overflow-hidden d-flex justify-content-center align-items-center"
                style={{ height: '400px', background: 'transparent' }}
              >
                <img 
                  src={product.image}
                  alt=""
                  className="img-fluid"
                  style={{ maxHeight: '500px', objectFit: 'contain' }}
                  data-aos="zoom-in"
                  data-aos-delay={product.id * 150}
                />
              </div>
              <Card.Body className="text-center">
                <Card.Text className="fw-bold text-primary" style={{ fontSize: '1.2rem' }}>
                  {product.price}
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  )
}
export default PopularProducts;