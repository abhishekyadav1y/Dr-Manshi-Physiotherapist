import React, { useState, useEffect } from 'react';
import { Navbar, Nav, Container, Offcanvas } from 'react-bootstrap';
import { Link } from 'react-scroll';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showOffcanvas, setShowOffcanvas] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <Navbar 
        expand="lg" 
        className={`navbar-custom fixed-top ${isScrolled ? 'scrolled' : ''}`}
        style={{ transition: 'all 0.3s ease' }}
      >
        <Container>
          <Navbar.Brand href="#home" className="fw-bold fs-3 text-primary">
            <i className="fas fa-heartbeat me-2"></i>Dr. Manshi
          </Navbar.Brand>
          <Navbar.Toggle 
            aria-controls="offcanvasNavbar" 
            onClick={() => setShowOffcanvas(true)}
          />
          <Navbar.Collapse id="offcanvasNavbar">
            <Nav className="ms-auto">
              <Nav.Link as={Link} to="hero" smooth={true} duration={500}>Home</Nav.Link>
              <Nav.Link as={Link} to="services" smooth={true} duration={500}>Services</Nav.Link>
              <Nav.Link as={Link} to="about" smooth={true} duration={500}>About</Nav.Link>
              <Nav.Link as={Link} to="appointment" smooth={true} duration={500}>Book Appointment</Nav.Link>
              <Nav.Link as={Link} to="reviews" smooth={true} duration={500}>Reviews</Nav.Link>
              <Nav.Link as={Link} to="contact" smooth={true} duration={500}>Contact</Nav.Link>
            </Nav>
            <Nav>
              <a href="#appointment" className="btn btn-primary-custom ms-2">Book Now</a>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Mobile Offcanvas */}
      <Offcanvas show={showOffcanvas} onHide={() => setShowOffcanvas(false)} placement="end">
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>Dr. Manshi Physiotherapy</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <Nav className="flex-column">
            <Nav.Link as={Link} to="hero" smooth={true} duration={500} onClick={() => setShowOffcanvas(false)}>Home</Nav.Link>
            <Nav.Link as={Link} to="services" smooth={true} duration={500} onClick={() => setShowOffcanvas(false)}>Services</Nav.Link>
            <Nav.Link as={Link} to="about" smooth={true} duration={500} onClick={() => setShowOffcanvas(false)}>About</Nav.Link>
            <Nav.Link as={Link} to="appointment" smooth={true} duration={500} onClick={() => setShowOffcanvas(false)}>Book Appointment</Nav.Link>
            <Nav.Link as={Link} to="reviews" smooth={true} duration={500} onClick={() => setShowOffcanvas(false)}>Reviews</Nav.Link>
            <Nav.Link as={Link} to="contact" smooth={true} duration={500} onClick={() => setShowOffcanvas(false)}>Contact</Nav.Link>
          </Nav>
        </Offcanvas.Body>
      </Offcanvas>

      <style jsx>{`
        .navbar-custom {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          box-shadow: 0 2px 20px rgba(0,0,0,0.1);
        }
        .navbar-custom.scrolled {
          background: rgba(255, 255, 255, 0.98);
          box-shadow: 0 5px 30px rgba(0,0,0,0.15);
        }
        .navbar-custom .navbar-nav .nav-link {
          font-weight: 500;
          margin: 0 10px;
          color: #333 !important;
          transition: color 0.3s ease;
        }
        .navbar-custom .navbar-nav .nav-link:hover {
          color: #667eea !important;
        }
      `}</style>
    </>
  );
};

export default Header;