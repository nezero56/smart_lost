import React from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';
import { useAuth } from '../utils/AuthContext';

const Navigation = () => {
  const { currentUser, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <Navbar bg="light" expand="lg" className="mb-4">
      <Container>
        <LinkContainer to="/">
          <Navbar.Brand>🔍 Lost & Found System</Navbar.Brand>
        </LinkContainer>
        
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <LinkContainer to="/lost-items">
              <Nav.Link>Lost Items</Nav.Link>
            </LinkContainer>
            <LinkContainer to="/found-items">
              <Nav.Link>Found Items</Nav.Link>
            </LinkContainer>
            
            {currentUser && (
              <>
                <LinkContainer to="/dashboard">
                  <Nav.Link>Dashboard</Nav.Link>
                </LinkContainer>
                <LinkContainer to="/report-lost">
                  <Nav.Link>Report Lost</Nav.Link>
                </LinkContainer>
                <LinkContainer to="/report-found">
                  <Nav.Link>Report Found</Nav.Link>
                </LinkContainer>
                <LinkContainer to="/my-items">
                  <Nav.Link>My Items</Nav.Link>
                </LinkContainer>
              </>
            )}
          </Nav>
          
          <Nav>
            {currentUser ? (
              <>
                <Navbar.Text className="me-3">
                  Welcome, {currentUser.fullName}!
                </Navbar.Text>
                <Button variant="outline-primary" onClick={handleLogout}>
                  Logout
                </Button>
              </>
            ) : (
              <>
                <LinkContainer to="/login">
                  <Nav.Link>Login</Nav.Link>
                </LinkContainer>
                <LinkContainer to="/register">
                  <Nav.Link>Register</Nav.Link>
                </LinkContainer>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Navigation;