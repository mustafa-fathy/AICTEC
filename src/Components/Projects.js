import { Container, Row, Col } from "react-bootstrap";
import PageHeader from "./PageHeader";
let Projects = ({projectsInf})=> {
    return (
        <>
        <PageHeader Head="PROJECTS" />
        <Container>
            <div className="projects-heading d-flex flex-column justify-content-center align-items-center">
                <p style={{color:"#30A84B", fontFamily:"Cairo"}}>LATEST CASE STUDIES</p>
                <h2 style={{fontFamily:"Cairo"}} className="text-capitalize project-h" >Introduce Our Projects</h2>
                <p className="text-center mt-3 about-text">The company provides global technical staff full of professional programmers<br />
                    develop and design different business systems software projects, technical support and maintenance..</p>
            </div>
            <Row>
                {
                    projectsInf.map((item)=> {
                        return (
                            <Col lg={4} md={6} sm={12} className="gy-5">
                                <div className="projects-info position-relative">
                                    <div className="projects-img ">
                                        <img src={item.img} alt="projects img" className="img-fluid "/>
                                    </div>
                                    <div className="projects-name position-absolute">
                                        <p className="text-capitalize text-center">{item.title}</p>
                                    </div>
                                </div>
                            </Col>
                        )
                    })
                }
            </Row>
        </Container>
        </>
    )
};
export default Projects;