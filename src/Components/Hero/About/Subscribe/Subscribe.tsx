import React from 'react';
import './Subscribe.css'; 
const ArchitectureScreen = () => {
  return (
    <div className="architecture-container">
      <div className="content">
        <h1><span className="red-A">/\</span>RCHITECTURE</h1>
        <div className="input-container">
          <input type="text" placeholder="Input Field" className="input-field" />
          <button className="learn-more-btn">Subscribe &rarr;</button>
        </div>
      </div>
    </div>
  );
};
export default ArchitectureScreen;