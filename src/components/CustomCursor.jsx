import { useEffect, useState } from 'react';
import './CustomCursor.css';

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [trail, setTrail] = useState([]);

  useEffect(() => {
    const updatePosition = (e) => {
      const newPosition = { x: e.clientX, y: e.clientY };
      setPosition(newPosition);
      
      // Create trail effect with technology particles
      setTrail(prevTrail => [
        ...prevTrail.slice(-15), // Keep last 15 positions for trail
        { ...newPosition, id: Date.now() + Math.random() }
      ]);
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    const handleMouseEnter = (e) => {
      if (e.target.matches('a, button, input, textarea, .interactive')) {
        setIsHovering(true);
      }
    };

    const handleMouseLeave = (e) => {
      if (e.target.matches('a, button, input, textarea, .interactive')) {
        setIsHovering(false);
      }
    };

    document.addEventListener('mousemove', updatePosition);
    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseover', handleMouseEnter);
    document.addEventListener('mouseout', handleMouseLeave);

    return () => {
      document.removeEventListener('mousemove', updatePosition);
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseover', handleMouseEnter);
      document.removeEventListener('mouseout', handleMouseLeave);
    };
  }, []);

  return (
    <div className="cursor-container">
      {/* Technology Grid Background */}
      <div 
        className="tech-grid"
        style={{ left: position.x - 50, top: position.y - 50 }}
      />
      
      {/* Circuit Board Pattern */}
      <div 
        className="circuit-pattern"
        style={{ left: position.x - 75, top: position.y - 75 }}
      />
      
      {/* Data Flow Animation */}
      {trail.map((pos, index) => (
        <div
          key={pos.id}
          className="data-particle"
          style={{
            left: pos.x - 2,
            top: pos.y - 2,
            opacity: (index / trail.length) * 0.8,
            transform: `scale(${(index / trail.length) * 0.8 + 0.2})`
          }}
        />
      ))}
      
      {/* Main Cursor - Technology Themed */}
      <div 
        className={`tech-cursor ${isHovering ? 'hovering' : ''} ${isClicking ? 'clicking' : ''}`}
        style={{ left: position.x - 8, top: position.y - 8 }}
      />
    </div>
  );
};

export default CustomCursor;