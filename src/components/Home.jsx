import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <div className="hero-background-effects">
        <div className="gradient-orb gradient-orb-1"></div>
        <div className="gradient-orb gradient-orb-2"></div>
      </div>
      
      <div className="hero-section">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-text">Welcome to my portfolio</span>
          </div>
          
          <h1 className="hero-title">
            <span className="title-line">I'm <span className="name-highlight">Kanzurrizk Rihan</span></span>
            <span className="title-subtitle">Quality Engineering Intern | IT Undergraduate</span>
          </h1>
          
          <p className="hero-description">
            Passionate about creating innovative solutions through technology. Currently working as a 
            Quality Engineering Intern at <span className="company-highlight">Wiley</span> while pursuing my 
            final year IT studies at <span className="company-highlight">SLIIT</span>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;