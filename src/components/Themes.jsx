import React from 'react';
import './Themes.css';

const Themes = () => {
  const themes = [
    {
      title: 'AI & Machine Learning',
      desc: 'Intelligent systems, neural networks, predictive models'
    },
    {
      title: 'Web3 & Blockchain',
      desc: 'Decentralized apps, smart contracts, crypto solutions'
    },
    {
      title: 'Healthcare Tech',
      desc: 'Medical innovations, health monitoring, telemedicine'
    },
    {
      title: 'Sustainability',
      desc: 'Climate solutions, renewable energy, green tech'
    },
    {
      title: 'Education Tech',
      desc: 'Learning platforms, EdTech tools, skill development'
    },
    {
      title: 'Open Innovation',
      desc: 'Build anything that solves real problems'
    }
  ];

  return (
    <section className="themes section">
      <div className="binary-divider">
        01010100 01001000 01000101 01001101 01000101 01010011
      </div>
      
      <h2 className="section-title">Hackathon Themes</h2>
      <p className="section-subtitle">// Choose your path</p>
      
      <div className="themes-grid">
        {themes.map((theme, index) => (
          <div key={index} className="theme-card">
            <div className="theme-number">0{index + 1}</div>
            <h3 className="theme-title">{theme.title}</h3>
            <p className="theme-desc">{theme.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Themes;
