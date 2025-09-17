import React from 'react';
import { Container, Row, Col, Card, Button, Navbar, Nav } from 'react-bootstrap';

const Dashboard = ({ user, onLogout }) => {
  const handleLogout = () => {
    localStorage.removeItem('token');
    onLogout();
  };

  if (!user) {
    return (
      <Container className="mt-5">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </Container>
    );
  }

  return (
    <div>
      <Navbar bg="primary" variant="dark" expand="lg">
        <Container>
          <Navbar.Brand href="#home">OTP Gateway</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link onClick={handleLogout}>Logout</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Container className="mt-4">
        {/* Welcome Header */}
        <Row className="mb-4">
          <Col>
            <div className="text-center">
              <h2 className="fw-bold text-primary">Welcome back, {user.firstName}!</h2>
              <p className="text-muted">Here's your OTP Gateway dashboard</p>
            </div>
          </Col>
        </Row>

        {/* 4 Main Cards */}
        <Row className="g-4">
          {/* Card 1: User Profile */}
          <Col md={6} lg={3}>
            <Card className="h-100 shadow-sm border-0">
              <Card.Body className="text-center p-4">
                <div className="mb-3">
                  <i className="fas fa-user-circle fa-3x text-primary"></i>
                </div>
                <Card.Title className="h5">Profile</Card.Title>
                <Card.Text className="text-muted">
                  Manage your account information and settings
                </Card.Text>
                <div className="mt-3">
                  <small className="text-muted">
                    <strong>Email:</strong> {user.email}
                  </small>
                </div>
                <Button variant="outline-primary" size="sm" className="mt-2">
                  Edit Profile
                </Button>
              </Card.Body>
            </Card>
          </Col>

          {/* Card 2: OTP Services */}
          <Col md={6} lg={3}>
            <Card className="h-100 shadow-sm border-0">
              <Card.Body className="text-center p-4">
                <div className="mb-3">
                  <i className="fas fa-shield-alt fa-3x text-success"></i>
                </div>
                <Card.Title className="h5">OTP Services</Card.Title>
                <Card.Text className="text-muted">
                  Send and manage OTP messages securely
                </Card.Text>
                <div className="mt-3">
                  <small className="text-success">
                    <strong>Status:</strong> Active
                  </small>
                </div>
                <Button variant="outline-success" size="sm" className="mt-2">
                  Send OTP
                </Button>
              </Card.Body>
            </Card>
          </Col>

          {/* Card 3: Analytics */}
          <Col md={6} lg={3}>
            <Card className="h-100 shadow-sm border-0">
              <Card.Body className="text-center p-4">
                <div className="mb-3">
                  <i className="fas fa-chart-bar fa-3x text-info"></i>
                </div>
                <Card.Title className="h5">Analytics</Card.Title>
                <Card.Text className="text-muted">
                  View your OTP usage statistics and reports
                </Card.Text>
                <div className="mt-3">
                  <small className="text-info">
                    <strong>Total Sent:</strong> 0 OTPs
                  </small>
                </div>
                <Button variant="outline-info" size="sm" className="mt-2">
                  View Reports
                </Button>
              </Card.Body>
            </Card>
          </Col>

          {/* Card 4: Settings */}
          <Col md={6} lg={3}>
            <Card className="h-100 shadow-sm border-0">
              <Card.Body className="text-center p-4">
                <div className="mb-3">
                  <i className="fas fa-cog fa-3x text-warning"></i>
                </div>
                <Card.Title className="h5">Settings</Card.Title>
                <Card.Text className="text-muted">
                  Configure your OTP gateway preferences
                </Card.Text>
                <div className="mt-3">
                  <small className="text-warning">
                    <strong>API Key:</strong> Configured
                  </small>
                </div>
                <Button variant="outline-warning" size="sm" className="mt-2">
                  Manage Settings
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Additional Info Section */}
        <Row className="mt-5">
          <Col md={8} className="mx-auto">
            <Card className="shadow-sm">
              <Card.Header className="bg-light">
                <h5 className="mb-0">Account Information</h5>
              </Card.Header>
              <Card.Body>
                <Row>
                  <Col md={6}>
                    <p><strong>Full Name:</strong> {user.firstName} {user.lastName}</p>
                    <p><strong>Email:</strong> {user.email}</p>
                  </Col>
                  <Col md={6}>
                    <p><strong>Member Since:</strong> {new Date(user.createdAt).toLocaleDateString()}</p>
                    <p><strong>Account ID:</strong> {user.id}</p>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Dashboard;
