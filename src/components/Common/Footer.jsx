import React from 'react';
import './Footer.css';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Left section */}
        <div className="footer-logo">
          <h2>Portfolio</h2>
          <p>Crafted with passion & precision.</p>
        </div>

        {/* Center section */}
        <div className="footer-links">
          <a href="#home" className="footer-link">Home</a>
          <a href="#projects" className="footer-link">Projects</a>
          <a href="#contact" className="footer-link">Contact</a>
        </div>

        {/* Right section */}
        <div className="footer-socials">
          <a 
            href="https://github.com/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="social-icon"
          >
            <FaGithub />
          </a>
          <a 
            href="https://linkedin.com/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="social-icon"
          >
            <FaLinkedin />
          </a>
          <a 
            href="https://twitter.com/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="social-icon"
          >
            <FaTwitter />
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Mekdes Wale. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
