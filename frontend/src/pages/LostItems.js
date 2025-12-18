import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, InputGroup, Button, Badge } from 'react-bootstrap';
import itemService from '../services/itemService';

const LostItems = () => {
  const [items, setItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    try {
      const response = await itemService.getLostItems();
      setItems(response.data);
    } catch (error) {
      console.error('Error loading lost items:', error);
    }
    setLoading(false);
  };

  const handleSearch = async () => {
    if (searchTerm.trim()) {
      try {
        const response = await itemService.searchLostItems(searchTerm);
        setItems(response.data);
      } catch (error) {
        console.error('Error searching items:', error);
      }
    } else {
      loadItems();
    }
  };

  const getStatusBadge = (status) => {
    const variants = {
      'ACTIVE': 'primary',
      'FOUND': 'success',
      'CLOSED': 'secondary'
    };
    return <Badge bg={variants[status] || 'secondary'}>{status}</Badge>;
  };

  if (loading) {
    return (
      <Container>
        <div className="text-center">Loading...</div>
      </Container>
    );
  }

  return (
    <Container>
      <Row className="mb-4">
        <Col>
          <h1>Lost Items</h1>
          <p className="lead">Browse items that people have lost</p>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col md={8}>
          <InputGroup>
            <Form.Control
              type="text"
              placeholder="Search lost items..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            />
            <Button variant="outline-secondary" onClick={handleSearch}>
              Search
            </Button>
          </InputGroup>
        </Col>
        <Col md={4}>
          <Button variant="outline-primary" onClick={loadItems}>
            Show All Items
          </Button>
        </Col>
      </Row>

      <Row>
        {items.length === 0 ? (
          <Col>
            <Card>
              <Card.Body className="text-center">
                <p>No lost items found.</p>
              </Card.Body>
            </Card>
          </Col>
        ) : (
          items.map(item => (
            <Col md={6} lg={4} key={item.id} className="mb-4">
              <Card className="h-100">
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <Card.Title>{item.title}</Card.Title>
                    {getStatusBadge(item.status)}
                  </div>
                  
                  <Card.Subtitle className="mb-2 text-muted">
                    {item.category.name}
                  </Card.Subtitle>
                  
                  <Card.Text>{item.description}</Card.Text>
                  
                  <div className="small text-muted">
                    {item.locationLost && (
                      <div><strong>Location:</strong> {item.locationLost}</div>
                    )}
                    {item.dateLost && (
                      <div><strong>Date Lost:</strong> {new Date(item.dateLost).toLocaleDateString()}</div>
                    )}
                    {item.color && (
                      <div><strong>Color:</strong> {item.color}</div>
                    )}
                    {item.brand && (
                      <div><strong>Brand:</strong> {item.brand}</div>
                    )}
                    <div><strong>Reported:</strong> {new Date(item.createdAt).toLocaleDateString()}</div>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))
        )}
      </Row>
    </Container>
  );
};

export default LostItems;