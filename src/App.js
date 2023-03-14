import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HeaderNavbar from './Components/Navbar';
import Home from './Components/Home';
import Products from './Components/Products';
import Footer from './Components/Footer';
import About from './Components/About';
import Booking from './Components/Booking';
import Services from './Components/Services';
import BookingForm from './Components/BookingForm';
import Projects from './Components/Projects';
import { projectsData } from './Components/ProjectsData';
import { useState } from 'react';
function App() {
  const [projectsInf, setProjectsInfo] = useState(projectsData)
  return (
    <div>
      <BrowserRouter>
      <HeaderNavbar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/products' element={<Products />} />
          <Route path='/book-a-consultation' element={<Booking />} />
          <Route path='/services' element={<Services />} />
          <Route path='/booking-form' element={<BookingForm/>} />
          <Route path='/projects' element={<Projects projectsInf={projectsInf}/>} />
        </Routes>
      <Footer />
      </BrowserRouter>
    </div>
  );
}
export default App;