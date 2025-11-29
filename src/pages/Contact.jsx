import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Card, Alert } from 'react-bootstrap';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [showAlert, setShowAlert] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 5000);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <Container className="py-5">
      <Row>
        <Col>
          <h1 className="text-center mb-4">Contact Us</h1>
          <p className="lead text-center mb-5">
            We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </Col>
      </Row>

      <Row>
        <Col md={8}>
          <Card>
            <Card.Body>
              {showAlert && (
                <Alert variant="success">
                  <i className="bi bi-check-circle-fill me-2"></i>
                  Thank you for your message! We'll get back to you soon.
                </Alert>
              )}
              
              <Form onSubmit={handleSubmit}>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Your Name</Form.Label>
                      <Form.Control
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Enter your name"
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Email Address</Form.Label>
                      <Form.Control
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="Enter your email"
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-3">
                  <Form.Label>Subject</Form.Label>
                  <Form.Control
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    placeholder="Enter subject"
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Message</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={5}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Enter your message"
                  />
                </Form.Group>

                <Button variant="success" type="submit" size="lg">
                  <i className="bi bi-send me-2"></i>
                  Send Message
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="mb-4">
            <Card.Body>
              <h5><i className="bi bi-geo-alt text-success me-2"></i>Address</h5>
              <p className="text-muted">
                123 Grocery Street<br />
                Gulgasht, Multan <br />
                Pakistan
              </p>
            </Card.Body>
          </Card>

          <Card className="mb-4">
            <Card.Body>
              <h5><i className="bi bi-telephone text-success me-2"></i>Phone</h5>
              <p className="text-muted">0300-1234569</p>
            </Card.Body>
          </Card>

          <Card className="mb-4">
            <Card.Body>
              <h5><i className="bi bi-envelope text-success me-2"></i>Email</h5>
              <p className="text-muted">info@egroceryhub.com</p>
            </Card.Body>
          </Card>

          <Card>
            <Card.Body>
              <h5><i className="bi bi-clock text-success me-2"></i>Business Hours</h5>
              <p className="text-muted mb-1">Monday - Friday: 9AM - 9PM</p>
              <p className="text-muted mb-1">Saturday: 10AM - 8PM</p>
              <p className="text-muted">Sunday: 10AM - 6PM</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Contact;