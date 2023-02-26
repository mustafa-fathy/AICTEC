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
let About = ()=> {
    let SectionHeadingInfo = [
        {title:"about", sectionDescription:"Your Partner for Tech Innovation"},
        {title:"OUR SERVICES", sectionDescription:`We Offer a Wide Variety of Technologys and Services`},
        {title:"OUR RECENT NEWS", sectionDescription:"Read Our Latest News"},
        {title:"contact details", sectionDescription:"Send your inquiry and we will contact you as soon as possible "},
        {title:"some of our partner ", sectionDescription:"Here is some of our popular partner"},
        {title:"Principles & Goals", sectionDescription:"Aictec International Company is committed to develop and implement projects in accordance to international standards to make the flow of projects easy and highly efficient."},
    ]
    return(
        <div>
            <PageHeader />
            <div className="container">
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
                                <img src={aboutVision} alt='solution' className='img-fluid mb-4'></img>
                                <h3 className="fw-bold ps-4 position-relative">Vision</h3>
                                <p className="about-text ">To be the leading company in the field of information technology by providing distinguished services of high quality to our customers in the Kingdom of Saudi Arabia and the Middle East.</p>
                            </div>
                        </Col>
                        <Col md={4} sm={12}>
                            <div className="goals-box p-3">
                                <img src={aboutExcellent} alt='solution' className='img-fluid mb-4'></img>
                                <h3 className="fw-bold ps-4 position-relative">Vision</h3>
                                <p className="about-text ">To be the leading company in the field of information technology by providing distinguished services of high quality to our customers in the Kingdom of Saudi Arabia and the Middle East.</p>
                            </div>
                        </Col>
                        <Col md={4} sm={12}>
                            <div className="goals-box p-3">
                                <img src={aboutquality} alt='solution' className='img-fluid mb-4'></img>
                                <h3 className="fw-bold ps-4 position-relative">Vision</h3>
                                <p className="about-text ">To be the leading company in the field of information technology by providing distinguished services of high quality to our customers in the Kingdom of Saudi Arabia and the Middle East.</p>
                            </div>
                        </Col>
                        <Col md={4} sm={12}>
                            <div className="goals-box p-3">
                                <img src={aboutConfidence} alt='solution' className='img-fluid mb-4'></img>
                                <h3 className="fw-bold ps-4 position-relative">Vision</h3>
                                <p className="about-text ">To be the leading company in the field of information technology by providing distinguished services of high quality to our customers in the Kingdom of Saudi Arabia and the Middle East.</p>
                            </div>
                        </Col>
                        <Col md={4} sm={12}>
                            <div className="goals-box p-3">
                                <img src={aboutReputation} alt='solution' className='img-fluid mb-4'></img>
                                <h3 className="fw-bold ps-4 position-relative">Vision</h3>
                                <p className="about-text ">To be the leading company in the field of information technology by providing distinguished services of high quality to our customers in the Kingdom of Saudi Arabia and the Middle East.</p>
                            </div>
                        </Col>
                    </Row>
                </div>
        </div>
    )
};
export default About;