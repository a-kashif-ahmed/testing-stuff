import { useEffect } from 'react';
import { Nav, MobileMenu, Hero, Manifesto, Work, Services, About, Process, Contact, Footer, Sweep } from './sections.jsx';
import { initMotion } from './motion.js';

export default function App() {
  useEffect(() => initMotion(), []);
  return (
    <>
      <a className="sr-only" href="#main">Skip to content</a>
      <Nav />
      <MobileMenu />
      <main id="main">
        <Hero /><Manifesto /><Work /><Services /><About /><Process /><Contact />
      </main>
      <Footer />
      <Sweep />
    </>
  );
}
