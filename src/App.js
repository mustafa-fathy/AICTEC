import HeaderNavbar from './Components/Navbar';
import Home from './Components/Home';
import Products from './Components/Produsts';
import Footer from './Components/Footer';
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './index.css';
import About from './Components/About';
import Booking from './Components/Booking';
import Services from './Components/Services';
import BookingForm from './Components/BookingForm';
function App() {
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
        </Routes>
      <Footer />
      </BrowserRouter>
    </div>
  );
}
export default App;