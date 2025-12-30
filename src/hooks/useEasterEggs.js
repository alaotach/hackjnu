import { useEffect, useState } from 'react';

const useEasterEggs = () => {
  const [konamiActivated, setKonamiActivated] = useState(false);
  const [scrollDepth, setScrollDepth] = useState(0);
  const [secretMessages, setSecretMessages] = useState([]);

  // Konami Code: ↑↑↓↓←→←→BA
  useEffect(() => {
    const konamiCode = [
      'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
      'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
      'b', 'a'
    ];
    let konamiIndex = 0;

    const handleKeyDown = (e) => {
      const key = e.key.toLowerCase();
      if (key === konamiCode[konamiIndex].toLowerCase()) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
          setKonamiActivated(true);
          console.log('%c🔓 Konami Code Activated!', 'color: #00ff64; font-size: 20px; font-weight: bold;');
          console.log('%cYou have unlocked the Matrix. Welcome, Neo.', 'color: #00ff64; font-size: 14px;');
          konamiIndex = 0;
        }
      } else {
        konamiIndex = 0;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Scroll depth tracking for hidden messages
  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollTop = window.scrollY;
      const depth = (scrollTop / (documentHeight - windowHeight)) * 100;
      
      setScrollDepth(depth);

      // Unlock messages at different depths
      if (depth > 25 && !secretMessages.includes('25%')) {
        setSecretMessages(prev => [...prev, '25%']);
        console.log('%c🔮 The Matrix has you...', 'color: #00ff64; font-style: italic;');
      }
      if (depth > 50 && !secretMessages.includes('50%')) {
        setSecretMessages(prev => [...prev, '50%']);
        console.log('%c🔮 Follow the white rabbit.', 'color: #00ff64; font-style: italic;');
      }
      if (depth > 75 && !secretMessages.includes('75%')) {
        setSecretMessages(prev => [...prev, '75%']);
        console.log('%c🔮 Knock, knock, Neo.', 'color: #00ff64; font-style: italic;');
      }
      if (depth > 99 && !secretMessages.includes('100%')) {
        setSecretMessages(prev => [...prev, '100%']);
        console.log('%c🔮 You have reached the end. Or is it the beginning?', 'color: #00ff64; font-style: italic;');
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [secretMessages]);

  // Binary text decoder
  const decodeBinary = (binary) => {
    return binary
      .split(' ')
      .map(bin => String.fromCharCode(parseInt(bin, 2)))
      .join('');
  };

  // Matrix quotes
  const matrixQuotes = [
    'What is real? How do you define real?',
    'There is no spoon.',
    'I know kung fu.',
    'The Matrix is everywhere.',
    'Free your mind.',
    'Welcome to the real world.',
    'Ignorance is bliss.',
    'The answer is out there, Neo.',
  ];

  return {
    konamiActivated,
    scrollDepth,
    secretMessages,
    decodeBinary,
    matrixQuotes,
  };
};

export default useEasterEggs;
