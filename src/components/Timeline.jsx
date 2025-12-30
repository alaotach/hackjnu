import React from 'react';
import './Timeline.css';

const Timeline = () => {
  const day1Events = [
    { time: '09:00 AM', event: 'Registration & Check-in', description: 'Welcome to the matrix' },
    { time: '10:00 AM', event: 'Opening Ceremony', description: 'Official kickoff' },
    { time: '11:00 AM', event: 'Hacking Begins', description: 'Let the code flow' },
    { time: '01:00 PM', event: 'Lunch Break', description: 'Refuel and network' },
    { time: '03:00 PM', event: 'Mentor Sessions', description: 'Get expert guidance' },
    { time: '08:00 PM', event: 'Dinner', description: 'Evening refresh' }
  ];

  const day2Events = [
    { time: '08:00 AM', event: 'Breakfast', description: 'Morning energy boost' },
    { time: '11:00 AM', event: 'Hacking Ends', description: 'Final commits' },
    { time: '12:00 PM', event: 'Project Submissions', description: 'Deploy your solutions' },
    { time: '02:00 PM', event: 'Presentations', description: 'Showcase your work' },
    { time: '05:00 PM', event: 'Prize Distribution', description: 'Winners announced' },
    { time: '06:00 PM', event: 'Closing Ceremony', description: 'Until next time' }
  ];

  return (
    <section className="timeline section">
      <div className="binary-divider"></div>
      
      <h2 className="section-title">Event Timeline</h2>
      <p className="section-subtitle">// 48-hour journey mapped</p>
      
      <div className="timeline-container">
        <div className="timeline-column">
          <h3 className="timeline-day-heading">Day 1</h3>
          {day1Events.map((item, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-content">
                <span className="timeline-time">{item.time}</span>
                <h3 className="timeline-event">{item.event}</h3>
                <p className="timeline-desc">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="timeline-column">
          <h3 className="timeline-day-heading">Day 2</h3>
          {day2Events.map((item, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-content">
                <span className="timeline-time">{item.time}</span>
                <h3 className="timeline-event">{item.event}</h3>
                <p className="timeline-desc">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;
