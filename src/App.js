import React from 'react'
import { Container } from 'react-bootstrap'
import Footer from './Components/Footer'
import HeaderNavbar from './Components/Navbar';
import Home from './Components/Home';
const App = () => {
  return (
    <>
    <Container>
    Routes
    <HeaderNavbar />
      <Home />
    </Container>
    <Footer/>
    </>
  )
}
export default App