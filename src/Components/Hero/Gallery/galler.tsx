import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import "./galler.css";
import image1 from "./pics/image1.png";
import image2 from "./pics/image2.png";
import image3 from "./pics/image3.png";
import image4 from "./pics/image4.png";
import image5 from "./pics/image5.png";
import image6 from "./pics/image6.png";
import inputImage from "./pics/image1.png";

const Gallery = () => {
  return (
    <div className="container">
      <h2>Designs You May Like</h2>
      
      <div className="designs-grid">
        <div className="design-card">
          <img src={image1} alt="Design 1" />
          <h3>Design</h3>
          <p>Description of product</p>
          <div className="price-container">
            <b>$156.7</b>
            <button className="cta-btn">More..</button>
          </div>
        </div>
        <div className="design-card">
          <img src={image2} alt="Design 2" />
          <h3>Design</h3>
          <p>Description of product</p>
          <div className="price-container">
            <b>$156.7</b>
            <button className="cta-btn">More..</button>
          </div>
        </div>
        <div className="design-card">
          <img src={image3} alt="Design 3" />
          <h3>Design</h3>
          <p>Description of product</p>
          <div className="price-container">
            <b>$156.7</b>
            <button className="cta-btn">More..</button>
          </div>
        </div>
        <div className="design-card">
          <img src={image1} alt="Design 1" />
          <h3>Design</h3>
          <p>Description of product</p>
          <div className="price-container">
            <b>$156.7</b>
            <button className="cta-btn">More..</button>
          </div>
        </div>
        <div className="design-card">
          <img src={image3} alt="Design 3" />
          <h3>Design</h3>
          <p>Description of product</p>
          <div className="price-container">
            <b>$156.7</b>
            <button className="cta-btn">More..</button>
          </div>
        </div>
        <div className="design-card">
          <img src={image2} alt="Design 2" />
          <h3>Design</h3>
          <p>Description of product</p>
          <div className="price-container">
            <b>$156.7</b>
            <button className="cta-btn">More..</button>
          </div>
        </div>
      </div>
      
      <button className="btn">Get More &rarr;</button>
      
      <div className="get-more">
      <img src={inputImage} alt="Input" className="input-image" />
        <div className="input-container">
          {/* <h2>Get More</h2> */}
          <div className="input-fields">
            <input type="text" placeholder="Input Field" className="input" />
            <input type="text" placeholder="Input Field" className="input" />
            <input type="text" placeholder="Input Field" className="input" />
<button className="btn">Send</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Gallery;
