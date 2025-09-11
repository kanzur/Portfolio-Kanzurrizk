import { useState } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="navbar-header">
      <nav className="navbar glass">
        <div className="navbar-container">
          {/* Logo */}
          <button 
            onClick={() => scrollToSection('home')} 
            className="navbar-logo interactive"
          >
            <span className="logo-text">Kanzurrizk Rihan</span>
            <span className="logo-subtitle">IT Undergraduate</span>
          </button>

          {/* Desktop Navigation */}
          <div className="navbar-menu">
            <button 
              className="nav-link interactive" 
              onClick={() => scrollToSection('home')}
            >
              Home
            </button>
            <button 
              className="nav-link interactive" 
              onClick={() => scrollToSection('about')}
            >
              About
            </button>
            <button 
              className="nav-link interactive" 
              onClick={() => scrollToSection('achievements')}
            >
              Achievements
            </button>
            <button 
              className="nav-link interactive" 
              onClick={() => scrollToSection('projects')}
            >
              Projects
            </button>
            <button 
              className="nav-link interactive" 
              onClick={() => scrollToSection('contact')}
            >
              Contact
            </button>
          </div>

          {/* Social Links */}
          <div className="navbar-social">
            <a 
              href="https://www.linkedin.com/in/kanzurrizk/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="social-link interactive"
              title="LinkedIn"
            >
              LinkedIn
            </a>
            <a 
              href="https://github.com/kanzur" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="social-link interactive"
              title="GitHub"
            >
              GitHub
            </a>
          </div>

          {/* Hamburger Menu */}
          <button 
            className={`hamburger interactive ${isMobileMenuOpen ? 'active' : ''}`} 
            onClick={toggleMobileMenu}
          >
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`mobile-menu glass ${isMobileMenuOpen ? 'active' : ''}`}>
          <button 
            className="mobile-nav-link interactive" 
            onClick={() => scrollToSection('home')}
          >
            Home
          </button>
          <button 
            className="mobile-nav-link interactive" 
            onClick={() => scrollToSection('about')}
          >
            About
          </button>
          <button 
            className="mobile-nav-link interactive" 
            onClick={() => scrollToSection('achievements')}
          >
            Achievements
          </button>
          <button 
            className="mobile-nav-link interactive" 
            onClick={() => scrollToSection('projects')}
          >
            Projects
          </button>
          <button 
            className="mobile-nav-link interactive" 
            onClick={() => scrollToSection('contact')}
          >
            Contact
          </button>
          
          <div className="mobile-social">
            <a 
              href="https://www.linkedin.com/in/kanzurrizk/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="social-link interactive"
            >
              LinkedIn
            </a>
            <a 
              href="https://github.com/kanzur" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="social-link interactive"
            >
              GitHub
            </a>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div 
        className={`mobile-overlay ${isMobileMenuOpen ? 'active' : ''}`} 
        onClick={toggleMobileMenu}
      ></div>
    </header>
  );
};

export default Navbar;