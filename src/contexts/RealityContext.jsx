import React, { createContext, useContext, useState, useEffect } from 'react';

const RealityContext = createContext();

export const useReality = () => {
  const context = useContext(RealityContext);
  if (!context) {
    throw new Error('useReality must be used within RealityProvider');
  }
  return context;
};

export const RealityProvider = ({ children }) => {
  const [hasChosen, setHasChosen] = useState(false);
  const [reality, setReality] = useState(null); // 'red' or 'blue'
  const [terminalMode, setTerminalMode] = useState(false);

  useEffect(() => {
    // Check if user has already chosen
    const savedReality = localStorage.getItem('hackjnu_reality');
    const savedTerminal = localStorage.getItem('hackjnu_terminal') === 'true';
    
    if (savedReality) {
      setReality(savedReality);
      setHasChosen(true);
    }
    
    setTerminalMode(savedTerminal);
  }, []);

  const chooseReality = (choice) => {
    setReality(choice);
    setHasChosen(true);
    localStorage.setItem('hackjnu_reality', choice);
  };

  const switchReality = () => {
    const newReality = reality === 'red' ? 'blue' : 'red';
    setReality(newReality);
    localStorage.setItem('hackjnu_reality', newReality);
  };

  const toggleTerminalMode = () => {
    const newMode = !terminalMode;
    setTerminalMode(newMode);
    localStorage.setItem('hackjnu_terminal', newMode);
  };

  const resetChoice = () => {
    setHasChosen(false);
    setReality(null);
    localStorage.removeItem('hackjnu_reality');
  };

  return (
    <RealityContext.Provider
      value={{
        hasChosen,
        reality,
        terminalMode,
        chooseReality,
        switchReality,
        toggleTerminalMode,
        resetChoice,
      }}
    >
      {children}
    </RealityContext.Provider>
  );
};
