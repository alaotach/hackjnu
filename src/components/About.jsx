import React from 'react';
import './About.css';

const About = () => {
  return (
    <section className="about section">
      <div className="binary-divider">
        01000001 01000010 01001111 01010101 01010100
      </div>
      
      <h2 className="section-title">About HackJNU 4.0</h2>
      <p className="section-subtitle">// Initializing connection...</p>
      
      <div className="about-content">
        <p className="about-text">
          HackJNU 4.0 is a 2-day innovation marathon bringing together the brightest minds 
          from across the nation. Organized by the School of Engineering, Jawaharlal Nehru University, 
          this hackathon challenges participants to push boundaries, break conventions, and create 
          solutions that matter.
        </p>
        
        <p className="about-text">
          This isn't just another coding competition. It's a convergence of ideas, technology, 
          and determination. You'll collaborate with fellow hackers, learn from industry experts, 
          and build projects that could shape tomorrow.
        </p>
        
        <div className="about-stats">
          <div className="stat-item">
            <span className="stat-value">48</span>
            <span className="stat-label">Hours</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">500+</span>
            <span className="stat-label">Participants</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">100+</span>
            <span className="stat-label">Projects</span>
          </div>
        </div>
        
        <div className="terminal-box">
          <p className="terminal-line">$ ./initialize_hackathon</p>
          <p className="terminal-line">Loading resources...</p>
          <p className="terminal-line">Connecting developers...</p>
          <p className="terminal-line terminal-success">✓ System ready. Welcome to HackJNU 4.0</p>
        </div>
      </div>
    </section>
  );
};

export default About;
