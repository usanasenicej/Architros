import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import logo from '../Hero/Images/logo.png'
import { faFacebook, faLinkedin, faYoutube, faInstagram } from '@fortawesome/free-brands-svg-icons';
import './Footer.css'; 

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-left">
        {/* <h2 className="footer-logo">Architros</h2> */}
        <img className="footer-logo" src={logo}/>
        <div className="social-icons">
          <FontAwesomeIcon icon={faFacebook} className="icon" />
          <FontAwesomeIcon icon={faLinkedin} className="icon" />
          <FontAwesomeIcon icon={faYoutube} className="icon" />
          <FontAwesomeIcon icon={faInstagram} className="icon" />
        </div>
      </div>
      
      <div className="footer-right">
        <div className="footer-section">
          <h4>About</h4>
          <p>Architects</p>
          <p>Prices</p>
          <p>Our Story</p>
          <p>Page</p>

        </div>
        <div className="footer-section">
          <h4>Links</h4>
          <p>Our Instagram</p>
          <p>Our Facebook</p>
          <p>Our Twitter</p>
          <p>Our ...</p>

        </div>
        <div className="footer-section">
          <h4>Contact</h4>
          <p>usanase@gmail.com</p>
          <p>074567890</p>
       

        </div>
      </div>
    </footer>
  );
};

export default Footer;
