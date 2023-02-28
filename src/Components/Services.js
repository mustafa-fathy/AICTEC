import React from 'react'
import { Col, Container, Form, Navbar, Row } from 'react-bootstrap'
import { FaMailBulk, FaPhoneVolume, FaPlay } from 'react-icons/fa'
import PageHeader from './PageHeader'
import sservices from '../Images/sservices.jpg'
import SectionHeading from './SectionHeading'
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
const Services = () => {
  let SectionHeadingInfo = [
    {title:"about", sectionDescription:"Your Partner for Tech Innovation"},
    {title:"OUR SERVICES", sectionDescription:`We Offer a Wide Variety of Technologys and Services`},
    {title:"OUR RECENT NEWS", sectionDescription:"Read Our Latest News"},
    {title:"contact details", sectionDescription:"Send your inquiry and we will contact you as soon as possible "},
    {title:"some of our partner ", sectionDescription:"Here is some of our popular partner"},
]
  return (
    
    <>
      <Navbar />
      <PageHeader Head="Services" />
      
      <Container className='py-5'>
        <Row>
          <Col lg={6} md={12}>
            <div className='about-video-content position-relative'>
              <img src={sservices} className="img-fluid" alt="service-img" />
              <div className='position-absolute about-video'>
                <a href='#video' className='position-relative d-block video-link' title='play'>
                  <FaPlay className='position-absolute v-icon' />
                </a>
              </div>
            </div>
          </Col>
          <Col lg={6} md={12}>
            <div className='service-div px-3'>
              <h2 className='service-head'>
                CROWD ORGANIZATION SOLUTIONS
              </h2>
            </div>
            <p className='about-text'>
              For companies such as malls, retail chains, museums, restaurants, events, etc.,
              collecting and analyzing customer traffic data can create value in terms of revenue and business efficiency, and generate significant insights that drive sales,
              improve conversion rates, and informed marketing and spending decisions.
              Our products are designed with a modern and unique design to deliver unparalleled accuracy and ensure privacy.
              Every aspect has been designed with attention to detail to ensure that we provide the most accurate, reliable, and cost-effective solution the market has to offer
            </p>
          </Col>
        </Row>
      </Container>
      
<div className='img-service'>
  <div className='servicess'>
<Container className='d-flex justify-content-center py-5'>
  <Row>
    <Col md={12} className="text-center">
<h1 className='bannner-head '>Why are you waiting ?</h1>
<p className='banner-pargraph'>Get your consultation appointment now and we will answer all your questions</p>
    </Col>
  </Row>
</Container>
  </div>
</div>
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
    </>
  )
}
export default Services