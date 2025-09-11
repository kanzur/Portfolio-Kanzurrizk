import { useState, useEffect } from 'react';
import './Projects.css';

const Projects = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const projects = [
    {
      id: 1,
      title: "LearnLoop – Code-Based Skill Sharing & Learning Platform",
      description: "Web-based platform built with Spring Boot and React.js to support code-driven learning and collaboration. Enables users to share coding content, track progress, follow peers, and receive AI-generated learning insights.",
      highlights: ["OAuth 2.0 Security", "AI-Generated Insights", "Real-time Collaboration"],
      technologies: ["Spring Boot", "React.js", "Java", "REST APIs"]
    },
    {
      id: 2,
      title: "SchoolMate - AI-Powered School Management System",
      description: "Intelligent full-stack school management platform developed using MERN Stack, enriched with AI capabilities to streamline academic workflows and enhance administrative efficiency.",
      highlights: ["AI-Powered Analytics", "Full-Stack Architecture", "Admin Dashboard"],
      technologies: ["MERN Stack", "AI Integration", "Node.js", "MongoDB"]
    },
    {
      id: 3,
      title: "Care-One E-Channelling System",
      description: "Robust healthcare application designed for efficient operations. Dynamic software leveraging Java and MySQL Workbench to streamline medical workflows and enhance productivity.",
      highlights: ["Patient Management", "Appointment System", "Database Integration"],
      technologies: ["Java", "MySQL", "JDK", "Swing GUI"]
    },
    {
      id: 4,
      title: "Stock Management System",
      description: "Comprehensive inventory management system developed using MERN stack with complete tracking, API testing, and Kanban board management for efficient workflow.",
      highlights: ["Inventory Tracking", "Kanban Boards", "API Integration"],
      technologies: ["MongoDB", "Express.js", "React", "Node.js"]
    },
    {
      id: 5,
      title: "Continental Tyre Services Management",
      description: "Client-based Android application with comprehensive task CRUD operations, developed with modern mobile UI/UX design principles and real-time data management.",
      highlights: ["Mobile-First Design", "Real-time Updates", "CRUD Operations"],
      technologies: ["Android Studio", "Java", "Kotlin", "SQLite"]
    }
  ];

  // Auto-scroll functionality - 5 seconds, proper looping for 5 cards showing 3
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => {
        // Simple increment with reset to 0 after reaching the end
        return (prevIndex + 1) % (projects.length - 2);
      });
    }, 5000); // 5 seconds per transition

    return () => clearInterval(interval);
  }, [projects.length]);

  const goToPrevious = () => {
    const totalPositions = projects.length - 2; // 3 positions for 5 cards
    setCurrentIndex(currentIndex === 0 ? totalPositions - 1 : currentIndex - 1);
  };

  const goToNext = () => {
    const totalPositions = projects.length - 2; // 3 positions for 5 cards
    setCurrentIndex((currentIndex + 1) % totalPositions);
  };

  return (
    <div className="projects">
      <div className="projects-container">
        <div className="section-header">
          <div className="section-badge">
            Projects
          </div>
          <h1 className="section-title">Featured Work</h1>
          <p className="section-subtitle">
            Discover my latest projects and developments
          </p>
        </div>

        <div className="projects-carousel">
          <button className="carousel-btn carousel-btn-left" onClick={goToPrevious}>
            <span>‹</span>
          </button>
          
          <div className="carousel-container">
            <div 
              className="carousel-track"
              style={{
                transform: `translateX(-${currentIndex * 33.333}%)`
              }}
            >
              {projects.map((project) => (
                <div className="carousel-slide" key={project.id}>
                  <div className="project-card-carousel">
                    <div className="card-header">
                      <div className="project-number">Project {String(project.id).padStart(2, '0')}</div>
                    </div>
                    
                    <div className="card-content">
                      <h3 className="project-title">{project.title}</h3>
                      <p className="project-description">{project.description}</p>
                      
                      <div className="project-highlights">
                        {project.highlights.slice(0, 2).map((highlight, index) => (
                          <span key={index} className="highlight-tag">{highlight}</span>
                        ))}
                      </div>
                      
                      <div className="project-tech">
                        {project.technologies.slice(0, 3).map((tech, index) => (
                          <span key={index} className="tech-tag">{tech}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <button className="carousel-btn carousel-btn-right" onClick={goToNext}>
            <span>›</span>
          </button>
        </div>

        <div className="carousel-indicators">
          {Array.from({ length: projects.length - 2 }, (_, index) => (
            <button
              key={index}
              className={`indicator ${index === currentIndex ? 'active' : ''}`}
              onClick={() => setCurrentIndex(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
