import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { FaUserMd, FaRunning, FaBaby, FaChild, FaHeartbeat } from 'react-icons/fa';

const servicesData = [
  {
    icon: <FaUserMd size={50} className="text-primary mb-3" />,
    title: "Orthopedic Physiotherapy",
    description: "Specialized treatment for joint pain, sports injuries, and post-surgical rehabilitation."
  },
  {
    icon: <FaRunning size={50} className="text-primary mb-3" />,
    title: "Sports Physiotherapy",
    description: "Performance enhancement and injury prevention for athletes of all levels."
  },
  {
    icon: <FaBaby size={50} className="text-primary mb-3" />,
    title: "Pediatric Physiotherapy",
    description: "Developmental care for children with motor delays and congenital conditions."
  },
  {
    icon: <FaChild size={50} className="text-primary mb-3" />,
    title: "Geriatric Physiotherapy",
    description: "Mobility improvement and fall prevention for elderly patients."
  },
  {
    icon: <FaHeartbeat size={50} className="text-primary mb-3" />,
    title: "Neurological Rehabilitation",
    description: "Stroke recovery, Parkinson's, and spinal cord injury rehabilitation."
  },
  {
    icon: <FaUserMd size={50} className="text-primary mb-3" />,
    title: "Post-Surgical Rehab",
    description: "Accelerated recovery programs after orthopedic surgeries."
  }
];

const Services = () => {
  return (
    <section id="services" className="section-padding bg-light">
      <Container>
        <div className="text-center mb-5">
          <h2 className="display-4 fw-bold mb-3">Our Specialized Services</h2>
          <p className="lead text-muted w-75 mx-auto">
            Comprehensive physiotherapy solutions tailored to your specific needs and goals.
          </p>
        </div>
        <Row>
          {servicesData.map((service, index) => (
            <Col lg={4} md={6} key={index} className="mb-4">
              <Card className="card-custom h-100 text-center p-4">
                {service.icon}
                <Card.Body>
                  <Card.Title className="h4 fw-bold mb-3">{service.title}</Card.Title>
                  <Card.Text>{service.description}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Services;