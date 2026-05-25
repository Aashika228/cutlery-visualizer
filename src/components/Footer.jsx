import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>DecoTable</h3>
          <p>Visualize your perfect dining experience with our interactive cutlery setup.</p>
        </div>
        <div className="footer-section">
          <h3>Links</h3>
          <a href="/about">About Us</a>
          <a href="/explore">Explore Designs</a>
          <a href="/customization">Start Customizing</a>
        </div>
        <div className="footer-section">
          <h3>Support</h3>
          <a href="/faq">FAQ</a>
          <a href="/contact">Contact</a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} DecoTable. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
