import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import { FaCalendarAlt, FaClock, FaUser } from 'react-icons/fa';

const Appointment = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: new Date(),
    time: '10:00 AM',
    service: '',
    message: ''
  });
  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleDateChange = (date) => {
    setFormData({ ...formData, date });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
    
    console.log('Appointment Data:', formData);
    // Here you can integrate with EmailJS or backend API
  };

  const timeSlots = [
    '10:00 AM', '11:00 AM', '12:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM'
  ];

  return (
    <section id="appointment" className="section-padding bg-gradient" style={{ background: 'linear-gradient(135deg, #f8f9ff 0%, #e8f4f8 100%)' }}>
      <Container>
        <div className="text-center mb-5">
          <h2 className="display-4 fw-bold mb-3">Book Your Appointment</h2>
          <p className="lead text-muted">Secure online booking. Available 7 days a week.</p>
        </div>
        
        <Row className="justify-content-center">
          <Col lg={8}>
            <Card className="card-custom shadow-lg border-0">
              <Card.Body p-5>
                {showSuccess && (
                  <Alert variant="success" className="mb-4">
                    <i className="fas fa-check-circle me-2"></i>
                    Appointment request sent successfully! We'll contact you within 24 hours.
                  </Alert>
                )}
                
                <Form onSubmit={handleSubmit}>
                  <Row>
                    <Col md={6} className="mb-3">
                      <Form.Group>
                        <Form.Label><FaUser className="me-2 text-primary" />Full Name</Form.Label>
                        <Form.Control 
                          type="text" 
                          name="name" 
                          value={formData.name}
                          onChange={handleChange}
                          required 
                          placeholder="Enter your full name"
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6} className="mb-3">
                      <Form.Group>
                        <Form.Label><i className="fas fa-phone me-2 text-primary" />Phone</Form.Label>
                        <Form.Control 
                          type="tel" 
                          name="phone" 
                          value={formData.phone}
                          onChange={handleChange}
                          required 
                          placeholder="Your phone number"
                        />
                      </Form.Group>
                    </Col>
                  </Row>

                  <Row>
                    <Col md={6} className="mb-3">
                      <Form.Group>
                        <Form.Label><i className="fas fa-envelope me-2 text-primary" />Email</Form.Label>
                        <Form.Control 
                          type="email" 
                          name="email" 
                          value={formData.email}
                          onChange={handleChange}
                          required 
                          placeholder="your@email.com"
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6} className="mb-3">
                      <Form.Group>
                        <Form.Label><FaCalendarAlt className="me-2 text-primary" />Preferred Date</Form.Label>
                        <DatePicker
                          selected={formData.date}
                          onChange={handleDateChange}
                          className="form-control"
                          minDate={new Date()}
                          dateFormat="MMMM d, yyyy"
                          placeholderText="Select date"
                        />
                      </Form.Group>
                    </Col>
                  </Row>

                  <Row>
                    <Col md={6} className="mb-3">
                      <Form.Group>
                        <Form.Label><FaClock className="me-2 text-primary" />Time Slot</Form.Label>
                        <Form.Select name="time" value={formData.time} onChange={handleChange} required>
                          <option value="">Select time</option>
                          {timeSlots.map((slot, index) => (
                            <option key={index} value={slot}>{slot}</option>
                          ))}
                        </Form.Select>
                      </Form.Group>
                    </Col>
                    <Col md={6} className="mb-3">
                      <Form.Group>
                        <Form.Label><i className="fas fa-stethoscope me-2 text-primary" />Service</Form.Label>
                        <Form.Select name="service" value={formData.service} onChange={handleChange} required>
                          <option value="">Choose service</option>
                          <option>Orthopedic Physiotherapy</option>
                          <option>Sports Physiotherapy</option>
                          <option>Pediatric Physiotherapy</option>
                          <option>Neurological Rehabilitation</option>
                          <option>Post-Surgical Rehab</option>
                        </Form.Select>
                      </Form.Group>
                    </Col>
                  </Row>

                  <Form.Group className="mb-4">
                    <Form.Label>Additional Information</Form.Label>
                    <Form.Control 
                      as="textarea" 
                      name="message" 
                      value={formData.message}
                      onChange={handleChange}
                      rows={3}
                      placeholder="Describe your condition or concerns..."
                    />
                  </Form.Group>

                  <Button type="submit" className="btn-primary-custom w-100 py-3 fs-5">
                    <i className="fas fa-calendar-check me-2"></i>
                    Book Appointment Now
                  </Button>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Appointment;