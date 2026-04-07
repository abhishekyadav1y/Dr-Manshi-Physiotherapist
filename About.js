import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const About = () => {
  return (
    <section id="about" className="section-padding bg-white">
      <Container>
        <Row className="align-items-center">
          <Col lg={6} className="mb-4 mb-lg-0">
            <img 
              src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Dr. Manshi" 
              className="img-fluid rounded-4 shadow-lg w-100"
              style={{ height: '500px', objectFit: 'cover' }}
            />
          </Col>
          <Col lg={6}>
            <div className="ps-lg-5">
              <h2 className="display-4 fw-bold mb-4">Meet Dr. Manshi</h2>
              <p className="lead mb-4">
                With over 10 years of clinical experience, Dr. Manshi is a leading physiotherapy expert 
                specializing in orthopedic and sports rehabilitation.
              </p>
              <div className="row mb-4">
                <div className="col-6">
                  <div className="d-flex align-items-center">
                    <div className="bg-primary rounded-circle d-flex align-items-center justify-content-center me-3" 
                         style={{ width: '60px', height: '60px' }}>
                      <i className="fas fa-award text-white fs-5"></i>
                    </div>
                    <div>
                      <h5 className="fw-bold">10+ Years</h5>
                      <p className="mb-0">Experience</p>
                    </div>
                  </div>
                </div>
                <div className="col-6">
                  <div className="d-flex align-items-center">
                    <div className="bg-primary rounded-circle d-flex align-items-center justify-content-center me-3" 
                         style={{ width: '60px', height: '60px' }}>
                      <i className="fas fa-users text-white fs-5"></i>
                    </div>
                    <div>
                      <h5 className="fw-bold">5000+</h5>
                      <p className="mb-0">Happy Patients</p>
                    </div>
                  </div>
                </div>
              </div>
              <ul className="list-unstyled">
                <li className="mb-3"><i className="fas fa-check-circle text-success me-3"></i>Bachelor of Physiotherapy (BPT)</li>
                <li className="mb-3"><i className="fas fa-check-circle text-success me-3"></i>Certified Manual Therapist</li>
                <li className="mb-3"><i className="fas fa-check-circle text-success me-3"></i>Sports Physiotherapy Specialist</li>
                <li className="mb-3"><i className="fas fa-check-circle text-success me-3"></i>Member of Indian Association of Physiotherapists</li>
              </ul>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default About;