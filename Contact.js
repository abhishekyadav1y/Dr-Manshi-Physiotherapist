import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa';

const Contact = () => {
  return (
    <section id="contact" className="section-padding" style={{ background: '#f8f9fa' }}>
      <Container>
        <Row className="align-items-center">
          <Col lg={6} className="mb-4 mb-lg-0">
            <div className="map-container">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.726!2d72.836956!3d19.0760!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c8f!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1699999999999"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Clinic Location"
              />
            </div>
          </Col>
          
          <Col lg={6}>
            <Card className="card-custom border-0 shadow-lg h-100">
              <Card.Body className="p-5">
                <h3 className="fw-bold mb-4 text-primary">
                  <FaMapMarkerAlt className="me-2" />
                  Visit Us
                </h3>
                
                <div className="contact-info mb-4">
                  <div className="d-flex align-items-center mb-4">
                    <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center me-4" 
                         style={{ width: '60px', height: '60px' }}>
                      <FaPhone />
                    </div>
                    <div>
                      <h5 className="fw-bold">Call Us</h5>
                      <p className="mb-0">+91 98765 43210</p>
                      <p className="mb-0">+91 98765 43211</p>
                    </div>
                  </div>

                  <div className="d-flex align-items-center mb-4">
                    <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center me-4" 
                         style={{ width: '60px', height: '60px' }}>
                      <FaEnvelope />
                    </div>
                    <div>
                      <h5 className="fw-bold">Email</h5>
                      <p className="mb-0">info@drmanshi.com</p>
                      <p className="mb-0">appointment@drmanshi.com</p>
                    </div>
                  </div>

                  <div className="d-flex align-items-center mb-4">
                    <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center me-4" 
                         style={{ width: '60px', height: '60px' }}>
                      <FaClock />
                    </div>
                    <div>
                      <h5 className="fw-bold">Clinic Hours</h5>
                      <p className="mb-0">Mon-Sat: 9AM - 8PM</p>
                      <p className="mb-0">Sunday: 10AM - 4PM</p>
                    </div>
                  </div>
                </div>

                <Card className="border-0 bg-light">
                  <Card.Body className="p-4">
                    <h5 className="fw-bold mb-3">Address</h5>
                    <p className="mb-0">
                      <i className="fas fa-map-marker-alt text-primary me-2"></i>
                      123 Health Street, Bandra West<br />
                      Mumbai, Maharashtra 400050
                    </p>
                  </Card.Body>
                </Card>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Contact;