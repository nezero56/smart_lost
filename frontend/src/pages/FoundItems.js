import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, InputGroup, Button, Badge } from 'react-bootstrap';
import itemService from '../services/itemService';

const FoundItems = () => {
  const [items, setItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    try {
      const response = await itemService.getFoundItems();
      setItems(response.data);
    } catch (error) {
      console.error('Error loading found items:', error);
    }
    setLoading(false);
  };

  const handleSearch = async () => {
    if (searchTerm.trim()) {
      try {
        const response = await itemService.searchFoundItems(searchTerm);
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
      'AVAILABLE': 'success',
      'CLAIMED': 'warning',
      'RETURNED': 'secondary'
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
          <h1>Found Items</h1>
          <p className="lead">Browse items that people have found</p>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col md={8}>
          <InputGroup>
            <Form.Control
              type="text"
              placeholder="Search found items..."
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
          <Button variant="outline-success" onClick={loadItems}>
            Show All Items
          </Button>
        </Col>
      </Row>

      <Row>
        {items.length === 0 ? (
          <Col>
            <Card>
              <Card.Body className="text-center">
                <p>No found items available.</p>
              </Card.Body>
            </Card>
          </Col>
        ) : (
          items.map(item => (
            <Col md={6} lg={4} key={item.id} className="mb-4">
              <Card className="h-100">
                {item.imageUrl && (
                  <Card.Img 
                    variant="top" 
                    src={item.imageUrl} 
                    className="item-image"
                    alt={item.title}
                  />
                )}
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
                    {item.locationFound && (
                      <div><strong>Location:</strong> {item.locationFound}</div>
                    )}
                    {item.dateFound && (
                      <div><strong>Date Found:</strong> {new Date(item.dateFound).toLocaleDateString()}</div>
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

export default FoundItems;