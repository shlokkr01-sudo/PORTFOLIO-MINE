import { useCallback, useState } from 'react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { IntroSequence } from './components/effects/IntroSequence';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Quote } from './components/Quote';
import { Results } from './components/Results';
import { ScrollChrome } from './components/ScrollChrome';
import { Toolkit } from './components/Toolkit';
import { Work } from './components/Work';

export function App() {
  const [introDone, setIntroDone] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <IntroSequence onHeroReady={handleIntroComplete} />
      <ScrollChrome />
      <Navbar />
      <main>
        <Hero introDone={introDone} />
        <About />
        <Work />
        <Results />
        <Quote />
        <Toolkit />
        <Contact />
      </main>
    </div>
  );
}

export default App;
