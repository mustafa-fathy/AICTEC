import logo from '../Images/logowhite.svg';
import Slider from 'react-animated-slider';
import 'react-animated-slider/build/horizontal.css';
import { Row, Col, Form, Carousel } from "react-bootstrap";
let Booking = () => {
    return (
        <div>
            <Row className='pt-3'>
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
                <Col lg={7}>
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
                    {/* <Carousel>
                        <Carousel.Item>
                            <Carousel.Caption>
                                <h3>First slide label</h3>
                                <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
                            </Carousel.Caption>
                        </Carousel.Item>
                        <Carousel.Item>
                            <Carousel.Caption>
                                <h3>Second slide label</h3>
                                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                            </Carousel.Caption>
                        </Carousel.Item>
                        <Carousel.Item>
                            <Carousel.Caption>
                                <h3>Third slide label</h3>
                                <p>Praesent commodo cursus magna, vel scelerisque nisl consectetur.</p>
                            </Carousel.Caption>
                        </Carousel.Item>
                    </Carousel> */}
                    <div className='booking-appointment'>
                        <div className='d-flex justify-content-center align-items-center'>
                            <Slider>
                                <div className='slider-element position-relative'>
                                    <div className='slider-element-content d-flex justify-content-center align-items-center position-absolute'>
                                        <h2>one</h2>
                                        <h2>two</h2>
                                        <h2>three</h2>
                                    </div>
                                </div>
                                <div className='slider-element'>
                                    <h2>one</h2>
                                </div>
                                <div className='slider-element'>
                                    <h2>one</h2>
                                </div>
                            </Slider>
                        </div>
                    </div>
                    <div className='ss'>
                        <h2>othe</h2>
                    </div>
                </Col>
            </Row>
        </div>
    )
};
export default Booking;