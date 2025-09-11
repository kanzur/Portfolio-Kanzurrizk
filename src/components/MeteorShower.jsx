import React, { useEffect, useRef } from 'react';
import './MeteorShower.css';

const MeteorShower = () => {
  const containerRef = useRef(null);

  const createMeteor = () => {
    if (!containerRef.current) return;

    const meteor = document.createElement('div');
    meteor.className = 'meteor';
    
    // Start from top-right corner area
    const startX = window.innerWidth * (0.85 + Math.random() * 0.15);
    const startY = -30;
    
    // End at bottom-left corner area
    const endX = window.innerWidth * (0.0 + Math.random() * 0.15);
    const endY = window.innerHeight + 30;
    
    meteor.style.left = startX + 'px';
    meteor.style.top = startY + 'px';
    
    containerRef.current.appendChild(meteor);
    
    // Very slow animation - exactly 3-4 seconds
    const duration = 3000 + Math.random() * 1000; // 3-4 seconds
    
    meteor.animate([
      { 
        transform: `translate(0, 0)`,
        opacity: 0
      },
      { 
        transform: `translate(0, 0)`,
        opacity: 1
      },
      { 
        transform: `translate(${endX - startX}px, ${endY - startY}px)`,
        opacity: 1
      },
      { 
        transform: `translate(${endX - startX}px, ${endY - startY}px)`,
        opacity: 0
      }
    ], {
      duration: duration,
      easing: 'linear' // Constant speed
    }).addEventListener('finish', () => {
      if (meteor.parentNode) {
        meteor.parentNode.removeChild(meteor);
      }
    });
  };

  useEffect(() => {
    let currentPhase = 0;
    let phaseStartTime = Date.now();

    const phases = [
      { duration: 2000, meteors: 1 },  // First 2 seconds: 1 meteor
      { duration: 5000, meteors: 3 },  // Next 5 seconds: 3 meteors
      { duration: 7000, meteors: 2 },  // Next 7 seconds: 2 meteors
      { duration: 5000, meteors: 0 }   // Next 5 seconds: nothing
    ];

    const interval = setInterval(() => {
      const currentTime = Date.now();
      const elapsedTime = currentTime - phaseStartTime;
      
      // Check if current phase is complete
      if (elapsedTime >= phases[currentPhase].duration) {
        currentPhase = (currentPhase + 1) % phases.length;
        phaseStartTime = currentTime;
      }
      
      // Create meteors based on current phase
      const meteorsToCreate = phases[currentPhase].meteors;
      for (let i = 0; i < meteorsToCreate; i++) {
        // Add slight delay between meteors in same phase
        setTimeout(() => createMeteor(), i * 200);
      }
    }, 1000); // Check every second

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="meteor-shower" ref={containerRef}>
      <div className="stars"></div>
    </div>
  );
};

export default MeteorShower;
