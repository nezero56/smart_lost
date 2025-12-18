import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';
import { useAuth } from '../utils/AuthContext';

const Home = () => {
  const { currentUser } = useAuth();

  return (
    <Container>
      <Row className="mb-5">
        <Col>
          <div className="text-center">
            <h1 className="display-4 mb-4">Smart Lost & Found System</h1>
            <p className="lead">
              Reuniting people with their lost belongings using smart matching technology
            </p>
          </div>
        </Col>
      </Row>

      <Row className="mb-5">
        <Col md={4}>
          <Card className="h-100 text-center">
            <Card.Body>
              <Card.Title>📱 Report Lost Item</Card.Title>
              <Card.Text>
                Lost something? Report it with detailed description and we'll help you find it.
              </Card.Text>
              {currentUser ? (
                <LinkContainer to="/report-lost">
                  <Button variant="primary">Report Lost</Button>
                </LinkContainer>
              ) : (
                <LinkContainer to="/login">
                  <Button variant="primary">Login to Report</Button>
                </LinkContainer>
              )}
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={4}>
          <Card className="h-100 text-center">
            <Card.Body>
              <Card.Title>🔍 Report Found Item</Card.Title>
              <Card.Text>
                Found something? Report it and help someone get their belongings back.
              </Card.Text>
              {currentUser ? (
                <LinkContainer to="/report-found">
                  <Button variant="success">Report Found</Button>
                </LinkContainer>
              ) : (
                <LinkContainer to="/login">
                  <Button variant="success">Login to Report</Button>
                </LinkContainer>
              )}
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={4}>
          <Card className="h-100 text-center">
            <Card.Body>
              <Card.Title>🤝 Smart Matching</Card.Title>
              <Card.Text>
                Our AI-powered system automatically matches lost and found items.
              </Card.Text>
              <LinkContainer to="/lost-items">
                <Button variant="info">Browse Items</Button>
              </LinkContainer>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row>
        <Col>
          <Card>
            <Card.Body>
              <Card.Title>How It Works</Card.Title>
              <Row>
                <Col md={3} className="text-center">
                  <h5>1. Report</h5>
                  <p>Report your lost or found item with details</p>
                </Col>
                <Col md={3} className="text-center">
                  <h5>2. Match</h5>
                  <p>Our system finds potential matches automatically</p>
                </Col>
                <Col md={3} className="text-center">
                  <h5>3. Connect</h5>
                  <p>Get notified when matches are found</p>
                </Col>
                <Col md={3} className="text-center">
                  <h5>4. Reunite</h5>
                  <p>Connect with the other person to retrieve your item</p>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Home;