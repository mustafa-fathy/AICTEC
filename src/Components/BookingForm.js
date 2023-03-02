import logo from '../Images/logowhite.svg';
import { Row, Col, Form, Button } from "react-bootstrap";
import { Link } from 'react-router-dom';
let BookingForm = ()=> {
    return(
        <div>
        <Row className=''>
            <Col lg={5}>
                <div className="booking-img position-relative img-fluid">
                    <div className="logo-img bookinglogo">
                        <img src={logo} alt='booking-logo' />
                    </div>
                    <div className='booking-img-text position-absolute'>
                        <h4> Why are you waiting ? </h4>
                        <p> Get your consultation appointment now and we will answer all your questions</p>
                    </div>
                </div>
            </Col>
            <Col lg={7} className='pt-5'>
                <div className='booking-nav d-flex justify-content-between align-items-center px-5 py-3'>
                    <a href="#w"> Get Consulting </a>
                    <Form className='booking-form d-flex align-items-center'>
                        <p className='mb-0 pe-3'>  Your timezone </p>
                        <Form.Select aria-label="Default select example">
                            <option> Saudi Arabia+03:00 </option>
                            <option value="1"> Afghanistan+04:30 </option>
                            <option value="2"> North Korea+09:00 </option>
                            <option value="3"> Norway+01:00 </option>
                        </Form.Select>
                    </Form>
                </div>
                <Form className='mt-5'>
                    <Form.Group className="mb-3" controlId="formGridAddress1">
                        <Form.Label>Full Name</Form.Label>
                        <Form.Control placeholder="" />
                    </Form.Group>
                    <Row className="mb-3">
                        <Form.Group as={Col} controlId="formGridEmail">
                        <Form.Label>Your Email</Form.Label>
                        <Form.Control type="email" placeholder="Enter email" />
                        </Form.Group>
                        <Form.Group as={Col} controlId="formGridPassword">
                        <Form.Label>Your Password</Form.Label>
                        <Form.Control type="password" placeholder="Password" />
                        </Form.Group>
                    </Row>
                    <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
                        <Form.Label>Message</Form.Label>
                        <Form.Control as="textarea" rows={3} />
                    </Form.Group>
                    <div className='form-btns d-flex justify-content-between p-5'>
                        <Col md={3}>
                            <Link to={'/book-a-consultation'}>
                                <Button variant="primary" type="submit" className=''>Prev</Button>
                            </Link>
                        </Col>
                        <Col md={3}>
                            <Button variant="primary" type="submit">Submit</Button>
                        </Col>
                        
                    </div>
                </Form>
                <div className='back-btn'>
                    <Link to={'/'}>
                        <button class=" d-flex back-btn text-uppercase">back home</button>
                    </Link>
                </div>
            </Col>
        </Row>
    </div>
    )
};
export default BookingForm;