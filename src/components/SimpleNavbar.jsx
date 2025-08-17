import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

// 👇 Import components from react-bootstrap
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";

function SimpleNavbar() {
  return (
    <Navbar expand="lg" bg="dark" variant="dark" >
      <Navbar.Brand href="#home">Twitter</Navbar.Brand>
      <Navbar.Toggle aria-controls="basic-navbar-nav" />
      <Navbar.Collapse id="basic-navbar-nav">
        <Nav className="me-auto">
          <Nav.Link href="/tweet">Home</Nav.Link>
          <Nav.Link href="/profile">Profile</Nav.Link>
        </Nav>
      </Navbar.Collapse>
    </Navbar>
  );
}

export default SimpleNavbar;
