import {Row, Col, Carousel} from 'react-bootstrap';
import slider1 from '../Images/slider1.png';
import slider2 from '../Images/slider2.jpg';
import sliderImg from '../Images/sliderImg.png';
import Firstgrade from '../Images/certificate1.png'
import videoimg from '../Images/videoImg.png';
import SolutionsPic from '../Images/ch1.png';
import  Vision  from '../Images/ch2.png';
import  Partnership  from '../Images/ch3.png';
import  Manufacturing  from '../Images/ch4.png';
import projectIcon from '../Images/icon Projects.png';
import service1 from '../Images/serv1.png';
import service2 from '../Images/serv2.png';
import service3 from '../Images/serv3.png';
import service4 from '../Images/serv4.png';
import service5 from '../Images/serv5.png';
import service6 from '../Images/serv6.png';
// import customerIcon from '../Images/icon customers.png';
import { FaPlay } from "react-icons/fa";
function Home() {
    return (
        <div>
        {/* build the home  */}
            <section id='Home'>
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
            {/* build the about section  */}
            <section id='About'>
                <div className="container">
                    <div className="section-heading my-5">
                        <p className="main-heading-p">about aictec</p>
                        <h2 className="main-heading-h">Your Partner for Tech Innovation</h2>
                    </div>
                    {/* about info  */}
                    <div className='about-info'>
                        <Row>
                            <Col lg={6} md={12}>
                                <div className='about-video-content position-relative'>
                                    <img src={videoimg} className="img-fluid" alt="video-img" />
                                    <div className='position-absolute about-video'>
                                        <a href='#video' className='position-relative d-block video-link' title='play'>
                                            <FaPlay className='position-absolute v-icon'/>
                                        </a>
                                    </div>
                                </div>
                            </Col>
                            <Col lg={6} md={12}>
                                <p className='about-text'>
                                    Advance International is a company specialized in the field of service systems of all kinds,
                                    through an integrated team with high experience in the field of information technology and communications Advance International has also obtained a number of certificates that prove its excellence in its specialization, which is a first grade classification certificate for the implementation of major government projects in the Kingdom of Saudi Arabia.
                                    It also obtained the international quality certificate ISO 9001:2015
                                </p>
                            </Col>
                        </Row>
                    </div>
                    {/* certifications  */}
                    <div className='certifications mt-5 pt-5' >
                        <Row>
                            <Col lg={7} md={7} sm={6}>
                                <div className='certificate-text-content position-relative p-3'>
                                    <ul className='p-0'>
                                        <li className='certificate-text active one '>
                                            <h5> First grade classification certificate</h5>
                                            <p>Aictec has obtained first grade classification certificate.</p>
                                        </li>
                                        <li  className='certificate-text two'>
                                            <h5>ISO 9001-2015 </h5>
                                            <p>Aictec has obtained the international quality certificate ISO 9001:2015.</p>
                                        </li>
                                    </ul>
                                </div>
                            </Col>
                            <Col lg={5} md={5} sm={6}>
                                <img src={Firstgrade} alt="certification firstgrade"></img> 
                            </Col>
                        </Row>
                    </div>
                    {/* why choose us  */}
                    <div className="section-heading my-5">
                        <p className="main-heading-p"> WHY CHOOSE US </p>
                        <h2 className="main-heading-h">We Provide Solutions Meets Your Business Requirment! </h2>
                    </div>
                    <div className='choose-us-section'>
                        <Row className='align-items-center justify-content-center choose-us ms-0 mb-4'>
                            <Col lg={3} sm={6} className='text-center p-0'>
                                <a href='#name' className='text-center choose-us-link active'>
                                    <img src={SolutionsPic} alt='solution' className='img-fluid active'></img>
                                    <h3>Solutions</h3>
                                </a>
                            </Col>
                            <Col lg={3} sm={6} className='text-center p-0'>
                                <a href='#name' className='text-center choose-us-link'>
                                    <img src={Vision} alt='solution' className='img-fluid'></img>
                                    <h3>Vision</h3>
                                </a>
                            </Col>
                            <Col lg={3} sm={6} className='text-center p-0'>
                                <a href='#name' className='text-center choose-us-link'>
                                    <img src={Partnership} alt='solution' className='img-fluid'></img>
                                    <h3>Partnership</h3>
                                </a>
                            </Col>
                            <Col lg={3} sm={6} className='text-center p-0'>
                                <a href='#name' className='text-center choose-us-link'>
                                    <img src={Manufacturing} alt='solution' className='img-fluid'></img>
                                    <h3>Manufacturing</h3>
                                </a>
                            </Col>
                        </Row>
                        <div className='choose-us-text'>
                            <div className='show'>
                                <p> Our main concern in Aictec is to provide technical and security solutions to all government and private sectors interested in improving their business performance and developing their security level. </p>
                            </div>
                            <div>
                                <p> To be the leading company in the field of information technology by providing distinguished services of high quality to our customers in the Kingdom of Saudi Arabia and the Middle East. </p>
                            </div>
                            <div>
                                <p> The company has signed partnership contracts with many international and local ... </p>
                            </div>
                            <div>
                                <p>  Advance International company owns a private factory that manufactures, assembly and development many products that serve the local market now and the global in future. In the fields of technology and artificial intelligence, as many developers and engineers work within the company to develop many technologies.</p>
                            </div>
                        </div>
                        <Row className='justify-content-between align-items-center mt-5 pt-5'>
                            <Col lg={4} md={4} sm={12}>
                                <img src={projectIcon} alt="certification firstgrade" className='img-fluid'></img> 
                            </Col>
                            <Col lg={6} md={6} sm={12}>
                                <div className='certificate-text-content position-relative p-3'>
                                        <ul className='p-0'>
                                            <li className='certificate-text active one '>
                                                <h5> 28570 + Projects </h5>
                                                <p>To succeed, every software solution must be deeply integrated into the existing tech environment.</p>
                                            </li>
                                            <li  className='certificate-text two'>
                                                <h5>13000 + Happy Customers  </h5>
                                                <p>To succeed, every software solution must be deeply integrated into the existing tech environment.</p>
                                            </li>
                                        </ul>
                                    </div>
                            </Col>
                        </Row>
                    </div>
                </div>
            </section>
            {/* build the service section  */}
            <section>
                <div className='container'>
                    <div className="section-heading my-5">
                        <p className="main-heading-p">  OUR SERVICES </p>
                        <h2 className="main-heading-h">We Offer a Wide<br></br> Variety of Technologys and Services </h2>
                    </div>
                    <Row className='g-5'>
                        <Col lg={4} md={4} sm={6}>
                            <div className='d-flex align-items-start services-item p-3'>
                                <img src={service1} alt='service-img' className=''/>
                                <div className='service-contenet'>
                                    <h5>Crowd Organization Solutions</h5>
                                    <p>For companies such as malls, retail chains, museums, restaurants, events, etc., collecting and analyzing customer traffic data can create value in ter ... </p>
                                </div>
                            </div>
                        </Col>
                        <Col lg={4} md={4} sm={6}>
                            <div className='d-flex align-items-start services-item p-3'>
                                <img src={service2} alt='service-img' className='img-fluid'/>
                                <div className='service-contenet'>
                                    <h5>HOTEL MANAGEMENT SOLUTION</h5>
                                    <p>Enhance your operational efficiency with our reliable hotel lock systems. We provide our customers with the most advanced electronic locking solutions ... </p>
                                </div>
                            </div>
                        </Col>
                        <Col lg={4} md={4} sm={6}>
                            <div className='d-flex align-items-start services-item p-3'>
                                <img src={service3} alt='service-img' className='img-fluid'/>
                                <div className='service-contenet'>
                                    <h5>SECURITY INSPECTION SOLUTION</h5>
                                    <p>Combining innovative threat detection technologies with intelligent and flexible system designs, Aictec full screening and inspection systems boosted  ...  </p>
                                </div>
                            </div>
                        </Col>
                        <Col lg={4} md={4} sm={6}>
                            <div className='d-flex align-items-start services-item p-3'>
                                <img src={service4} alt='service-img' className='img-fluid'/>
                                <div className='service-contenet'>
                                    <h5>TIME ATTENDANCE SOLUTION </h5>
                                    <p>Track employee attendance, departure, hours shortage, and overtime. AICTec products for recording attendance and departure times are the best in the g ... </p>
                                </div>
                            </div>
                        </Col>
                        <Col lg={4} md={4} sm={6}>
                            <div className='d-flex align-items-start services-item p-3'>
                                <img src={service5} alt='service-img' className='img-fluid'/>
                                <div className='service-contenet'>
                                    <h5>CCTV SOLUTION</h5>
                                    <p>video surveillance system is a critical component of a comprehensive security strategy. Whether you manage one location or thousands, an effective vid ...  </p>
                                </div>
                            </div>
                        </Col>
                        <Col lg={4} md={4} sm={6}>
                            <div className='d-flex align-items-start services-item p-3'>
                                <img src={service6} alt='service-img' className='img-fluid'/>
                                <div className='service-contenet'>
                                    <h5>PARKING MANAGEMENT SOLUTION</h5>
                                    <p>With our complete solution, you can benefit from a reliable, comprehensive, and scalable Vehicle Access Management System for different business areas ... </p>
                                </div>
                            </div>
                        </Col>
                    </Row>
                </div>
            </section>
        </div>
    );
};
export default Home;