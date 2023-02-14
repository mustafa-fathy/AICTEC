import React from 'react'
import { Button, Col, Container, Form, Nav, Row } from 'react-bootstrap'

const Footer = () => {
  return (
    <div className='foot'>
        <Container className='display'>
            <Row >
                <Col>
                <h5 className='text-white'>Get In Touch</h5>
                <Form className=''>
      <Form.Group className="mb-3 d-flex" controlId="formBasicEmail">
   
        <Form.Control type="email" placeholder="Enter email" />
        <Button variant="btn btn-success" type="submit">
        Submit
      </Button>
      </Form.Group>
    </Form>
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
    </div>
  )
}

export default Footer