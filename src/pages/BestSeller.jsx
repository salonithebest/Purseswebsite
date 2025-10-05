import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import './HolidayCollection.css';

const ProductCard  = ({ product, index }) => {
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

const BestSeller = () => {
  const products = [
    { image: '/public/images/newarr11.webp', title: 'Marcy Tote Bag', price: '₹5,499' },
    { image: '/public/images/newarr10.webp', title: 'Selene Hobo Bag', price: '₹4,499' },
    { image: '/public/images/newarr9.webp', title: 'Selene Hobo Bag', price: '₹2,999' },
    { image: '/public/images/newarr8.webp', title: 'Moira Crossbody Bag', price: '₹3,499' },
    { image: '/public/images/newarr7.webp', title: 'Melissa Tote Bag', price: '₹5,499' },
    { image: '/public/images/newarr6.webp', title: 'Melissa Tote Bag', price: '₹4,499' },
    { image: '/public/images/newarr5.webp', title: 'Harbour Crossbody Bag', price: '₹2,999' },
    { image: '/public/images/newarr4.webp', title: 'Ace Tote Bag', price: '₹3,499' },
    { image: '/public/images/newarr3.webp', title: 'Sally Shoulder Bag', price: '₹4,499' },
    { image: '/public/images/newarr2.webp', title: 'Cece Shoulder Bag', price: '₹2,999' },
    { image: '/public/images/newarr1.webp', title: 'Dusk Crossbody Bag', price: '₹3,499' }
  ];

  return (
    <div>
      <div className="banner">
        <img src="/public/images/bestsellerbg.webp" alt="Best-Sellers"/>
      </div>
      <Container fluid>
        <h2 className="my-4 text-center">Best Sellers</h2>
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

export default BestSeller;