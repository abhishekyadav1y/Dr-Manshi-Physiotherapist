import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaFacebook, FaInstagram, FaWhatsapp, FaYoutube, FaPhone, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-dark text-white py-5" style={{ background: 'linear-gradient(135deg, #2c3e50 0%, #34495e 100%)' }}>
      <Container>
        <Row>
          <Col lg={4} md={6} className="mb-4">
            <h4 className="fw-bold mb-3">
              <i className="fas fa-heartbeat me-2 text-danger"></i>Dr. Manshi
            </h4>
            <p className="text-light">
              Your trusted partner in physiotherapy care. Regain mobility, live pain-free.
            </p>
            <div className="d-flex gap-3">
              <a href="https://facebook.com" className="text-light fs-4" target="_blank" rel="noopener noreferrer">
                <FaFacebook />
              </a>
              <a href="https://instagram.com" className="text-light fs-4" target="_blank" rel="noopener noreferrer">
                <FaInstagram />
              </a>
              <a href="https://wa.me/919876543210" className="text-light fs-4" target="_blank" rel="noopener noreferrer">
                <FaWhatsapp />
              </a>
              <a href="https://youtube.com" className="text-light fs-4" target="_blank" rel="noopener noreferrer">
                <FaYoutube />
              </a>
            </div>
          </Col>
          
          <Col lg={2} md={6} className="mb-4">
            <h5 className="fw-bold mb-3">Quick Links</h5>
            <ul className="list-unstyled">
              <li className="mb-2"><a href="#services" className="text-light text-decoration-none">Services</a></li>
              <li className="mb-2"><a href="#about" className="text-light text-decoration-none">About</a></li>
              <li className="mb-2"><a href="#appointment" className="text-light text-decoration-none">Book Now</a></li>
              <li className="mb-2"><a href="#reviews" className="text-light text-decoration-none">Reviews</a></li>
            </ul>
          </Col>
          
          <Col lg={3} md={6} className="mb-4">
            <h5 className="fw-bold mb-3">Services</h5>
            <ul className="list-unstyled">
              <li className="mb-2"><a href="#" className="text-light text-decoration-none">Orthopedic</a></li>
              <li className="mb-2"><a href="#" className="text-light text-decoration-none">Sports</a></li>
              <li className="mb-2"><a href="#" className="text-light text-decoration-none">Pediatric</a></li>
              <li className="mb-2"><a href="#" className="text-light text-decoration-none">Neurological</a></li>
            </ul>
          </Col>
          
          <Col lg={3} md={6}>
            <h5 className="fw-bold mb-3">Contact Info</h5>
            <div className="mb-3">
              <div className="d-flex align-items-center mb-2">
                <FaPhone className="me-2" />
                <span>+91 98765 43210</span>
              </div>
              <div className="d-flex align-items-center">
                <FaEnvelope className="me-2" />
                <span>info@drmanshi.com</span>
              </div>
            </div>
            <p className="text-muted small mb-0">
              © 2024 Dr. Manshi Physiotherapy. All rights reserved.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;