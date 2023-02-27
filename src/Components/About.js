import { FaPlay} from "react-icons/fa";
import PageHeader from "./PageHeader";
import SectionHeading from "./SectionHeading";
import {Row, Col, Card} from "react-bootstrap";
import videoimg from '../Images/videoImg.png';
import aboutVision from "../Images/aboutvision.png";
import aboutExcellent from "../Images/aboutxcellence.png";
import aboutquality from "../Images/aboutquality.png";
import aboutConfidence from "../Images/aboutconfedince.png";
import aboutReputation from "../Images/aboutrebutation.png";
import Director1 from "../Images/director1.jpg";
import Director2 from "../Images/director2.jpg";
import Director3 from "../Images/director3.jpg";
import Director4 from "../Images/director4.jpg";
import manufscturingImg from "../Images/manufactingimg.jpg";
import coperatoeImg from "../Images/cooperator.jpg";
let About = ()=> {
    let SectionHeadingInfo = [
        {title:"about", sectionDescription:"Your Partner for Tech Innovation"},
        {title:"OUR SERVICES", sectionDescription:`We Offer a Wide Variety of Technologys and Services`},
        {title:"OUR RECENT NEWS", sectionDescription:"Read Our Latest News"},
        {title:"contact details", sectionDescription:"Send your inquiry and we will contact you as soon as possible "},
        {title:"some of our partner ", sectionDescription:"Here is some of our popular partner"},
        {title:"Principles & Goals", sectionDescription:"Aictec International Company is committed to develop and implement projects in accordance to international standards to make the flow of projects easy and highly efficient."},
        {title:"BOARD OF DIRECTORS", sectionDescription:"Together, we strive to achieve Saudi vision 2030."},
    ]
    return(
        <div>
            <PageHeader />
                <div className="container mb-5">
                    {/* about info  */}
                    <div className='about-info'>
                        <Row className="align-items-center">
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
                    {/* Principles and Goals  */}
                    <SectionHeading title={SectionHeadingInfo[5].title} sectionDescription={SectionHeadingInfo[5].sectionDescription}/>
                    <Row className="align-items-center g-5">
                        <Col md={4} sm={12}>
                            <div className="goals-box p-3">
                                <img src={aboutVision} alt='solution' className='img-fluid mb-4'></img>
                                <h3 className="fw-bold ps-4 position-relative">Vision</h3>
                                <p className="about-text ">To be the leading company in the field of information technology by providing distinguished services of high quality to our customers in the Kingdom of Saudi Arabia and the Middle East.</p>
                            </div>
                        </Col>
                        <Col md={4} sm={12}>
                            <div className="goals-box p-3">
                                <img src={aboutExcellent} alt='solution' className='img-fluid mb-4'></img>
                                <h3 className="fw-bold ps-4 position-relative">Excellence</h3>
                                <p className="about-text ">By consolidating our relationship with our respective clients, developing our internal processes and procedures, and demonstrating business ethics and social responsibility.</p>
                            </div>
                        </Col>
                        <Col md={4} sm={12}>
                            <div className="goals-box p-3">
                                <img src={aboutquality} alt='solution' className='img-fluid mb-4'></img>
                                <h3 className="fw-bold ps-4 position-relative">Quality</h3>
                                <p className="about-text ">By providing high quality products, valuable investment opportunities and unique services, all within a framework of security, attention, ease of access to services and achieving an acceptable investment return for shareholders.</p>
                            </div>
                        </Col>
                        <Col md={4} sm={12}>
                            <div className="goals-box p-3">
                                <img src={aboutConfidence} alt='solution' className='img-fluid mb-4'></img>
                                <h3 className="fw-bold ps-4 position-relative">Confidence</h3>
                                <p className="about-text ">Working to build and maintain trust, transparency and innovation, and to achieve added value for our customers.</p>
                            </div>
                        </Col>
                        <Col md={4} sm={12}>
                            <div className="goals-box p-3">
                                <img src={aboutReputation} alt='solution' className='img-fluid mb-4'></img>
                                <h3 className="fw-bold ps-4 position-relative">Reputation</h3>
                                <p className="about-text ">Preserving the company's image and reputation by activating appropriate marketing strategies, while preserving the company's role in promoting development and national renaissance.</p>
                            </div>
                        </Col>
                    </Row>
                    {/* directors  */}
                    <SectionHeading title={SectionHeadingInfo[6].title} sectionDescription={SectionHeadingInfo[6].sectionDescription}/>
                    <div className="container">
                        <Row className="director">
                            <Col lg={3} md={6} sm={12}>
                                <Card>
                                    <Card.Img variant="top" src={Director1} />
                                    <Card.Body className="directors">
                                        <Card.Title>CHAIRMAN OF BOARD OF DIRECTORS </Card.Title>
                                        <Card.Text>
                                            <div className="card-p b-0">
                                                <p className="">MR. ABDULLAH MOHAMMED</p>
                                                <p className="mb-0 ">ABDULLAH AL SHURAIM</p>
                                            </div>
                                        </Card.Text>
                                    </Card.Body>
                                </Card>
                            </Col>
                            <Col lg={3} md={6} sm={12}>
                                <Card>
                                    <Card.Img variant="top" src={Director2} />
                                    <Card.Body className="directors">
                                        <Card.Title>MEMBER OF THE BOARD OF DIRECTORS</Card.Title>
                                        <Card.Text>
                                            <div className="card-p b-0">
                                                <p className="">MR. MISHAAL AL KATHIRI</p>
                                            </div>
                                        </Card.Text>
                                    </Card.Body>
                                </Card>
                            </Col>
                            <Col lg={3} md={6} sm={12}>
                                <Card>
                                    <Card.Img variant="top" src={Director3} />
                                    <Card.Body className="directors">
                                        <Card.Title>MEMBER OF THE BOARD OF DIRECTORS</Card.Title>
                                        <Card.Text>
                                            <div className="card-p b-0">
                                                <p className="">MR. AHMED AL SAYEGH</p>
                                            </div>
                                        </Card.Text>
                                    </Card.Body>
                                </Card>
                            </Col>
                            <Col lg={3} md={6} sm={12}>
                                <Card>
                                    <Card.Img variant="top" src={Director4} />
                                    <Card.Body className="directors">
                                        <Card.Title>CHIEF EXECUTIVE OFFICER</Card.Title>
                                        <Card.Text>
                                            <div className="card-p b-0">
                                                <p className="">MR. SAUD MOHAMMED ABDULLAH</p>
                                                <p className="mb-0 ">AL SHURAIM</p>
                                            </div>
                                        </Card.Text>
                                    </Card.Body>
                                </Card>
                            </Col>
                        </Row>
                    </div>
                </div>
                <div className="space-150"></div>
                <section className="about-manufscturing pt-5">
                    <div className="container-fluid manufscturing ">
                        <div className="container position-relative">
                            <Row className="justify-content-between">
                                <Col lg={6} md={6} sm={12} className="py-3">
                                    <div className="manufscturing-text p-3">
                                        <h2 className="text-uppercase ps-3  position-relative mt-3">manufscturing</h2>
                                        <p className="mt-4">Advance International company owns a private factory that manufactures, assembly and development many products that serve the local market now and the global in future.
                                            In the fields of technology and artificial intelligence, as many developers and engineers work within the company to develop many technologies.
                                        </p>
                                    </div>
                                </Col>
                                <Col lg={4} md={4} sm={12}>
                                    <div className="manufscturing-img position-relative">
                                        <img src={manufscturingImg} alt="manufscturingImg"/>
                                    </div>
                                </Col>
                            </Row>
                        </div>
                    </div>
                </section>
                <section className="about-cooperator mt-5">
                    <div className="space-150"></div>
                    <div className="container">
                        <Row>
                            <Col lg={6} md={6} sm={12}>
                                <div className="operactor-img">
                                    <img src={coperatoeImg} alt="copeartorImg" />
                                </div>
                            </Col>
                            <Col lg={6} md={6} sm={12}>
                                <div className="operactor-text">
                                    <p className="operator-text-p">
                                        <h4 className="card-title">Corporate governance</h4>
                                        <p className="card-text coperator-p">At AICTEC, we consider governance an integral part of our core values, and we consider it the main influence on the way the company is managed and on our relations with all parties related to work.
                                            We fully believe that the application of the highest standards in governance is essential to the quality and integrity of our activities, business, and the sustainable growth of the company.
                                        </p>
                                    </p>
                                    <p className="operator-text-p">
                                        <h4 className="card-title">Saudi Standards of Corporate Governance</h4>
                                        <p className="card-text coperator-p">The Capital Market Authority issued a decision to gradually apply the standards and requirements of corporate governance,
                                            starting from the year 2012 AD, to all companies in the Saudi capital market, whether they are listed companies or authorized and authorized individuals. This is considered part of the efforts of the Capital Market Authority to raise the levels of quality,
                                            transparency, and disclosure in the securities business sector to create an appropriate investment environment.
                                        </p>
                                    </p>
                                </div>
                            </Col>
                        </Row>
                    </div>
                </section>
        </div>
    )
};
export default About;