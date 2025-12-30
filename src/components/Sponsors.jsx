import React from 'react';
import './Sponsors.css';

const Sponsors = () => {
  const sponsors = [
    { name: 'TechCorp', tier: 'Platinum' },
    { name: 'InnovateLabs', tier: 'Platinum' },
    { name: 'CodeFusion', tier: 'Gold' },
    { name: 'DataStream', tier: 'Gold' },
    { name: 'CloudNine', tier: 'Silver' },
    { name: 'DevTools', tier: 'Silver' }
  ];

  return (
    <section className="sponsors section">
      <div className="binary-divider">
        01010011 01010000 01001111 01001110 01010011 01001111 01010010 01010011
      </div>
      
      <h2 className="section-title">Sponsors & Partners</h2>
      <p className="section-subtitle">// Powered by industry leaders</p>
      
      <div className="sponsors-grid">
        {sponsors.map((sponsor, index) => (
          <div key={index} className="sponsor-card">
            <div className="sponsor-logo-placeholder">
              <span className="sponsor-logo-text">{sponsor.name}</span>
            </div>
            <div className="sponsor-tier">{sponsor.tier}</div>
          </div>
        ))}
      </div>
      
      <div className="sponsor-cta">
        <p className="cta-text">Interested in sponsoring HackJNU 4.0?</p>
        <p className="cta-email">Contact: sponsors@hackjnu.in</p>
      </div>
    </section>
  );
};

export default Sponsors;
