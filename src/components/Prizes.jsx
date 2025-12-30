import React from 'react';
import './Prizes.css';

const Prizes = () => {
  const prizes = [
    { place: '1st', amount: '₹50000', reward: 'Winner Trophy + Goodies' },
    { place: '2nd', amount: '₹30000', reward: 'Runner-up Trophy + Goodies' },
    { place: '3rd', amount: '₹20000', reward: 'Trophy + Goodies' }
  ];

  return (
    <section className="prizes section">
      <div className="binary-divider"></div>
      
      <h2 className="section-title">Prizes & Rewards</h2>
      <p className="section-subtitle">// Worth the effort</p>
      
      <div className="prizes-grid">
        {prizes.map((prize, index) => (
          <div key={index} className={`prize-card prize-${index + 1}`}>
            <div className="prize-place">{prize.place}</div>
            <div className="prize-amount">{prize.amount}</div>
            <div className="prize-reward">{prize.reward}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Prizes;
