import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="binary-background">
        <span className="binary-line">01001000 01000001 01000011 01001011</span>
        <span className="binary-line">01001010 01001110 01010101</span>
      </div>
      
      <div className="hero-content">
        <div className="logo-placeholder">
          <div className="ascii-logo">
{`   _   _            _     _ _   _ _   _ 
  | | | | __ _  ___| | __| | \\ | | | | |
  | |_| |/ _\` |/ __| |/ /| |  \\| | | | |
  |  _  | (_| | (__|   < | | |\\  | |_| |
  |_| |_|\\__,_|\\___|_|\\_\\/ |_| \\_|\\___/`}
          </div>
        </div>
        
        <h1 className="hero-title fade-in">
          <span className="title-main">HackJNU 4.0</span>
        </h1>
        
        <div className="hero-subtitle fade-in">
          <p className="subtitle-line">School of Engineering</p>
          <p className="subtitle-line">Jawaharlal Nehru University, New Delhi</p>
          <p className="subtitle-line event-details">30th January 2026 • 2 Day Hackathon</p>
        </div>
        
        <p className="hero-tagline fade-in">The Choice Is Yours</p>
      </div>
    </section>
  );
};

export default Hero;
