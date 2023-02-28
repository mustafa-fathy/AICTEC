import { FaPlay, FaRegCalendarCheck, FaChevronCircleLeft, FaPhoneVolume,FaMailBulk } from "react-icons/fa";
import {Row, Col, Carousel, Card, Form} from 'react-bootstrap';
import SectionHeading from './SectionHeading';
import partner1 from '../Images/partner1.png';
import partner2 from '../Images/partner2.png';
import partner3 from '../Images/partner3.png';
import partner4 from '../Images/partner4.png';
import partner5 from '../Images/partner5.png';
import partner6 from '../Images/partner6.png';
import partner7 from '../Images/partner7.png';
import partner8 from '../Images/partner8.png';
import partner9 from '../Images/partner9.png';
import partner10 from '../Images/partner10.png';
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
import service7 from '../Images/serv7.png';
import newsPic from '../Images/news-pic1.png';
// import Footer from "./Footer";
function Home() {
    let SectionHeadingInfo = [
        {title:"about", sectionDescription:"Your Partner for Tech Innovation"},
        {title:"OUR SERVICES", sectionDescription:`We Offer a Wide Variety of Technologys and Services`},
        {title:"OUR RECENT NEWS", sectionDescription:"Read Our Latest News"},
        {title:"contact details", sectionDescription:"Send your inquiry and we will contact you as soon as possible "},
        {title:"some of our partner ", sectionDescription:"Here is some of our popular partner"},
    ]
    return (
        <div>
        {/* build the home  */}
            <section id='Home'>
                <Carousel className="position-relative">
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
                    <SectionHeading title={SectionHeadingInfo[0].title} sectionDescription={SectionHeadingInfo[0].sectionDescription}/>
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
                            <Col lg={4} md={4} sm={6}>
                                <img src={Firstgrade} alt="certification firstgrade" className="img-fluid"></img> 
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
                            <Col lg={4} md={4} sm={6}>
                                <img src={projectIcon} alt="certification firstgrade" className='img-fluid'></img> 
                            </Col>
                            <Col lg={7} md={7} sm={6}>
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
            <section id='Services'>
                <div className='container'>
                    <SectionHeading title={SectionHeadingInfo[1].title} sectionDescription={SectionHeadingInfo[1].sectionDescription}/>
                    <Row className='g-5'>
                        <Col lg={4} md={6} sm={12}>
                            <div className='d-flex align-items-start services-item p-3'>
                                <img src={service1} alt='service-img' className=''/>
                                <div className='service-contenet'>
                                    <h5>Crowd Organization Solutions</h5>
                                    <p>For companies such as malls, retail chains, museums, restaurants, events, etc., collecting and analyzing customer traffic data can create value in ter ... </p>
                                </div>
                            </div>
                        </Col>
                        <Col lg={4} md={6} sm={12}>
                            <div className='d-flex align-items-start services-item p-3'>
                                <img src={service2} alt='service-img' className='img-fluid'/>
                                <div className='service-contenet'>
                                    <h5>HOTEL MANAGEMENT SOLUTION</h5>
                                    <p>Enhance your operational efficiency with our reliable hotel lock systems. We provide our customers with the most advanced electronic locking solutions ... </p>
                                </div>
                            </div>
                        </Col>
                        <Col lg={4} md={6} sm={12}>
                            <div className='d-flex align-items-start services-item p-3'>
                                <img src={service3} alt='service-img' className='img-fluid'/>
                                <div className='service-contenet'>
                                    <h5>SECURITY INSPECTION SOLUTION</h5>
                                    <p>Combining innovative threat detection technologies with intelligent and flexible system designs, Aictec full screening and inspection systems boosted  ...  </p>
                                </div>
                            </div>
                        </Col>
                        <Col lg={4} md={6} sm={12}>
                            <div className='d-flex align-items-start services-item p-3'>
                                <img src={service4} alt='service-img' className='img-fluid'/>
                                <div className='service-contenet'>
                                    <h5>TIME ATTENDANCE SOLUTION </h5>
                                    <p>Track employee attendance, departure, hours shortage, and overtime. AICTec products for recording attendance and departure times are the best in the g ... </p>
                                </div>
                            </div>
                        </Col>
                        <Col lg={4} md={6} sm={12}>
                            <div className='d-flex align-items-start services-item p-3'>
                                <img src={service5} alt='service-img' className='img-fluid'/>
                                <div className='service-contenet'>
                                    <h5>CLOSED CIRCUIT TV (CCTV) SOLUTION</h5>
                                    <p>video surveillance system is a critical component of a comprehensive security strategy. Whether you manage one location or thousands, an effective vid ...  </p>
                                </div>
                            </div>
                        </Col>
                        <Col lg={4} md={6} sm={12}>
                            <div className='d-flex align-items-start services-item p-3'>
                                <img src={service6} alt='service-img' className='img-fluid'/>
                                <div className='service-contenet'>
                                    <h5>PARKING MANAGEMENT SOLUTION</h5>
                                    <p>With our complete solution, you can benefit from a reliable, comprehensive, and scalable Vehicle Access Management System for different business areas ... </p>
                                </div>
                            </div>
                        </Col>
                        <Col lg={4} md={6} sm={12}>
                            <div className='d-flex align-items-start services-item p-3'>
                                <img src={service7} alt='service-img' className='img-fluid'/>
                                <div className='service-contenet'>
                                    <h5>SOFTWARE PLATFORMS SOLUTIONS</h5>
                                    <p>At Aictec we providing all security solutions that are compatible with all projects with their various levels of security through specialized software ...  </p>
                                </div>
                            </div>
                        </Col>
                    </Row>
                </div>
            </section>
            {/* build news section  */}
            <section id='News'>
                <div className="container">
                    <SectionHeading title={SectionHeadingInfo[2].title} sectionDescription={SectionHeadingInfo[2].sectionDescription}/>
                    <Row>
                        <Col lg={4} md={6} sm={12} >
                            <Card>
                                <Card.Img variant="top" src={newsPic} />
                                <Card.Body className='pb-0'>
                                    <Card.Title>The launch of the new identity</Card.Title>
                                    <Card.Text>
                                        Advance International for Communications and Information Technology launched its new identity, 
                                        which expresses its keeping pace with developments in the manufacture and supply of protection systems and its future, and its pivotal role in ...
                                    </Card.Text>
                                    <ul className='d-flex px-0 pb-3 news-list'>
                                        <li className='news-items'>
                                            <FaRegCalendarCheck />
                                            <span className='ps-3'> Jan 1, 2021 </span>
                                        </li>
                                    </ul>
                                    <p className='text-uppercase card-news-link'>
                                        <FaChevronCircleLeft  />
                                        <span className='ps-3'>load more</span>
                                    </p>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col lg={4} md={6} sm={12} >
                            <Card>
                                <Card.Img variant="top" src={newsPic} />
                                <Card.Body className='pb-0'>
                                    <Card.Title>The general assembly of AICTEC </Card.Title>
                                    <Card.Text>
                                        International Company For Communications and Information Technology announced on Tuesday 14 Jumada Al-Awwal, corresponding to December 29,
                                        the decision of its Board of Directors to convert the company into a closed joint stock...
                                    </Card.Text>
                                    <ul className='d-flex px-0 pb-3 news-list'>
                                        <li className='news-items'>
                                            <FaRegCalendarCheck />
                                            <span className='ps-3'> Jan 5, 2021  </span>
                                        </li>
                                    </ul>
                                    <p className='text-uppercase card-news-link'>
                                        <FaChevronCircleLeft  />
                                        <span className='ps-3'>load more</span>
                                    </p>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col lg={4} md={6} sm={12} >
                            <Card>
                                <Card.Img variant="top" src={newsPic} />
                                <Card.Body className='pb-0'>
                                    <Card.Title>2021 Annual Meeting</Card.Title>
                                    <Card.Text>
                                        Advance International Company announces the results of the annual assembly meeting that was held exactly on the morning of Thursday 19 Shaban 1442
                                        AH corresponding to April 01 2021 AD at the company's headquarter ... 
                                    </Card.Text>
                                    <ul className='d-flex px-0 pb-3 news-list'>
                                        <li className='news-items'>
                                            <FaRegCalendarCheck />
                                            <span className='ps-3'>  Apr 1, 2021  </span>
                                        </li>
                                    </ul>
                                    <p className='text-uppercase card-news-link'>
                                        <FaChevronCircleLeft  />
                                        <span className='ps-3'>load more</span>
                                    </p>
                                </Card.Body>
                            </Card>
                        </Col>
                        <button className=' news-btn text-uppercase'>all news</button>
                    </Row>
                </div>
            </section>
            {/* build contact section  */}
            <section id='Contact'>
                <div className='container'>
                    <SectionHeading title={SectionHeadingInfo[3].title} sectionDescription={SectionHeadingInfo[3].sectionDescription}/>
                    <Row className='justify-content-around'>
                        <Col lg={5} md={12} sm={12}>
                            <div className='d-flex mailbox mb-5'>
                                <FaMailBulk className='contact-icons'/>
                                <div className='contact-mails ps-4'>
                                    <h5>Our Mailbox :</h5>
                                    <p>Our customer care is open from Sunday to Thursday 10:00 am to 6:00 pm. </p>
                                    <p className='aictec-mail mb-0'>info@aictec.com</p>
                                </div>
                            </div>
                            <div className='d-flex mailbox'>
                                <FaPhoneVolume className='contact-icons phone'/>
                                <div className='contact-mails ps-4'>
                                    <h5>Our Phone :</h5>
                                    <p> Our support team will get back to in 48-h during standard business hours.  </p>
                                    <p className='aictec-mail mb-0'>966-920021721</p>
                                </div>
                            </div>
                        </Col>
                        <Col lg={6} md={12} sm={12} className="pt-3">
                        <Form className='contact-form'>
                            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                                <Form.Label>Your Name *</Form.Label>
                                <Form.Control type="text" required/>
                            </Form.Group>
                            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                                <Form.Label>Your Email *</Form.Label>
                                <Form.Control type="email" required/>
                            </Form.Group>
                            <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
                                <Form.Label>Message...</Form.Label>
                                <Form.Control as="textarea" rows={4} />
                            </Form.Group>
                            <button class=" news-btn text-uppercase" type='submit'>send message</button>
                        </Form>
                        </Col>
                    </Row>
                </div>
            </section>
            {/* build Partner section  */}
            <section id='Partner' className="mb-5">
                <div className='container'>
                    <SectionHeading title={SectionHeadingInfo[4].title} sectionDescription={SectionHeadingInfo[4].sectionDescription}/>
                    <Row className='justify-content-between mb-5 partners align-items-center text-center'>
                        <Col lg={2} md={2} sm={4}><img src={partner1} alt="partner" /></Col>
                        <Col lg={2} md={2} sm={4}><img src={partner2} alt="partner" /></Col>
                        <Col lg={2} md={2} sm={4}><img src={partner3} alt="partner" /></Col>
                        <Col lg={2} md={2} sm={4}><img src={partner4} alt="partner" /></Col>
                        <Col lg={2} md={2} sm={4}><img src={partner5} alt="partner" /></Col>
                    </Row>
                    <Row className='justify-content-between partners align-items-center text-center'>
                        <Col lg={2} md={2} sm={4}><img src={partner6} alt="partner" /></Col>
                        <Col lg={2} md={2} sm={4}><img src={partner7} alt="partner" /></Col>
                        <Col lg={2} md={2} sm={4}><img src={partner8} alt="partner" /></Col>
                        <Col lg={2} md={2} sm={4}><img src={partner9} alt="partner" /></Col>
                        <Col lg={2} md={2} sm={4}><img src={partner10} alt="partner" /></Col>
                    </Row>
                </div>
            </section>
        </div>
    );
};
export default Home;