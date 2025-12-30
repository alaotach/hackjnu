import React, { useState } from 'react';
import './PillChoiceModal.css';

const PillChoiceModal = ({ onChoose }) => {
  const [hoveredPill, setHoveredPill] = useState(null);
  const [isClosing, setIsClosing] = useState(false);

  const handleChoice = (choice) => {
    setIsClosing(true);
    setTimeout(() => {
      onChoose(choice);
    }, 800);
  };

  return (
    <div className={`pill-modal-overlay ${isClosing ? 'closing' : ''}`}>
      <div className="pill-modal-content">
        <div className="modal-matrix-bg">
          <span className="matrix-text">01001000 01000001 01000011 01001011</span>
          <span className="matrix-text">01001010 01001110 01010101</span>
        </div>

        <div className="modal-header">
          <h1 className="modal-title">Welcome to the Matrix</h1>
          <p className="modal-subtitle">This is your last chance. After this, there is no turning back.</p>
        </div>

        <div className="modal-pills">
          <div
            className={`modal-pill blue ${hoveredPill === 'red' ? 'faded' : ''}`}
            onMouseEnter={() => setHoveredPill('blue')}
            onMouseLeave={() => setHoveredPill(null)}
            onClick={() => handleChoice('blue')}
          >
            <div className="modal-pill-visual blue-visual">
              <div className="pill-shine"></div>
            </div>
            <h3 className="modal-pill-title">Blue Pill</h3>
            <p className="modal-pill-desc">
              The story ends, you wake up in your bed and believe whatever you want to believe.
            </p>
            <p className="modal-pill-action">View-only mode</p>
          </div>

          <div className="modal-divider">
            <span className="divider-text">Choose</span>
          </div>

          <div
            className={`modal-pill red ${hoveredPill === 'red' ? 'active' : ''}`}
            onMouseEnter={() => setHoveredPill('red')}
            onMouseLeave={() => setHoveredPill(null)}
            onClick={() => handleChoice('red')}
          >
            <div className="modal-pill-visual red-visual">
              <div className="pill-shine"></div>
            </div>
            <h3 className="modal-pill-title">Red Pill</h3>
            <p className="modal-pill-desc">
              You stay in Wonderland, and I show you how deep the rabbit hole goes.
            </p>
            <p className="modal-pill-action">Full access mode</p>
          </div>
        </div>

        <div className="modal-footer">
          <p className="modal-quote">"Remember: all I'm offering is the truth, nothing more."</p>
          <p className="modal-morpheus">— Morpheus</p>
        </div>
      </div>
    </div>
  );
};

export default PillChoiceModal;
