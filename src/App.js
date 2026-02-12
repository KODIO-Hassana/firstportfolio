
import React from 'react';
// import { BrowserRouter as Router, Routes, Route, } from 'react-router-dom';

// import Container from 'react-bootstrap/Container';
// import Nav from 'react-bootstrap/Nav';
// import Navbar from 'react-bootstrap/Navbar';



import { BrowserRouter as Router, Routes,Route} from 'react-router-dom';

import NavigationBar from './components/NavigationBar';
import HeaderAboutSkills from './components/HeaderAboutSkills';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import LegalNotices from './components/LegalNotices';
import Footer from './components/Footer';
// import './App.css';


function App() {
  return (
    
    
  <Router>
        <div className="App">
              <NavigationBar/>
              <Routes>
                  <Route path="/" element={<HeaderAboutSkills/>} />
                  <Route path="/services" element={<Services/>} />
                  <Route path="/portfolio" element={<Portfolio/>} />
                  <Route path="/contact" element={<Contact/>} />
                  <Route path="/notices" element={<LegalNotices/>} />
              </Routes>
              <Footer/>
        </div>
    
  

    </Router>
               
  );
}

// Style for navigation links
// const linkStyle = {
//     textDecoration: "none",
//     color: "white",
//     fontSize: "18px",
//     fontWeight: "bold",
// };

export default App;


