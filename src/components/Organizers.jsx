import React from 'react';
import './Organizers.css';

const Organizers = () => {
  const coordinators = [
    { name: 'Dr. Sarah Mitchell', role: 'Faculty Coordinator', dept: 'Computer Science' },
    { name: 'Prof. Rajesh Kumar', role: 'Faculty Coordinator', dept: 'Electronics' },
    { name: 'Arjun Sharma', role: 'Student Lead', dept: 'CSE, Final Year' },
    { name: 'Priya Verma', role: 'Technical Head', dept: 'IT, Final Year' },
    { name: 'Karan Singh', role: 'Logistics Head', dept: 'ECE, Third Year' },
    { name: 'Neha Gupta', role: 'Design Lead', dept: 'CSE, Third Year' }
  ];

  return (
    <section className="organizers section">
      <div className="binary-divider">
        01010100 01000101 01000001 01001101
      </div>
      
      <h2 className="section-title">Organizers & Coordinators</h2>
      <p className="section-subtitle">// The team behind HackJNU 4.0</p>
      
      <div className="organizers-grid">
        {coordinators.map((person, index) => (
          <div key={index} className="organizer-card">
            <div className="organizer-info">
              <div className="organizer-name">{person.name}</div>
              <div className="organizer-role">{person.role}</div>
              <div className="organizer-dept">{person.dept}</div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="organizing-body">
        <p className="body-text">Organized by</p>
        <h3 className="body-name">School of Engineering</h3>
        <p className="body-location">Jawaharlal Nehru University, New Delhi</p>
      </div>
    </section>
  );
};

export default Organizers;
