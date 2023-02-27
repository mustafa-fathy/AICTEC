import { Row, Col, InputGroup, Button, Form } from "react-bootstrap";
import {FaTwitter, FaFacebookSquare, FaLinkedin, FaInstagram} from "react-icons/fa";

let Footer = ()=> {
    return (
        <div id="footer" className="py-5">
            <div className="container pt-5">
                <div className="footer-content">
                    <Row className="justify-content-around">
                        <Col lg={5} md={6} sm={6}>
                            <div className="footer-head">
                                <h5 className="text-capitalize mb-5 pb-3 position-relative">get in touch</h5>
                                <InputGroup className="mb-3">
                                    <Form.Control placeholder="Your Email" aria-label="Recipient's username"
                                    aria-describedby="basic-addon2"/>
                                    <Button className="footer-btn" variant="outline-secondary" id="button-addon2">Subscrip</Button>
                                </InputGroup>
                            </div>
                        </Col>
                        <Col lg={2} md={6} sm={6}>
                            <div className="footer-head">
                                <h5 className="text-capitalize mb-5 pb-3 position-relative">explore</h5>
                                <ul className="footer-links ps-0">
                                    <li><a href="#Sevices">Services</a></li>
                                    <li><a href="#Projects">Projects</a></li>
                                    <li><a href="#Partners">Our Partners</a></li>
                                </ul>
                            </div>
                        </Col>
                        <Col lg={2} md={6} sm={6}>
                            <div className="footer-head">
                                <h5 className="text-capitalize mb-5 pb-3 position-relative">company</h5>
                                <ul className="footer-links ps-0">
                                    <li><a href="#Sevices">About Company</a></li>
                                    <li><a href="#Projects">Our Factory</a></li>
                                    <li><a href="#Partners"> Board Of Directors</a></li>
                                    <li><a href="#Partners"> Contact Us</a></li>
                                </ul>
                            </div>
                        </Col>
                        <Col lg={2} md={6} sm={6}>
                            <div className="footer-head">
                                <h5 className="text-capitalize mb-5 pb-3 position-relative">social media</h5>
                                <ul className="footer-links ps-0">
                                    <li><a href="#Sevices"> 
                                        <FaTwitter /> Twitter</a></li>
                                    <li><a href="#Projects">
                                        <FaFacebookSquare /> Facebook</a></li>
                                    <li><a href="#Partners">
                                        <FaLinkedin /> LinkedIn</a></li>
                                    <li><a href="#Partners">
                                        <FaInstagram /> Instagram</a></li>
                                </ul>
                            </div>
                        </Col>
                    </Row>
                    <div className="mt-5 p-4 d-flex copy-right justify-content-center align-items-center">
                        <p className="mb-0">Copyright © 2023 All Rights Reserved to AICTEC.</p>
                    </div>
                </div>
            </div>
        </div>
    )
};
export default Footer;