import React from "react";
import '/src/pages/Home.css';

import { Container, Row, Col, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const TwoImagesSection = () => {
  const navigate = useNavigate();

  const products = [
    {
      id: 1,
      image: "/public/images/Box1.webp",
      title: "SOLEIL CROSSBODY BAG",
      price: "Rs. 3499",
    },
    {
      id: 2,
      image: "/public/images/Box2.jpg",
      title: "MARTINA TOTE BAG",
      price: "Rs. 2999",
    },
  ];

  const handleViewProduct = (product) => {
    navigate(`/product/${product.id}`, { state: { product } });
  };

  return (
    <Container fluid className="p-0">
      <Row className="gx-0">
        {products.map((product, index) => (
          <Col key={product.id} xs={12} md={6} className="position-relative">
            <img
              src={product.image}
              alt={product.title}
              className="w-100"
              style={{ objectFit: 'cover', height: '90vh' }}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src =
                  "https://placehold.co/800x900/png?text=Image+Not+Available";
              }}
            />
            <div
              className="position-absolute text-center text-white"
              style={{
                bottom: "20px",
                left: "48%",
                transform: "translateX(-50%)",
                width: "100%",
                textShadow: "0 0 6px rgba(0,0,0,0.7)",
              }}
            >
              <h6 className="mb-1" style={{ fontWeight: "600", fontSize: "0.9rem" }}>
                {product.title}
              </h6>
              <Button
                variant="link"
                onClick={() => handleViewProduct(product)}
                className="text-white p-0"
                style={{ fontSize: "0.85rem", textDecoration: "underline" }}
              >
                View product
              </Button>
            </div>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default TwoImagesSection;