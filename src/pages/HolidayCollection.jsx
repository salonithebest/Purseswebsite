import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import './HolidayCollection.css';

const ProductCard = ({ product, index }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/product/${index}`, { state: { product } });
  };

  return (
    <Card className="product-card" onClick={handleClick} style={{ cursor: 'pointer' }}>
      <div className="image-wrapper">
        <Card.Img variant="top" src={product.image} />
      </div>
      <Card.Body>
        <Card.Title className="product-title">{product.title}</Card.Title>
        <Card.Text className="product-price">{product.price}</Card.Text>
      </Card.Body>
    </Card>
  );
};

const HolidayCollection = () => {
  const products = [
    { image: '/images/holi1.jpg', title: 'MARTINA TOTE BAG', price: '₹5,499' },
    { image: '/images/holi2.webp', title: 'DESTINY TOTE BAG', price: '₹4,499' },
    { image: '/images/holi3.jpg', title: 'SOLEIL CROSSBODY BAG', price: '₹2,999' },
    { image: '/images/holi4.webp', title: 'AMALFI SHOULDER BAG', price: '₹3,499' },
    { image: '/images/holi5.webp', title: 'MARTINA TOTE BAG', price: '₹5,499' },
    { image: '/images/holi6.jpg', title: 'DESTINY TOTE BAG', price: '₹4,499' },
    { image: '/images/holi7.webp', title: 'SOLEIL CROSSBODY BAG', price: '₹2,999' },
    { image: '/images/holi8.webp', title: 'AMALFI SHOULDER BAG', price: '₹3,499' },
    { image: '/images/holi9.webp', title: 'DESTINY TOTE BAG', price: '₹4,499' },
    { image: '/images/holi10.webp', title: 'SOLEIL CROSSBODY BAG', price: '₹2,999' },
    { image: '/images/holi11.webp', title: 'AMALFI SHOULDER BAG', price: '₹3,499' }
  ];

  return (
    <div>
      <div className="banner">
        <img src="/images/HolidayCollect.webp" alt="Holiday Collection" />
      </div>
      <Container fluid>
        <h2 className="my-4 text-center">Holiday Collection</h2>
        <Row className="justify-content-center">
          {products.map((product, index) => (
            <Col key={index} xs={12} sm={6} md={4} lg={3}>
              <ProductCard product={product} index={index} />
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default HolidayCollection;
