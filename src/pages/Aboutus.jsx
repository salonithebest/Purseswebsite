import React from 'react';
import { 
  Container, 
  Row, 
  Col, 
  Image, 
  Button, 
  Card 
} from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import './AboutUs.css';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useNavigate } from 'react-router-dom';

const AboutUs = () => {
  React.useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true
    });
  }, []);
  const navigate = useNavigate();
  const redirectToHome = () => navigate('/holiday-collection');

  return (
    <div className="about-us-page">
      {/* Hero Section */}
      <div 
        className="hero-section text-center"
        style={{ 
          backgroundImage: `url('/public/images/aboutus.webp')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          color: 'white',
          padding: '8rem 2rem'
        }}
      >
        <Container>
          <h1 className="display-4 fw-bold" data-aos="fade-up">Crafting Timeless Elegance</h1>
          <p className="lead" data-aos="fade-up" data-aos-delay="200">Since 1998 | Where Heritage Meets Innovation</p>
          <Button 
            variant="outline-light" 
            size="lg" 
            className="mt-4" 
            data-aos="fade-up" 
            data-aos-delay="400"
            onClick={redirectToHome}
          >
            Discover Our Collections
          </Button>
        </Container>
      </div>

      {/* Our Story Section */}
      <section className="our-story py-5">
        <Container>
          <Row className="align-items-center">
            <Col lg={6} data-aos="fade-right">
              <Image 
                src="/public/images/bestsell1.jpeg"
                fluid
                rounded
                className="story-image"
              />
            </Col>
            <Col lg={6} data-aos="fade-left">
              <h2 className="section-title mb-4">Our Story</h2>
              <p className="lead">Born from a passion for timeless craftsmanship, LuxuryLife began as a small atelier in Paris, dedicated to creating pieces that transcend fleeting trends.</p>
              <p>Each LuxuryLife creation is a harmonious blend of heritage techniques and contemporary design, meticulously crafted to become heirlooms for generations to come.</p>
              <div className="mt-4">
                <Button variant="dark">Explore Our Heritage</Button>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Craftsmanship Section */}
      <section className="craftsmanship py-5 bg-light">
        <Container>
          <h2 className="section-title text-center mb-5" data-aos="fade-up">Uncompromising Craftsmanship</h2>
          <Row className="g-4">
            <Col md={4} data-aos="zoom-in" data-aos-delay="100">
              <Card className="craftsmanship-card text-center p-4 h-100">
                <Card.Body>
                  <div className="craft-icon mb-3">✦</div>
                  <Card.Title>Artisanal Excellence</Card.Title>
                  <Card.Text>Each piece is handcrafted by master artisans with over 20 years of experience</Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4} data-aos="zoom-in" data-aos-delay="200">
              <Card className="craftsmanship-card text-center p-4 h-100">
                <Card.Body>
                  <div className="craft-icon mb-3">✦</div>
                  <Card.Title>Premium Materials</Card.Title>
                  <Card.Text>Sourced from the world's most exclusive suppliers and sustainable farms</Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4} data-aos="zoom-in" data-aos-delay="300">
              <Card className="craftsmanship-card text-center p-4 h-100">
                <Card.Body>
                  <div className="craft-icon mb-3">✦</div>
                  <Card.Title>Timeless Design</Card.Title>
                  <Card.Text>Contemporary aesthetics inspired by classical European elegance</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      

      {/* Sustainability Section */}
      <section className="sustainability py-5 bg-light">
        <Container>
          <Row className="align-items-center">
            <Col lg={6} order={{ lg: 2 }} data-aos="fade-right">
              <h2 className="section-title mb-4">Sustainable Luxury</h2>
              <p className="lead">LuxuryLife is committed to ethical practices and environmental stewardship without compromising on quality.</p>
              <ul className="mt-4">
                <li>100% traceable supply chain</li>
                <li>Carbon-neutral manufacturing</li>
                <li>Biodegradable packaging</li>
                <li>Supporting artisan communities worldwide</li>
              </ul>
            </Col>
            <Col lg={6} order={{ lg: 1 }} data-aos="fade-left">
              <Image 
                src="/public/images/bestsell2.jpeg"
                fluid
                rounded
                className="sustainability-image"
              />
            </Col>
          </Row>
        </Container>
      </section>

      {/* Call to Action */}
      <section className="cta py-5 text-center">
        <Container>
          <h2 className="mb-4" data-aos="fade-up">Experience True Luxury</h2>
          <p className="lead mb-5" data-aos="fade-up" data-aos-delay="200">Visit our flagship boutique or explore our online collection</p>
          <div data-aos="fade-up" data-aos-delay="400">
            <Button variant="outline-dark" size="lg" className="me-3">Find a Boutique</Button>
            <Button variant="dark" size="lg" onClick={redirectToHome}>Shop Online</Button>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default AboutUs;