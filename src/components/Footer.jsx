import React, { useState } from 'react';
import './Footer.css';
import { useReality } from '../contexts/RealityContext.jsx';

const Footer = () => {
  const { reality, switchReality, hasChosen } = useReality();
  const [showConfirm, setShowConfirm] = useState(false);

  const handleSwitch = () => {
    if (showConfirm) {
      switchReality();
      setShowConfirm(false);
    } else {
      setShowConfirm(true);
      setTimeout(() => setShowConfirm(false), 5000);
    }
  };

  return (
    <footer className="footer">
      <div className="binary-divider">
        01000101 01001110 01000100
      </div>
      
      <div className="footer-content">
        {hasChosen && (
          <div className="reality-status">
            <span className="reality-indicator">
              Current Reality: <strong className={reality === 'red' ? 'red-pill-text' : 'blue-pill-text'}>
                {reality === 'red' ? 'RED PILL' : 'BLUE PILL'}
              </strong>
            </span>
            <button 
              className={`switch-reality-btn ${showConfirm ? 'confirm-state' : ''}`}
              onClick={handleSwitch}
            >
              {showConfirm ? '⚠ Confirm Switch?' : '⇄ Switch Reality'}
            </button>
          </div>
        )}
        
        <p className="footer-year">© 2026 HackJNU 4.0</p>
        <p className="footer-org">School of Engineering, JNU</p>
        <p className="footer-quote">"Remember: There is no turning back."</p>
      </div>
      
      <div className="footer-binary">
        01010100 01101000 01100001 01101110 01101011 00100000 01111001 01101111 01110101
      </div>
    </footer>
  );
};

export default Footer;
