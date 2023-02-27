import HeaderNavbar from './Components/Navbar';
import Home from './Components/Home';
import Footer from './Components/Footer';
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './index.css';
import About from './Components/About';
function App() {
  return (
    <div>
      <BrowserRouter>
      <HeaderNavbar />
        <Routes>
          <Route path='/home' element={<Home />} />
          <Route path='/about' element={<About />} />
        </Routes>
      <Footer />
      </BrowserRouter>
    </div>
  );
}
export default App;
