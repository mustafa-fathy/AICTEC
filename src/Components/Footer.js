import React from 'react'
import { Button, Col, Container, Form, InputGroup, Nav, Row } from 'react-bootstrap'
import { FaAlgolia } from "react-icons/fa";
const Footer = () => {
  return (

    <Container fluid className="foot" fixed="bottom">
      <Row >
        <Col>
          <h5 className='text-white'>Get In Touch</h5>
          <div style={{ height: "60px", width: "100%", display: "flex" }}>
            <input 
            className='input-footer'
            type="email" 
            name="email" 
            size="20" 
            aria-required="true" 
            aria-invalid="false" 
            placeholder="Your Email " 
            class="ng-pristine ng-invalid ng-touched" />
             <button className='Subscribe-footer-btn'>Subscribe</button>
          </div>
        </Col>
        <Col>
          <div>
            <h5></h5>
            <Nav defaultActiveKey="/home" className="flex-column">
              <Nav.Link href="/home">Active</Nav.Link>
              <Nav.Link eventKey="link-1">Link</Nav.Link>
              <Nav.Link eventKey="link-2">Link</Nav.Link>
              <Nav.Link eventKey="" >
                Disabled
              </Nav.Link>
            </Nav>
          </div>
        </Col>
        <Col >
          <div>
            <h5></h5>
            <Nav defaultActiveKey="/home" className="flex-column">
              <Nav.Link href="/home">Active</Nav.Link>
              <Nav.Link eventKey="link-1">Link</Nav.Link>
              <Nav.Link eventKey="link-2">Link</Nav.Link>
              <Nav.Link eventKey="" >
                Disabled
              </Nav.Link>
            </Nav>
          </div>
        </Col>
        <Col >
          <div>
            <h5></h5>
            <Nav defaultActiveKey="/home" className="flex-column">
              <Nav.Link href="/home">Active</Nav.Link>
              <Nav.Link eventKey="link-1">Link</Nav.Link>
              <Nav.Link eventKey="link-2">Link</Nav.Link>
              <Nav.Link eventKey="" >
                Disabled
              </Nav.Link>
            </Nav>
          </div>
        </Col>
      </Row>
      <Row>

      </Row>
    </Container>
  )
}

export default Footer