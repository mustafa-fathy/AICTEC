import logo from '../Images/logowhite.svg';
import { Row, Col, Form } from "react-bootstrap";
let Booking = () => {
    return (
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
                                <option>Open this select menu</option>
                                <option value="1">One</option>
                                <option value="2">Two</option>
                                <option value="3">Three</option>
                            </Form.Select>
                        </Form>
                    </div>
                    <hr />
                    <div className='booking-days pt-3'>
                        <h2 className='text-center text-capitalize'>available days</h2>
                        <Row className='justify-content-start align-items-center pt-5'>
                            <Col lg={2} md={2} sm={4}>
                                <p className='available-days active'>Th 3 March</p>
                            </Col>
                            <Col lg={2} md={2} sm={4}>
                                <p className='available-days'>Sun 5 March</p>
                            </Col>
                            <Col lg={2} md={2} sm={4}>
                                <p className='available-days'>Wen 8 March</p>
                            </Col>
                            <Col lg={2} md={2} sm={4}>
                                <p className='available-days'>Fri 10 March</p>
                            </Col>
                            <Col lg={2} md={2} sm={4}>
                                <p className='available-days'>Mon 13 March</p>
                            </Col>
                            <Col lg={2} md={2} sm={4}>
                                <p className='available-days'>Mon 13 March</p>
                            </Col>
                            <Col lg={2} md={2} sm={4}>
                                <p className='available-days'>Mon 13 March</p>
                            </Col>
                        </Row>
                    </div>
                    <hr />
                    <h2 className='text-center text-capitalize'>available houres</h2>
                    <Row className='pt-3'>
                        <Col lg={2} md={2} sm={4}><p className='available-houres time'>11:00 AM</p></Col>
                        <Col lg={2} md={2} sm={4}><p className='available-houres time'>1:00 PM</p></Col>
                        <Col lg={2} md={2} sm={4}><p className='available-houres time'>5:00 PM</p></Col>
                    </Row>
                </Col>
            </Row>
        </div>
    )
};
export default Booking;