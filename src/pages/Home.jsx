import React from 'react';
import '/src/pages/Home.css';
import { Container, Row, Col, Button } from 'react-bootstrap';

const HomePage = () => {
  return (
    <section className="home-section position-relative">
      <div className="content-overlay">
        <Container>
          <Row className="justify-content-center">
            <Col xs={12} md={10} lg={8}>
              <h1 className="display-3 fw-bold mb-5">
                New Summer Collection...
              </h1>
              <p className="lead mb-4">
                THE LARGEST RANGE OF LUXURY HANDBAGS
              </p>
              <Button className="beautiful-button">
                Shop now →
              </Button>
            </Col>
          </Row>
        </Container>
      </div>
    </section>
  );
};

export default HomePage;
