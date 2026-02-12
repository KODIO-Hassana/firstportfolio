import React from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import  {Link} from 'react-router-dom';

// import './header.css'
// import HeaderAboutSkills from './HeaderAboutSkills';

function NavigationBar() {
    return (
        <Navbar expand='lg' className='bg-dark w-100 foxed-top z-1' data-bs-theme='dark'>
            <Container>
                <Navbar.Brand href='#'className='fs-4'>JOHN DOE </Navbar.Brand>'
                <Navbar.Toggle aria-controls='basic-navbar-nav'/>
                <Navbar.Collapse id='basic-navbar-nav'>
                    <Nav className='me-auto w-100 d-flex justify-content-end'>
                    <Link to="/">HOME</Link>
                    <Link to="/services">SERVICES</Link>
                    <Link to="/portfolio">PORTFOLIO</Link>
                    <Link to="/contact">CONTACT</Link>
                    <Link to="/notices">LEGAL NOTICES</Link>
                    </Nav>
                    {/* <HeaderAboutSkills/> */}
                </Navbar.Collapse>
            </Container>
        </Navbar>
    )
}

export default NavigationBar;