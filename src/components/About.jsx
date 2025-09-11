import { useState } from 'react';
import './About.css';

const About = () => {
  const [expandedCard, setExpandedCard] = useState(null);

  const skills = {
    programming: [
      { name: 'JavaScript', level: 90, icon: 'JS' },
      { name: 'Java', level: 85, icon: 'Java' },
      { name: 'Python', level: 80, icon: 'Py' },
      { name: 'C++', level: 75, icon: 'C++' },
      { name: 'SQL', level: 85, icon: 'SQL' }
    ],
    web: [
      { name: 'React', level: 90, icon: 'React' },
      { name: 'Node.js', level: 85, icon: 'Node' },
      { name: 'Express.js', level: 80, icon: 'Express' },
      { name: 'MongoDB', level: 80, icon: 'Mongo' },
      { name: 'HTML/CSS', level: 95, icon: 'Web' }
    ],
    tools: [
      { name: 'Git & GitHub', level: 90, icon: 'Git' },
      { name: 'Postman', level: 85, icon: 'API' },
      { name: 'Jira', level: 80, icon: 'Jira' },
      { name: 'Android Studio', level: 75, icon: 'Android' }
    ]
  };

  const languages = [
    { name: 'English', level: 'Professional', flag: '🇬🇧', description: 'Business fluent' },
    { name: 'Sinhala', level: 'Native', flag: '🇱🇰', description: 'Mother tongue' },
    { name: 'Tamil', level: 'Native', flag: '🇱🇰', description: 'Mother tongue' },
    { name: 'Arabic', level: 'Elementary', flag: '🇸🇦', description: 'Basic conversation' }
  ];

  const experience = [
    {
      id: 1,
      title: 'Quality Engineering Intern',
      organization: 'Wiley',
      duration: 'Jan 2025 - Present · 9 mos',
      location: 'Sri Lanka · Hybrid',
      mode: 'Internship',
      description: 'Working as a Quality Engineering Intern focusing on software testing and quality assurance processes.',
      expandedContent: `As a Quality Engineering Intern at Wiley, I am responsible for:
      • Conducting comprehensive software testing across multiple platforms
      • Developing and executing test cases for web and mobile applications
      • Collaborating with development teams to identify and resolve issues
      • Participating in agile development processes and sprint planning
      • Contributing to the improvement of quality assurance workflows`
    }
  ];

  const handleExpandCard = (cardId, section) => {
    setExpandedCard({ id: cardId, section });
  };

  const handleClosePopup = () => {
    setExpandedCard(null);
  };

  const renderCard = (item, section) => {
    const hasExpandedContent = item.expandedContent && item.expandedContent.length > item.description.length;
    
    return (
      <div key={item.id} className="experience-card">
        <div className="experience-header">
          <div className="experience-left">
            <div className="card-organization">{item.organization}</div>
            <div className="card-duration">{item.duration}</div>
            {item.location && <div className="card-location">{item.location}</div>}
          </div>
          <div className="experience-right">
            <h3 className="card-title">{item.title}</h3>
          </div>
        </div>
        <div className="card-content">
          <p className="card-description">{item.description}</p>
          {hasExpandedContent && (
            <button 
              className="show-more-btn"
              onClick={() => handleExpandCard(item.id, section)}
            >
              Show More Details
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="about">
      {/* Animated shapes */}
      <div className="floating-shapes">
        <div className="shape shape-square"></div>
        <div className="shape shape-triangle"></div>
        <div className="shape shape-rectangle"></div>
        <div className="shape shape-square shape-small"></div>
        <div className="shape shape-triangle shape-medium"></div>
        <div className="shape shape-rectangle shape-large"></div>
      </div>
      
      <div className="about-container">
        <div className="section-header">
          <div className="section-badge">
            <span className="badge-text">Get to know me</span>
          </div>
          <h1 className="section-title">About Me</h1>
          <p className="section-subtitle">
            Passionate IT professional combining technical expertise with leadership experience
          </p>
        </div>
        
        <div className="about-grid">
          <div className="about-main">
            <div className="about-story">
              <div className="story-content">
                <div className="story-section">
                  
                  <p>
                    I'm currently a final year Information Technology undergraduate at <span className="highlight-text">SLIIT</span>, 
                    while working as a Quality Engineering 
                    Intern at <span className="highlight-text">Wiley</span>. My role involves 
                    Software Quality Engineering, contributing to robust 
                    software solutions.
                  </p>
                </div>

                <div className="story-section">
                  <h3>Professional Journey</h3>
                  <p>
                    My academic journey has been enriched by hands-on experience through various 
                    client-based projects, utilizing modern technologies including MongoDB, Express.js, 
                    React, Node.js, Java, and Python. I leverage development tools like Postman and 
                    Jira for efficient project management and collaboration.
                  </p>
                </div>

                <div className="story-section">
                  <h3>Leadership & Community</h3>
                  <p>
                    Beyond academics, I actively contribute to the tech community as the Secretary 
                    of IEEE Computer Society at SLIIT (Aug 2023 - Feb 2025). I've organized events, 
                    led editorial teams, managed sponsorship agreements, and served as Event 
                    Chairperson for SLIITXtreme 3.0 and Editorial Team Lead for CyberShield 3.0.
                  </p>
                </div>

                <div className="story-section">
                  <h3>Vision & Goals</h3>
                  <p>
                    I'm dedicated to lifelong learning and professional development in Information 
                    Technology, driven by my enthusiasm for technology's transformative potential. 
                    I'm eager to connect with professionals who share my passion and explore 
                    opportunities to contribute meaningfully to innovative projects.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Experience Section */}
        <div className="experience-section">
          <h2>WORK EXPERIENCE</h2>
          <div className="experience-grid">
            {experience.map((item) => renderCard(item, 'experience'))}
          </div>
        </div>
        
        <div className="education-timeline">
          <h2>Education Journey</h2>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-marker">
                <span className="marker-icon">University</span>
              </div>
              <div className="timeline-content">
                <div className="timeline-header">
                  <h3>Sri Lanka Institute of Information Technology (SLIIT)</h3>
                  <span className="timeline-date">Oct 2022 - Present</span>
                </div>
                <p className="timeline-degree">BSc. (Hon's) Information Technology</p>
                <p className="timeline-status">Final Year Undergraduate</p>
                <div className="timeline-activities">
                  <span className="activity-tag">Secretary of IEEE Computer Society at SLIIT (23/24)</span>
                  <span className="activity-tag">Program Team member of Unravel 2.0</span>
                  <span className="activity-tag">Editorial Lead of CyberShield 3.0</span>
                  <span className="activity-tag">Event Chairperson of SLIITXtreme 3.0</span>
                </div>
              </div>
            </div>
            
            <div className="timeline-item">
              <div className="timeline-marker">
                <span className="marker-icon">School</span>
              </div>
              <div className="timeline-content">
                <div className="timeline-header">
                  <h3>Zahira College</h3>
                  <span className="timeline-date">Mar 2008 - Feb 2022</span>
                </div>
                <p className="timeline-degree">GCE O/L & A/L - Physical Science</p>
                <div className="timeline-activities">
                  <span className="activity-tag">Member of Science Society (2019-22)</span>
                  <span className="activity-tag">Member of Computer Society (2019-22) </span>
                  <span className="activity-tag">Member of Islamic Society (2014-18)</span>
                  <span className="activity-tag">Member of Environment Society (2014-16)</span>
                  <span className="activity-tag">Member of College Choir Team (Lead Chorister) (2014-17)</span>
                  
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="skills-section">
          <h2>Technical Expertise</h2>
          <div className="skills-grid">
            <div className="skill-category-button">
              <h3>Programming Languages</h3>
              <div className="skill-tags">
                {skills.programming.map((skill, index) => (
                  <span key={index} className="skill-tag">
                    <span className="skill-icon">{skill.icon}</span>
                    <span className="skill-name">{skill.name}</span>
                  </span>
                ))}
              </div>
            </div>
            
            <div className="skill-category-button">
              <h3>Web Technologies</h3>
              <div className="skill-tags">
                {skills.web.map((skill, index) => (
                  <span key={index} className="skill-tag">
                    <span className="skill-icon">{skill.icon}</span>
                    <span className="skill-name">{skill.name}</span>
                  </span>
                ))}
              </div>
            </div>
            
            <div className="skill-category-button">
              <h3>Development Tools</h3>
              <div className="skill-tags">
                {skills.tools.map((skill, index) => (
                  <span key={index} className="skill-tag">
                    <span className="skill-icon">{skill.icon}</span>
                    <span className="skill-name">{skill.name}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        <div className="languages-section">
          <h2>Languages I Speak</h2>
          <div className="languages-row">
            {languages.map((language, index) => (
              <div key={index} className="language-item-simple">
                <div className="language-flag-simple">
                  <span className="flag-emoji-simple">{language.flag}</span>
                </div>
                <h3 className="language-name-simple">{language.name}</h3>
                <span className={`proficiency-badge-simple ${language.level.toLowerCase()}`}>
                  {language.level}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Popup Modal for expanded content */}
      {expandedCard && (
        <div className="popup-overlay" onClick={handleClosePopup}>
          <div className="popup-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={handleClosePopup}>×</button>
            <div className="popup-body">
              {(() => {
                let item;
                if (expandedCard.section === 'experience') {
                  item = experience.find(exp => exp.id === expandedCard.id);
                }
                
                if (!item) return null;
                
                return (
                  <>
                    <div className="popup-header">
                      <span className="popup-type">{item.type}</span>
                      <h3 className="popup-title">{item.title}</h3>
                      <div className="popup-organization">{item.organization}</div>
                      <div className="popup-duration">{item.duration}</div>
                      {item.location && <div className="popup-location">{item.location}</div>}
                      {item.mode && <div className="popup-mode">{item.mode}</div>}
                    </div>
                    <div className="popup-description">
                      <p>{item.expandedContent}</p>
                    </div>
                  </>
                );
              })()}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default About;