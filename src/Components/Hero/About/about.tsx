import React from 'react';
import './about.css'; 
import image1 from '../Gallery/pics/image4.png'
const About = () => {
  return (
    <div className="about-container">
      <div className="about-content">
        <h1>About</h1>
        <p className="subtitle">Give a shape to your designs</p>
        <p className="description">
          About Architros <br />
          Welcome to Architros, <br/>your premier destination for<br/> exceptional
          architectural <br/>designs from around the globe.<br/> Our curated collection<br/>
          features a diverse range of innovative<br/> and sustainable designs,
          crafted <br/>by visionary architects to meet<br/> the highest standards.
        </p>
      </div>
      <div className="about-image">
        <img src={image1} alt="Architros" />
      </div>
    </div>
  );
};

export default About;
