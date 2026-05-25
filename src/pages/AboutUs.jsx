import React from 'react';
import './AboutUs.css';

const AboutUs = () => {
  return (
    <div className="about-page animate-fade-in">
      <div className="about-hero">
        <h1 className="serif-font">Our Philosophy</h1>
        <p>DecoTable was born from a simple idea: the table is the center of the home. It is where stories are told, memories are made, and aesthetics are truly lived.</p>
      </div>

      <div className="about-images">
        <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80" alt="Dining table details" className="img-large" />
        <img src="https://images.unsplash.com/photo-1549488344-c116c49c7161?w=400&q=80" alt="Ceramics" className="img-small" />
      </div>

      <div className="about-content">
        <div className="about-text-block">
          <h2 className="serif-font">Design & Utility</h2>
          <p>We believe that everyday objects should bring joy. Our curation focuses on minimal forms, organic textures, and materials that age beautifully with use. Every spoon, plate, and glass has been selected to harmonize perfectly with the rest of your tablescape.</p>
        </div>
        
        <div className="about-text-block">
          <h2 className="serif-font">The Visualizer</h2>
          <p>To help you curate your perfect space, we built the Customization Engine. Instead of guessing how pieces fit together, you can now drag, drop, and visualize your entire setting before bringing it into your home.</p>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
