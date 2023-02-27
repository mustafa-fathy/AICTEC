import { Col, Row } from "react-bootstrap";
import PageHeader from "./PageHeader";
import { BsSliders } from "react-icons/bs";
let Products = ()=> {
    return(
        <>
        <PageHeader Head="PRODUCTS"/>
        <div className="container-fluid">
            <Row className="justify-content-evenly">
                <Col lg={3} md={3} sm={6} className="">
                    <div className="project-category cat-list">
                        <div className="project-category-title ">
                            <BsSliders />
                            <span>Products</span>
                        </div>
                        <p className="project-category-text">Attendance and departure devices</p>
                        <p className="project-category-text">magnetic locks</p>
                        <p className="project-category-text">Smart Identity</p>
                        <p className="project-category-text">Security Inspection Systems</p>
                        <p className="project-category-text">Smart Lock</p>
                        <p className="project-category-text">CCTV Camera</p>
                    </div>
                </Col>
                <Col lg={7} md={7} sm={6}>
                </Col>
            </Row>
        </div>
        </>
    )
};
export default Products;