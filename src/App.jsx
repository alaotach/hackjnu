import React from 'react';
import './App.css';
import MatrixRain from './components/MatrixRain.jsx';
import Hero from './components/Hero.jsx';
import PillChoice from './components/PillChoice.jsx';
import PillChoiceModal from './components/PillChoiceModal.jsx';
import TerminalToggle from './components/TerminalToggle.jsx';
import Countdown from './components/Countdown.jsx';
import About from './components/About.jsx';
import Timeline from './components/Timeline.jsx';
import Themes from './components/Themes.jsx';
import Prizes from './components/Prizes.jsx';
import Rules from './components/Rules.jsx';
import Organizers from './components/Organizers.jsx';
import Sponsors from './components/Sponsors.jsx';
import FAQ from './components/FAQ.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import { useReality } from './contexts/RealityContext.jsx';
import useEasterEggs from './hooks/useEasterEggs.js';

function App() {
  const { hasChosen, reality, chooseReality } = useReality();
  const { konamiActivated } = useEasterEggs();

  return (
    <div className={`App ${konamiActivated ? 'konami-active' : ''}`}>
      {!hasChosen && <PillChoiceModal onChoose={chooseReality} />}
      {hasChosen && <TerminalToggle />}
      <MatrixRain />
      <div className="content">
        <Hero />
        {reality && <PillChoice />}
        <Countdown />
        <About />
        <Timeline />
        <Themes />
        <Prizes />
        <Rules />
        <Organizers />
        <Sponsors />
        <FAQ />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}

export default App;
