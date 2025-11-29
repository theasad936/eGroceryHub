import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

function About() {
  return (
    <Container className="py-5">
      {/* Title */}
      <Row className="mb-5">
        <Col>
          <h1 className="text-center mb-4">About eGroceryHub</h1>
          <p className="lead text-center">
            Your trusted partner for fresh groceries and daily essentials
          </p>
        </Col>
      </Row>

      {/* Our Story */}
      <Row className="mb-5">
        <Col md={6}>
          <h2>Our Story</h2>
          <p>
            eGroceryHub was founded with a simple mission: to make grocery 
            shopping convenient, reliable, and accessible for everyone. We 
            understand the importance of fresh, quality products in your 
            daily life.
          </p>
          <p>
            With our extensive network of local farmers and trusted suppliers, 
            we bring you the best products at competitive prices, delivered 
            right to your doorstep.
          </p>
          <strong>This Project was Developed by Muhammad Taimoor, Muhammad Naqash & Muhammad Shahbaz.</strong>
        </Col>

        <Col md={6}>
          <img 
            src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" 
            alt="About us" 
            className="img-fluid rounded"
          />
        </Col>
      </Row>

      {/* TEAM SECTION */}
      <Row className="mb-5">
        <Col>
          <h2 className="text-center mb-4">Our Team</h2>
          <p className="text-center text-muted">
            Meet the talented people behind eGroceryHub
          </p>
        </Col>
      </Row>

      <Row className="mb-5">
        <Col md={4} className="mb-4">
          <Card className="text-center border-0 shadow-sm">
            <Card.Img
              variant="top"
              src="Taimoor.jpg"
              className="rounded-circle mx-auto mt-3"
              style={{ width: "150px", height: "150px", objectFit: "cover" }}
            />
            <Card.Body>
              <h5>Muhammad Taimoor</h5>
              <p className="text-muted mb-1">Frontend Developer</p>
              <p>Expert in React UI/UX & modern web design.</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4} className="mb-4">
          <Card className="text-center border-0 shadow-sm">
            <Card.Img
              variant="top"
              src="Naqash.jpg"
              className="rounded-circle mx-auto mt-3"
              style={{ width: "150px", height: "150px", objectFit: "cover" }}
            />
            <Card.Body>
              <h5>Muhammad Naqash</h5>
              <p className="text-muted mb-1">Frontend Developer</p>
              <p>Builds responsive and dynamic user interfaces.</p>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4} className="mb-4">
          <Card className="text-center border-0 shadow-sm">
            <Card.Img
              variant="top"
              src="Shahbaz.jpg"
              className="rounded-circle mx-auto mt-3"
              style={{ width: "150px", height: "150px", objectFit: "cover" }}
            />
            <Card.Body>
              <h5>Muhammad Shahbaz</h5>
              <p className="text-muted mb-1">UI/UX Designer</p>
              <p>Designs intuitive and engaging user experiences.</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Why Choose Us */}
      <Row className="mb-5">
        <Col>
          <h2 className="text-center mb-4">Why Choose Us?</h2>
        </Col>
      </Row>

      <Row>
        <Col md={4} className="mb-4">
          <Card className="h-100 text-center">
            <Card.Body>
              <div className="display-4 text-success mb-3">
                <i className="bi bi-truck"></i>
              </div>
              <Card.Title>Fast Delivery</Card.Title>
              <Card.Text>
                Get your groceries delivered within 2 hours. We ensure 
                timely delivery while maintaining product freshness.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={4} className="mb-4">
          <Card className="h-100 text-center">
            <Card.Body>
              <div className="display-4 text-success mb-3">
                <i className="bi bi-shield-check"></i>
              </div>
              <Card.Title>Quality Guarantee</Card.Title>
              <Card.Text>
                We work directly with farmers and trusted suppliers to 
                ensure you get the highest quality products every time.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={4} className="mb-4">
          <Card className="h-100 text-center">
            <Card.Body>
              <div className="display-4 text-success mb-3">
                <i className="bi bi-arrow-clockwise"></i>
              </div>
              <Card.Title>Easy Returns</Card.Title>
              <Card.Text>
                Not satisfied with a product? We offer easy returns and 
                refunds within 24 hours of delivery.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default About;
