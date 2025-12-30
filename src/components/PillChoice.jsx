import React, { useState } from 'react';
import './PillChoice.css';

const PillChoice = () => {
  const [hoveredPill, setHoveredPill] = useState(null);

  return (
    <section className="pill-choice">
      <div className="binary-divider">
        01010100 01001000 01000101 00100000 01000011 01001000 01001111 01001001 01000011 01000101
      </div>
      
      <div className="pills-container">
        <div 
          className={`pill blue-pill ${hoveredPill === 'red' ? 'faded' : ''}`}
          onMouseEnter={() => setHoveredPill('blue')}
          onMouseLeave={() => setHoveredPill(null)}
        >
          <div className="pill-visual blue"></div>
          <p className="pill-text">Stay in your comfort zone</p>
        </div>
        
        <div className="pills-divider">or</div>
        
        <div 
          className={`pill red-pill ${hoveredPill === 'red' ? 'active' : ''}`}
          onMouseEnter={() => setHoveredPill('red')}
          onMouseLeave={() => setHoveredPill(null)}
        >
          <div className="pill-visual red"></div>
          <p className="pill-text">Join HackJNU 4.0</p>
        </div>
      </div>
      
      <div className="matrix-quote">
        <p className="quote-text">"All I'm offering is the truth. Nothing more."</p>
      </div>
    </section>
  );
};

export default PillChoice;
