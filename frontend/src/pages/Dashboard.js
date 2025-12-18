import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';
import itemService from '../services/itemService';

const Dashboard = () => {
  const [stats, setStats] = useState({
    myLostItems: 0,
    myFoundItems: 0,
    totalMatches: 0
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const [lostResponse, foundResponse] = await Promise.all([
        itemService.getMyLostItems(),
        itemService.getMyFoundItems()
      ]);
      
      setStats({
        myLostItems: lostResponse.data.length,
        myFoundItems: foundResponse.data.length,
        totalMatches: 0 // This would need to be calculated from matches
      });
    } catch (error) {
      console.error('Error loading stats:', error);
    }
  };

  return (
    <Container>
      <Row className="mb-4">
        <Col>
          <h1>Dashboard</h1>
          <p className="lead">Welcome to your Lost & Found dashboard</p>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col md={4}>
          <Card className="text-center">
            <Card.Body>
              <Card.Title>My Lost Items</Card.Title>
              <h2 className="text-primary">{stats.myLostItems}</h2>
              <LinkContainer to="/my-items">
                <Button variant="outline-primary">View Items</Button>
              </LinkContainer>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={4}>
          <Card className="text-center">
            <Card.Body>
              <Card.Title>My Found Items</Card.Title>
              <h2 className="text-success">{stats.myFoundItems}</h2>
              <LinkContainer to="/my-items">
                <Button variant="outline-success">View Items</Button>
              </LinkContainer>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={4}>
          <Card className="text-center">
            <Card.Body>
              <Card.Title>Potential Matches</Card.Title>
              <h2 className="text-info">{stats.totalMatches}</h2>
              <LinkContainer to="/my-items">
                <Button variant="outline-info">View Matches</Button>
              </LinkContainer>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row>
        <Col md={6}>
          <Card>
            <Card.Body>
              <Card.Title>Quick Actions</Card.Title>
              <div className="d-grid gap-2">
                <LinkContainer to="/report-lost">
                  <Button variant="primary" size="lg">Report Lost Item</Button>
                </LinkContainer>
                <LinkContainer to="/report-found">
                  <Button variant="success" size="lg">Report Found Item</Button>
                </LinkContainer>
              </div>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={6}>
          <Card>
            <Card.Body>
              <Card.Title>Browse Items</Card.Title>
              <div className="d-grid gap-2">
                <LinkContainer to="/lost-items">
                  <Button variant="outline-primary" size="lg">Browse Lost Items</Button>
                </LinkContainer>
                <LinkContainer to="/found-items">
                  <Button variant="outline-success" size="lg">Browse Found Items</Button>
                </LinkContainer>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Dashboard;