import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      setScrolled(isScrolled);
      
      // Track active section
      if (location.pathname === '/') {
        const sections = ['home', 'expertise', 'work', 'experience', 'contact'];
        const scrollPosition = window.scrollY + 200;
        
        for (let i = sections.length - 1; i >= 0; i--) {
          const section = document.getElementById(sections[i]);
          if (section) {
            const sectionTop = section.offsetTop;
            if (scrollPosition >= sectionTop) {
              setActiveSection(sections[i]);
              break;
            }
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  const scrollToSection = (e, sectionId) => {
    if (location.pathname === '/') {
      e.preventDefault();
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <span className="logo-text">MekdesWale.</span>
        </Link>
        
        <ul className="nav-menu">
          <li className="nav-item">
            <a 
              href="/#home" 
              className={`nav-link ${activeSection === 'home' ? 'active' : ''}`}
              onClick={(e) => scrollToSection(e, 'home')}
            >
              <span className="link-number">01</span>
              <span className="link-separator">{'//'}</span>
              <span className="link-text">home</span>
            </a>
          </li>
          <li className="nav-item">
            <a 
              href="/#expertise" 
              className={`nav-link ${activeSection === 'expertise' ? 'active' : ''}`}
              onClick={(e) => scrollToSection(e, 'expertise')}
            >
              <span className="link-number">02</span>
              <span className="link-separator">{'//'}</span>
              <span className="link-text">expertise</span>
            </a>
          </li>
          <li className="nav-item">
            <a 
              href="/#work" 
              className={`nav-link ${activeSection === 'work' ? 'active' : ''}`}
              onClick={(e) => scrollToSection(e, 'work')}
            >
              <span className="link-number">03</span>
              <span className="link-separator">{'//'}</span>
              <span className="link-text">work</span>
            </a>
          </li>
          <li className="nav-item">
            <a 
              href="/#experience" 
              className={`nav-link ${activeSection === 'experience' ? 'active' : ''}`}
              onClick={(e) => scrollToSection(e, 'experience')}
            >
              <span className="link-number">04</span>
              <span className="link-separator">{'//'}</span>
              <span className="link-text">experience</span>
            </a>
          </li>
          <li className="nav-item">
            <a 
              href="/#contact" 
              className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`}
              onClick={(e) => scrollToSection(e, 'contact')}
            >
              <span className="link-number">05</span>
              <span className="link-separator">{'//'}</span>
              <span className="link-text">contact</span>
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;