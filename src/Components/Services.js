import React from 'react'
import { Col, Container, Navbar, Row } from 'react-bootstrap'
import { FaPlay } from 'react-icons/fa'
import Footer from './Footer'
import PageHeader from './PageHeader'
import sservices from '../Images/sservices.jpg'
import servvv from '../Images/servvv.png'
const Services = () => {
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
            <div className='service-div'>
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
     

    </>
  )
}

export default Services