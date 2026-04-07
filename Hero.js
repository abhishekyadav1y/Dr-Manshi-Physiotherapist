import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-scroll';

const Hero = () => {
  return (
    <section id="hero" className="hero-section text-white">
      <Container>
        <Row className="align-items-center min-vh-100">
          <Col lg={6}>
            <div className="fade-in-up">
              <h1 className="display-3 fw-bold mb-4">
                Expert Physiotherapy Care
                <br />
                <span className="text-warning">Dr. Manshi</span>
              </h1>
              <p className="lead mb-4">
                Regain your mobility and live pain-free with personalized physiotherapy treatments. 
                10+ years of experience helping thousands recover.
              </p>
              <div className="d-flex flex-column flex-md-row gap-3">
                <Link to="appointment" smooth={true} duration={1000}>
                  <Button size="lg" className="btn-primary-custom px-5">
                    <i className="fas fa-calendar-check me-2"></i>Book Appointment
                  </Button>
                </Link>
                <Link to="services" smooth={true} duration={1000}>
                  <Button variant="outline-light" size="lg" className="px-5 border-2">
                    View Services
                  </Button>
                </Link>
              </div>
            </div>
          </Col>
          <Col lg={6} className="text-center">
            <div className="hero-image fade-in-up" style={{ animationDelay: '0.3s' }}>
              <img 
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Physiotherapy" 
                className="img-fluid rounded-4 shadow-lg"
                style={{ maxHeight: '500px', objectFit: 'cover', borderRadius: '20px' }}
              />
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Hero;