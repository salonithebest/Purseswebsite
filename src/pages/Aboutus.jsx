import React, { useEffect } from 'react';
import { Container, Row, Col, Image, Card } from 'react-bootstrap';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useNavigate } from 'react-router-dom';
import './AboutUs.css';

const AboutUs = () => {
  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <div className="about-us-page">
      <section className="about-hero">
        <Container>
          <h1 className="display-4 fw-bold mb-3" data-aos="fade-up">
            Crafting Timeless Elegance
          </h1>
          <p className="lead mb-4" data-aos="fade-up" data-aos-delay="120">
            Since 1998 &nbsp;|&nbsp; Where Heritage Meets Modern Design
          </p>
          <button
            type="button"
            className="btn-gold"
            data-aos="fade-up"
            data-aos-delay="220"
            onClick={() => navigate('/holiday-collection')}
          >
            Discover Our Collections
          </button>
        </Container>
      </section>

      <section className="py-5">
        <Container>
          <Row className="align-items-center g-4 g-lg-5">
            <Col lg={6} data-aos="fade-right">
              <Image
                src="/images/bestsell1.jpeg"
                alt="LuxuryLife atelier craftsmanship"
                fluid
                rounded
                className="shadow"
                style={{ width: '100%', maxHeight: 460, objectFit: 'cover' }}
              />
            </Col>
            <Col lg={6} data-aos="fade-left">
              <h2 className="section-title">Our Story</h2>
              <p className="lead text-muted">
                Born from a passion for enduring craftsmanship, LuxuryLife began as an intimate atelier dedicated to silhouettes that transcend fleeting trends.
              </p>
              <p className="text-muted">
                Each creation is a harmonious blend of heritage stitching techniques, ethically sourced materials, and contemporary poise—designed to accompany you through decades of milestones.
              </p>
              <button
                type="button"
                className="btn-luxury mt-3"
                onClick={() => navigate('/best-sellers')}
              >
                Explore Best Sellers
              </button>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="py-5" style={{ backgroundColor: '#f5f2ea' }}>
        <Container>
          <div className="text-center mb-5">
            <h2 className="section-heading" data-aos="fade-up">Uncompromising Craftsmanship</h2>
          </div>
          <Row className="g-4">
            {[
              {
                title: 'Artisanal Excellence',
                text: 'Hand-finished by master artisans with decades of leatherworking heritage.',
              },
              {
                title: 'Premium Materials',
                text: 'Thoughtfully selected from responsible tanneries and certified suppliers.',
              },
              {
                title: 'Timeless Design',
                text: 'Balanced proportions and refined hardware inspired by classical elegance.',
              },
            ].map((item, idx) => (
              <Col md={4} key={item.title} data-aos="zoom-in" data-aos-delay={idx * 90}>
                <Card className="craftsmanship-card text-center p-4">
                  <Card.Body>
                    <div className="craft-icon mb-3">✦</div>
                    <Card.Title className="fw-bold mb-2">{item.title}</Card.Title>
                    <Card.Text className="text-muted small">{item.text}</Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <section className="py-5">
        <Container>
          <Row className="align-items-center g-4 g-lg-5">
            <Col lg={{ span: 6, order: 2 }} data-aos="fade-left">
              <Image
                src="/images/bestsell2.jpeg"
                alt="Sustainable luxury materials"
                fluid
                rounded
                className="shadow"
                style={{ width: '100%', maxHeight: 460, objectFit: 'cover' }}
              />
            </Col>
            <Col lg={{ span: 6, order: 1 }} data-aos="fade-right">
              <h2 className="section-title">Sustainable Luxury</h2>
              <p className="lead text-muted">
                LuxuryLife is committed to ethical practices and environmental stewardship without compromising beauty.
              </p>
              <ul className="text-muted ps-3" style={{ lineHeight: 2 }}>
                <li>100% traceable material sourcing</li>
                <li>Low-impact, small-batch production</li>
                <li>Recyclable, plastic-free gift packaging</li>
                <li>Fair partnerships supporting artisan communities</li>
              </ul>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="about-cta py-5 text-center">
        <Container>
          <h2 className="fw-bold mb-3">Experience True Luxury</h2>
          <p className="mb-4" style={{ opacity: 0.9 }}>
            Explore our complete collection of handbags crafted for every occasion.
          </p>
          <div className="d-flex flex-wrap justify-content-center gap-3">
            <button
              type="button"
              className="btn-gold"
              onClick={() => navigate('/search')}
            >
              Shop Online
            </button>
            <button
              type="button"
              className="btn btn-outline-light rounded-pill px-4 py-2 fw-semibold"
              onClick={() => navigate('/new-arrivals')}
            >
              View New Arrivals
            </button>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default AboutUs;
