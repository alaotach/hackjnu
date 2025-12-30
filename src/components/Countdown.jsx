import React, { useState, useEffect } from 'react';
import './Countdown.css';

const Countdown = () => {
  const targetDate = new Date('2026-01-30T09:00:00').getTime();
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance < 0) {
        setIsLive(true);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  const formatNumber = (num) => String(num).padStart(2, '0');

  if (isLive) {
    return (
      <section className="countdown section">
        <div className="binary-divider">
          01001100 01001001 01010110 01000101
        </div>
        
        <div className="countdown-container">
          <div className="live-banner">
            <div className="live-dot"></div>
            <h2 className="live-title">⚡ HACKING LIVE</h2>
            <div className="live-dot"></div>
          </div>
          <p className="live-subtitle">The hackathon is currently in progress</p>
          <div className="live-message">
            <p className="terminal-line">$ ./check_status</p>
            <p className="terminal-line success">✓ Event is LIVE</p>
            <p className="terminal-line">✓ Participants are building</p>
            <p className="terminal-line">✓ Mentors are available</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="countdown section">
      <div className="binary-divider">
        01010100 01001001 01001101 01000101
      </div>
      
      <div className="countdown-container">
        <h2 className="section-title">System Initialization</h2>
        <p className="section-subtitle">// Time until HackJNU 4.0 begins</p>
        
        <div className="countdown-display">
          <div className="time-unit">
            <span className="time-value">{formatNumber(timeLeft.days)}</span>
            <span className="time-label">DAYS</span>
          </div>
          <span className="time-separator">:</span>
          <div className="time-unit">
            <span className="time-value">{formatNumber(timeLeft.hours)}</span>
            <span className="time-label">HOURS</span>
          </div>
          <span className="time-separator">:</span>
          <div className="time-unit">
            <span className="time-value">{formatNumber(timeLeft.minutes)}</span>
            <span className="time-label">MINUTES</span>
          </div>
          <span className="time-separator">:</span>
          <div className="time-unit">
            <span className="time-value">{formatNumber(timeLeft.seconds)}</span>
            <span className="time-label">SECONDS</span>
          </div>
          <span className="cursor-blink">_</span>
        </div>
      </div>
    </section>
  );
};

export default Countdown;
