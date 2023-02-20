import {Row, Col, Carousel} from 'react-bootstrap';
import slider1 from '../Images/slider1.png';
import slider2 from '../Images/slider2.jpg';
import sliderImg from '../Images/sliderImg.png';
function Home() {
    return (
        <div>
            {/* build the slider */}
            <section className='slider'>
                <Carousel>
                    <Carousel.Item interval={1000}>
                        <img className="d-block w-100" src={slider1} alt="Second slide" />
                        <Carousel.Caption className='slider-odd'>
                            <Row className='justify-content-between align-items-center container m-auto'>
                                <Col lg={9} className='text-start'>
                                    <h2 className='carousel-item-heading mb-4'>
                                        <p>SMART SECURITY </p>
                                        <p>TECHNICAL SOLUTION  </p>
                                    </h2>
                                    <p className='text-start carousel-item-paragraph'>SMART SECURITY TECHNICAL SOLUTION.
                                        We are Leader Of Security And Time Attendance Solutions 10 years of experience in delivering superior products
                                    </p>
                                    <button variant="" className="text-capitalize order-btn">order now and get your offer</button>
                                </Col>
                                <Col lg={3}>
                                    <img src={sliderImg} alt="slider" className='img-fluid'/>
                                </Col>
                            </Row>
                        </Carousel.Caption>
                    </Carousel.Item>
                    <Carousel.Item interval={1000}>
                        <img className="d-block w-100" src={slider2} alt="Second slide" />
                        <Carousel.Caption className='slider-even'>
                            <Row className='justify-content-between align-items-center container m-auto'>
                                <Col lg={9} className='text-start'>
                                    <h2 className='text-capitalize'>Subscription Starts from 12/Dec/2021 until 16/Dec/2021</h2>
                                    <p className='text-start carousel-item-paragraph'>
                                        Subscription Starts from 12/Dec/2021 until 16/Dec/2021
                                    </p>
                                </Col>
                                <Col lg={3}>
                                    <img src={sliderImg} alt="slider" className='img-fluid'/>
                                </Col>
                            </Row>
                        </Carousel.Caption>
                    </Carousel.Item>
                    <Carousel.Item interval={1000}>
                        <img className="d-block w-100" src={slider1} alt="Second slide" />
                        <Carousel.Caption className='slider-odd'>
                            <Row className='justify-content-between align-items-center container m-auto'>
                                <Col lg={9} className='text-start'>
                                    <h2 className='carousel-item-heading mb-4'>
                                        <p>SMART SECURITY </p>
                                        <p>TECHNICAL SOLUTION  </p>
                                    </h2>
                                    <p className='text-start carousel-item-paragraph'>SMART SECURITY TECHNICAL SOLUTION.
                                        We are Leader Of Security And Time Attendance Solutions 10 years of experience in delivering superior products
                                    </p>
                                    <button variant="" className="text-capitalize order-btn">order now and get your offer</button>
                                </Col>
                                <Col lg={3}>
                                    <img src={sliderImg} alt="slider" className='img-fluid'/>
                                </Col>
                            </Row>
                        </Carousel.Caption>
                    </Carousel.Item>
                    <Carousel.Item interval={1000}>
                        <img className="d-block w-100" src={slider2} alt="Second slide" />
                        <Carousel.Caption className='slider-even'>
                        <Row className='justify-content-between align-items-center container m-auto'>
                                <Col lg={9} className='text-start'>
                                    <h2 className='text-capitalize'>Subscription Starts from 12/Dec/2021 until 16/Dec/2021</h2>
                                    <p className='text-start carousel-item-paragraph'>
                                        Subscription Starts from 12/Dec/2021 until 16/Dec/2021
                                    </p>
                                </Col>
                                <Col lg={3}>
                                    <img src={sliderImg} alt="slider" className='img-fluid'/>
                                </Col>
                            </Row>
                        </Carousel.Caption>
                    </Carousel.Item>
                </Carousel>
            </section>
            {/* build the about  */}
            <section className='about'>
                <div className="container">
                    <div className="section-heading">
                        <p className="main-heading-p">about aictec</p>
                        <h2 className="main-heading-h">Your Partner for Tech Innovation</h2>
                    </div>
                </div>
            </section>
        </div>
    );
};
export default Home;