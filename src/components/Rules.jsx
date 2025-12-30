import React from 'react';
import './Rules.css';

const Rules = () => {
  const rules = [
    'Teams of 2-4 members',
    'All projects must be built during the hackathon',
    'Use of open-source libraries is allowed',
    'Projects must align with at least one theme',
    'Code must be original and not plagiarized',
    'All team members must be present during judging',
    'Demos must be completed within 5 minutes',
    'Organizers\' decisions are final'
  ];

  const eligibility = [
    'Undergraduate or Graduate students',
    'Valid student ID required',
    'Age 18 or above',
    'Prior coding experience recommended'
  ];

  return (
    <section className="rules section">
      <div className="binary-divider">
        01010010 01010101 01001100 01000101 01010011
      </div>
      
      <h2 className="section-title">Rules & Eligibility</h2>
      <p className="section-subtitle">// Read carefully before proceeding</p>
      
      <div className="rules-container">
        <div className="rules-column">
          <h3 className="rules-heading">Competition Rules</h3>
          <ul className="rules-list">
            {rules.map((rule, index) => (
              <li key={index} className="rule-item">
                <span className="rule-bullet">{'>'}</span>
                {rule}
              </li>
            ))}
          </ul>
        </div>
        
        <div className="rules-column">
          <h3 className="rules-heading">Eligibility Criteria</h3>
          <ul className="rules-list">
            {eligibility.map((item, index) => (
              <li key={index} className="rule-item">
                <span className="rule-bullet">{'>'}</span>
                {item}
              </li>
            ))}
          </ul>
          
          <div className="rules-note">
            <p className="note-title">Important:</p>
            <p className="note-text">
              Violation of any rules may lead to immediate disqualification. 
              We promote fair play and ethical hacking practices.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Rules;
