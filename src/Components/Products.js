import { Card, Col, ListGroup, Row } from "react-bootstrap";
import PageHeader from "./PageHeader";
import { BsSliders } from "react-icons/bs";
import lock from '../Images/1a.webp'
let Products = () => {
  return (
    <>
      <PageHeader Head="PRODUCTS" />
      <div className="container-fluid">
        <Row className="justify-content-center ">
          <Col lg={3} md={6} sm={12} className="">
            <div className="project-category cat-list">
              <div className="project-category-title ">
                <BsSliders />
                <span>Products</span>
              </div>
              {/* <p className="project-category-text">Attendance and departure devices</p>
                        <p className="project-category-text">magnetic locks</p>
                        <p className="project-category-text">Smart Identity</p>
                        <p className="project-category-text">Security Inspection Systems</p>
                        <p className="project-category-text">Smart Lock</p>
                        <p className="project-category-text">CCTV Camera</p> */}
              <ListGroup defaultActiveKey="#link1" >
                <ListGroup.Item action href="#link1" className="my-1 py-3 " style={{ borderRadius: "5px", fontFamily: "boldnumber" }}>
                  Attendance and departure devices
                </ListGroup.Item>
                <ListGroup.Item action href="#link2" className="my-1 py-3" >
                  Hotel locks
                </ListGroup.Item>
                <ListGroup.Item action href="#link3" className="my-1  py-3">
                  Entrance Control
                </ListGroup.Item>
                <ListGroup.Item action href="#link4" className="my-1 py-3">
                  Security Inspection Systems
                </ListGroup.Item>
                <ListGroup.Item action href="#link5" className="my-1 py-3">
                  Smart Lock
                </ListGroup.Item>
                <ListGroup.Item action href="#link6" className="my-1 py-3">
                  CCTV Camera
                </ListGroup.Item>
                <ListGroup.Item action href="#link7" className="py-3" >
                  Display
                </ListGroup.Item>
              </ListGroup>
            </div>
          </Col>
          <Col lg={9} md={8} className='' >
            <Row >

              <Card className="col-lg-3 col-md-6 col-sm-6" >
                <Card.Img style={{ backgroundColor: '#e6e6e6' }} variant="top" src={lock} />
                <Card.Body>
                  <Card.Title>Card Title</Card.Title>
                  <p>
                    Some quick example text to build on the card title and make up the
                    bulk of the card's content.
                  </p>
                </Card.Body>
              </Card>
              <Card className='col-lg-3 col-md-6 col-sm-6'>
                <Card.Img style={{ backgroundColor: '#e6e6e6' }} variant="top" src={lock} />
                <Card.Body>
                  <Card.Title>Card Title</Card.Title>
                  <p>
                    Some quick example text to build on the card title and make up the
                    bulk of the card's content.
                  </p>
                </Card.Body>
              </Card>
              <Card className='col-lg-3 col-md-6 col-sm-6'>
                <Card.Img style={{ backgroundColor: '#e6e6e6' }} variant="top" src={lock} />
                <Card.Body>
                  <Card.Title>Card Title</Card.Title>
                  <p>
                    Some quick example text to build
                    on the card title and make up the
                    bulk of the card's content.
                  </p>
                </Card.Body>
              </Card>

            </Row>
            <Row >

<Card className="col-lg-3 col-md-6 col-sm-6" >
  <Card.Img style={{ backgroundColor: '#e6e6e6' }} variant="top" src={lock} />
  <Card.Body>
    <Card.Title>Card Title</Card.Title>
    <p>
      Some quick example text to build on the card title and make up the
      bulk of the card's content.
    </p>
  </Card.Body>
</Card>
<Card className='col-lg-3 col-md-6 col-sm-6'>
  <Card.Img style={{ backgroundColor: '#e6e6e6' }} variant="top" src={lock} />
  <Card.Body>
    <Card.Title>Card Title</Card.Title>
    <p>
      Some quick example text to build on the card title and make up the
      bulk of the card's content.
    </p>
  </Card.Body>
</Card>
<Card className='col-lg-3 col-md-6 col-sm-6'>
  <Card.Img style={{ backgroundColor: '#e6e6e6' }} variant="top" src={lock} />
  <Card.Body>
    <Card.Title>Card Title</Card.Title>
    <p>
      Some quick example text to build
      on the card title and make up the
      bulk of the card's content.
    </p>
  </Card.Body>
</Card>

</Row>

          </Col>

        </Row>

      </div>
    </>
  )
};
export default Products;