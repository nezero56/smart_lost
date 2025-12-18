import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Tabs, Tab, Badge, Button } from 'react-bootstrap';
import itemService from '../services/itemService';

const MyItems = () => {
  const [lostItems, setLostItems] = useState([]);
  const [foundItems, setFoundItems] = useState([]);
  const [matches, setMatches] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMyItems();
  }, []);

  const loadMyItems = async () => {
    try {
      const [lostResponse, foundResponse] = await Promise.all([
        itemService.getMyLostItems(),
        itemService.getMyFoundItems()
      ]);
      
      setLostItems(lostResponse.data);
      setFoundItems(foundResponse.data);
      
      // Load matches for each item
      const matchPromises = [];
      lostResponse.data.forEach(item => {
        matchPromises.push(
          itemService.getMatchesForLostItem(item.id)
            .then(response => ({ itemId: item.id, type: 'lost', matches: response.data }))
            .catch(() => ({ itemId: item.id, type: 'lost', matches: [] }))
        );
      });
      
      foundResponse.data.forEach(item => {
        matchPromises.push(
          itemService.getMatchesForFoundItem(item.id)
            .then(response => ({ itemId: item.id, type: 'found', matches: response.data }))
            .catch(() => ({ itemId: item.id, type: 'found', matches: [] }))
        );
      });
      
      const matchResults = await Promise.all(matchPromises);
      const matchMap = {};
      matchResults.forEach(result => {
        matchMap[`${result.type}_${result.itemId}`] = result.matches;
      });
      setMatches(matchMap);
      
    } catch (error) {
      console.error('Error loading my items:', error);
    }
    setLoading(false);
  };

  const getStatusBadge = (status, type) => {
    const variants = type === 'lost' 
      ? { 'ACTIVE': 'primary', 'FOUND': 'success', 'CLOSED': 'secondary' }
      : { 'AVAILABLE': 'success', 'CLAIMED': 'warning', 'RETURNED': 'secondary' };
    return <Badge bg={variants[status] || 'secondary'}>{status}</Badge>;
  };

  const renderItemCard = (item, type) => {
    const itemMatches = matches[`${type}_${item.id}`] || [];
    
    return (
      <Col md={6} lg={4} key={item.id} className="mb-4">
        <Card className="h-100">
          {type === 'found' && item.imageUrl && (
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
              {getStatusBadge(item.status, type)}
            </div>
            
            <Card.Subtitle className="mb-2 text-muted">
              {item.category.name}
            </Card.Subtitle>
            
            <Card.Text>{item.description}</Card.Text>
            
            {itemMatches.length > 0 && (
              <div className="mb-2">
                <Badge bg="info" className="me-2">
                  {itemMatches.length} Potential Match{itemMatches.length !== 1 ? 'es' : ''}
                </Badge>
                {itemMatches.slice(0, 3).map(match => (
                  <div key={match.id} className="small text-success">
                    Match Score: {(match.matchScore * 100).toFixed(0)}%
                  </div>
                ))}
              </div>
            )}
            
            <div className="small text-muted">
              {(type === 'lost' ? item.locationLost : item.locationFound) && (
                <div><strong>Location:</strong> {type === 'lost' ? item.locationLost : item.locationFound}</div>
              )}
              {(type === 'lost' ? item.dateLost : item.dateFound) && (
                <div><strong>Date:</strong> {new Date(type === 'lost' ? item.dateLost : item.dateFound).toLocaleDateString()}</div>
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
    );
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
          <h1>My Items</h1>
          <p className="lead">Manage your reported lost and found items</p>
        </Col>
      </Row>

      <Tabs defaultActiveKey="lost" className="mb-4">
        <Tab eventKey="lost" title={`Lost Items (${lostItems.length})`}>
          <Row>
            {lostItems.length === 0 ? (
              <Col>
                <Card>
                  <Card.Body className="text-center">
                    <p>You haven't reported any lost items yet.</p>
                    <Button variant="primary" href="/report-lost">
                      Report Lost Item
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ) : (
              lostItems.map(item => renderItemCard(item, 'lost'))
            )}
          </Row>
        </Tab>
        
        <Tab eventKey="found" title={`Found Items (${foundItems.length})`}>
          <Row>
            {foundItems.length === 0 ? (
              <Col>
                <Card>
                  <Card.Body className="text-center">
                    <p>You haven't reported any found items yet.</p>
                    <Button variant="success" href="/report-found">
                      Report Found Item
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ) : (
              foundItems.map(item => renderItemCard(item, 'found'))
            )}
          </Row>
        </Tab>
      </Tabs>
    </Container>
  );
};

export default MyItems;