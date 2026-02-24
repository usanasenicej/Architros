import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch, faChevronDown } from '@fortawesome/free-solid-svg-icons';
import './Hero.css'; 
import image1 from './Images/hero.png';
import image2 from './Images/image.png'
import logo from './Images/logo.png';

const Hero = () => {
  return (
    <>
      <div className="navbar">
        <div className="logo">
          <img src={logo} alt="Architros Logo" />
        </div>
        <div className="nav-links">
          <ul>
            <li><a href="#">Home</a></li>
            
            <li>
              <a href="#">Designs</a>
              <FontAwesomeIcon icon={faChevronDown} className="dropdown-icon" />
            </li>
            <li><a href="#">Contact</a></li>
          </ul>

        </div>
      </div>


      <div className="hero-container">
        <div className="hero-left">
          <h1><span  className="underlined underline-clip">Discover</span> Inspirational Architecture Here.</h1>
          <p>Experience Architectural<br/> Excellence At Its Finest.</p>
          
          <div className="hero-buttons">
            <button className="signup-btn">SignUp</button>
            <button className="login-btn">Login</button>
          </div>
          
         
        </div>
        <div className="main-image">
          <img src={image2} alt="Architecture" className="architecture-image" />
        </div>
        <div className="middle-section">
          <p>Unlock Your <br/>House Plan<br/> Now with <br/>Architros</p>
        </div>
      </div>
    </>
  );
};

export default Hero;
