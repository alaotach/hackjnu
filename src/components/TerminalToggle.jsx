import React from 'react';
import { useReality } from '../contexts/RealityContext.jsx';
import './TerminalToggle.css';

const TerminalToggle = () => {
  const { terminalMode, toggleTerminalMode } = useReality();

  return (
    <button 
      className="terminal-toggle" 
      onClick={toggleTerminalMode}
      title={terminalMode ? 'Exit Terminal Mode' : 'Enter Terminal Mode'}
    >
      <span className="terminal-icon">{terminalMode ? '█' : '▣'}</span>
      <span className="terminal-label">{terminalMode ? 'GUI Mode' : 'Terminal Mode'}</span>
    </button>
  );
};

export default TerminalToggle;
