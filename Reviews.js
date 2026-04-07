import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { FaStar } from 'react-icons/fa';

const reviewsData = [
  {
    name: "Priya Sharma",
    rating: 5,
    text: "Dr. Manshi completely transformed my life! After a sports injury, I couldn't walk properly. Within 3 months, I'm back to running marathons. Highly recommended!",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face"
  },
  {
    name: "Rajesh Kumar",
    rating: 5,
    text: "Best physiotherapist in the city! My mother's knee pain is gone after 8 sessions. Very professional and caring approach.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
  },
  {
    name: "Anita Patel",
    rating: 5,
    text: "Post-surgery recovery was smooth because of Dr. Manshi's expert guidance. She explains everything clearly and creates personalized plans.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
  },
  {
    name: "Vikram Singh",
    rating: 5,
    text: "My back pain was chronic for 5 years. Dr. Manshi's treatment gave me 90% relief in just 2 months. Amazing results!",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
  }
];

const Reviews = () => {
  return (
    <section id="reviews" className="section-padding bg-light">
      <Container>
        <div className="text-center mb-5">
          <h2 className="display-4 fw-bold mb-3">What Our Patients Say</h2>
          <p className="lead text-muted">4.9/5 from 1200+ verified reviews</p>
        </div>
        
        <Row>
          {reviewsData.map((review, index) => (
            <Col lg={6} xl={3} className="mb-4" key={index}>
              <Card className="card-custom h-100 border-0 shadow-sm">
                <Card.Body className="p-4">
                  <div className="d-flex align-items-center mb-3">
                    <img 
                      src={review.avatar} 
                      alt={review.name}
                      className="rounded-circle me-3"
                      style={{ width: '60px', height: '60px', objectFit: 'cover' }}
                    />
                    <div>
                      <h5 className="fw-bold mb-1">{review.name}</h5>
                      <div className="d-flex">
                        {[...Array(review.rating)].map((_, i) => (
                          <FaStar key={i} className="star-rating me-1" />
                        ))}
                        <span className="ms-2 text-muted small">({review.rating}/5)</span>
                      </div>
                    </div>
                  </div>
                  <Card.Text className="text-muted lh-lg">{review.text}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Reviews;