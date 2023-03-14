import { Nav , NavDropdown, Navbar, Container,Button } from "react-bootstrap"; 
import logo from '../Images/logowhite.svg';
import { FaGlobe } from "react-icons/fa";
import { FaCircle } from "react-icons/fa";
import { Link } from "react-router-dom";
// import { Link } from "react-router-dom";
// import {LinkContainer} from 'react-router-bootstrap'
function HeaderNavbar() {
    return (
        <Navbar expand="lg" className='navbar' sticky="top">
            <Container fluid className="px-5 ">
                <div className="logo">
                    <a href="index.html">
                        <img src={logo} alt="logo" className="logo-img"></img>
                    </a>
                </div>
                <Navbar.Toggle aria-controls="navbarScroll" />
                <Navbar.Collapse id="navbarScroll " className='navbar-links'>
                    <Nav className="my-2 my-lg-0 align-items-center"  style={{textTransform:"uppercase"}} navbarScroll >
                        <Link to='/' className="nav-link active">Home</Link>
                        <Link to='/about' className="nav-link">About</Link>
                        <Nav.Link href='/services'>Services</Nav.Link>
                        <NavDropdown title="products" id=" navbarScrollingDropdown">
                            <Link  to={"/products"}>
                                <NavDropdown.Item href="#fingerprint"><FaCircle />products</NavDropdown.Item>
                            </Link>
                            <NavDropdown.Item href="#Smart fingerprint device"><FaCircle /> Smart fingerprint device</NavDropdown.Item>
                            <NavDropdown.Item href="#fingerprint"><FaCircle />fingerprint</NavDropdown.Item>
                            <NavDropdown.Item href="#iClock360"><FaCircle /> iClock360  </NavDropdown.Item>
                            <NavDropdown.Item href="#IN05 & IN05-A"><FaCircle /> IN05 & IN05-A </NavDropdown.Item>
                        </NavDropdown>
                        <NavDropdown title="Investor Relations" id="navbarScrollingDropdown link1" >
                            <NavDropdown.Item href="#Investor Relations"><FaCircle /> Investor Relations </NavDropdown.Item>
                            <NavDropdown.Item href="#Financial Information"><FaCircle /> Financial Information</NavDropdown.Item>
                            <NavDropdown.Item href="#Aictec shares"><FaCircle /> Aictec shares </NavDropdown.Item>
                        </NavDropdown>
                        <Nav.Link href="#action2">careers</Nav.Link>
                        <NavDropdown title="media center" id="navbarScrollingDropdown link1">
                            <Link  to={"/projects"}>
                                <NavDropdown.Item href="#Projects"><FaCircle />  Projects</NavDropdown.Item>
                            </Link>
                            <NavDropdown.Item href="#Our Partners"><FaCircle />  Our Partners</NavDropdown.Item>
                            <NavDropdown.Item href="#News"><FaCircle />  News</NavDropdown.Item>
                            <NavDropdown.Item href="#Case Studies"><FaCircle />  Case Studies</NavDropdown.Item>
                            <NavDropdown.Item href="#Customer Feedback"><FaCircle />  Customer Feedback</NavDropdown.Item>
                        </NavDropdown>
                        <Nav.Link href="#" className="fs-4 pt-2"><FaGlobe title="العربية"/></Nav.Link>
                        <Nav.Link href="#contact us">
                            <Button variant="" className="text-uppercase contact-btn">contact us</Button>
                        </Nav.Link>
                        <Nav.Link className="book-consultation" href="#Book a consultation">
                            <Link to={'/book-a-consultation'}>
                                <Button variant="primary" className="text-uppercase consultation">Book a consultation</Button>
                            </Link>
                        </Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}
export default HeaderNavbar;