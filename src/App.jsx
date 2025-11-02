import React from 'react'
import {BrowserRouter as Router ,Routes,Route} from 'react-router-dom';
import Navbar from './components/Navbar/Navbar.jsx';
import Footer from './components/Footer/Footer.jsx';  
import Home from './components/Home/Home.jsx'; 
import './App.css';
import AboutUs from './components/About/AboutUs.jsx';
import Villas from './components/Villas/Villas.jsx';
import SingleVilla from './components/Villas/SingleVilla.jsx'; 
import Contact from './components/Contact/Contact.jsx';
const App = () => {
  return (
    <>
      <Router>
        <Navbar/>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/aboutus' element={<AboutUs />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/villas' element={<Villas />} />
          <Route path='/villas/:id' element={<SingleVilla />} />          
        
        </Routes>
        <Footer/>
      </Router>

    </>
  )
}

export default App
