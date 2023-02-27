import React from 'react'
import Footer from './Components/Footer'
import HeaderNavbar from './Components/Navbar';
import Home from './Components/Home';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Services from './Components/Services';

const App = () => {
  return (
 <div>
     <HeaderNavbar />

    <BrowserRouter>
      <Routes>
      <Route path='/' element={<Home/>}/>
        <Route path='/services' element={<Services/>} />
      </Routes>
    </BrowserRouter>
 
      
    
   
   
    <Footer/>
      
    
    
    </div>
  )
}
export default App