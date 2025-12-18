import React, { useState, useEffect } from 'react';
import { Container, Form, Button, Card, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import itemService from '../services/itemService';

const ReportFound = () => {
  const [formData, setFormData] = useState({
    categoryId: '',
    title: '',
    description: '',
    locationFound: '',
    dateFound: '',
    color: '',
    brand: '',
    imageUrl: ''
  });
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const response = await itemService.getCategories();
      setCategories(response.data);
    } catch (error) {
      console.error('Error loading categories:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      setError('');
      setSuccess('');
      setLoading(true);
      
      await itemService.createFoundItem(formData);
      setSuccess('Found item reported successfully!');
      
      setTimeout(() => {
        navigate('/my-items');
      }, 2000);
    } catch (err) {
      setError('Failed to report found item. Please try again.');
    }
    setLoading(false);
  };

  return (
    <Container>
      <Card>
        <Card.Body>
          <h2 className="mb-4">Report Found Item</h2>
          {error && <Alert variant="danger">{error}</Alert>}
          {success && <Alert variant="success">{success}</Alert>}
          
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Category *</Form.Label>
              <Form.Select
                name="categoryId"
                required
                value={formData.categoryId}
                onChange={handleChange}
              >
                <option value="">Select a category</option>
                {categories.map(category => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
            
            <Form.Group className="mb-3">
              <Form.Label>Title *</Form.Label>
              <Form.Control
                type="text"
                name="title"
                required
                placeholder="e.g., iPhone 13 Pro"
                value={formData.title}
                onChange={handleChange}
              />
            </Form.Group>
            
            <Form.Group className="mb-3">
              <Form.Label>Description *</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="description"
                required
                placeholder="Detailed description of the item..."
                value={formData.description}
                onChange={handleChange}
              />
            </Form.Group>
            
            <Form.Group className="mb-3">
              <Form.Label>Location Found</Form.Label>
              <Form.Control
                type="text"
                name="locationFound"
                placeholder="e.g., Central Park, NYC"
                value={formData.locationFound}
                onChange={handleChange}
              />
            </Form.Group>
            
            <Form.Group className="mb-3">
              <Form.Label>Date Found</Form.Label>
              <Form.Control
                type="date"
                name="dateFound"
                value={formData.dateFound}
                onChange={handleChange}
              />
            </Form.Group>
            
            <Form.Group className="mb-3">
              <Form.Label>Color</Form.Label>
              <Form.Control
                type="text"
                name="color"
                placeholder="e.g., Black, Blue"
                value={formData.color}
                onChange={handleChange}
              />
            </Form.Group>
            
            <Form.Group className="mb-3">
              <Form.Label>Brand</Form.Label>
              <Form.Control
                type="text"
                name="brand"
                placeholder="e.g., Apple, Samsung"
                value={formData.brand}
                onChange={handleChange}
              />
            </Form.Group>
            
            <Form.Group className="mb-3">
              <Form.Label>Image URL (Optional)</Form.Label>
              <Form.Control
                type="url"
                name="imageUrl"
                placeholder="https://example.com/image.jpg"
                value={formData.imageUrl}
                onChange={handleChange}
              />
              <Form.Text className="text-muted">
                Provide a URL to an image of the found item
              </Form.Text>
            </Form.Group>
            
            <Button disabled={loading} type="submit" variant="success">
              {loading ? 'Reporting...' : 'Report Found Item'}
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default ReportFound;