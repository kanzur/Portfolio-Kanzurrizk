import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          {/* Brand Section */}
          <div className="footer-brand">
            <h2 className="footer-logo">Kanzurrizk Rihan</h2>
            <p className="footer-tagline">
              Quality Engineering Intern | Information Technology Undergraduate
            </p>
            <p className="footer-description">
              Final year IT student at SLIIT specializing in MERN Stack development, 
              currently working as Quality Engineering Intern at Wiley. Experience in Java, Python, 
              and modern web technologies with strong leadership background.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="footer-nav">
            <h3 className="footer-title">Quick Links</h3>
            <ul className="footer-links">
              <li>
                <button 
                  onClick={() => scrollToSection('home')}
                  className="footer-link"
                >
                  Home
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('about')}
                  className="footer-link"
                >
                  About
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('achievements')}
                  className="footer-link"
                >
                  Achievements
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('projects')}
                  className="footer-link"
                >
                  Projects
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="footer-link"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Education & Skills */}
          <div className="footer-services">
            <h3 className="footer-title">Expertise</h3>
            <ul className="footer-links">
              <li><span className="footer-link">MERN Stack Development</span></li>
              <li><span className="footer-link">Java Applications</span></li>
              <li><span className="footer-link">Python Programming</span></li>
              <li><span className="footer-link">Mobile Development</span></li>
              <li><span className="footer-link">Database Management</span></li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p className="copyright">
              © {currentYear} Kanzurrizk Rihan. All rights reserved.
            </p>
            <div className="footer-bottom-links">
              <span className="footer-text">Wiley Quality Engineering Intern</span>
              <span className="footer-divider">•</span>
              <span className="footer-text">SLIIT Final Year IT Student</span>
              <span className="footer-divider">•</span>
              <span className="footer-text">MERN Stack Developer</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;