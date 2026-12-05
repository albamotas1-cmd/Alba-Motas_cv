import { useCallback, useEffect, useRef, useState } from 'react';
import { T } from './data/content.js';
import useLang from './hooks/useLang.js';
import useRoute from './hooks/useRoute.js';
import useReveal from './hooks/useReveal.js';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Experience from './components/Experience.jsx';
import Expertise from './components/Expertise.jsx';
import Education from './components/Education.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import Overlay from './components/Overlay.jsx';

export default function App() {
  const [lang, setLang] = useLang();
  const [route, close] = useRoute();
  const [navOpen, setNavOpen] = useState(false);
  const [toastOn, setToastOn] = useState(false);
  const timer = useRef();
  useReveal(lang);

  const soon = useCallback(() => {
    setToastOn(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToastOn(false), 2600);
  }, []);
  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <>
      <div id="app">
        <Header lang={lang} setLang={setLang} navOpen={navOpen} setNavOpen={setNavOpen} />
        <main>
          <Hero lang={lang} onSoon={soon} />
          <About lang={lang} />
          <Experience lang={lang} />
          <Expertise lang={lang} />
          <Education lang={lang} />
          <Contact lang={lang} onSoon={soon} />
        </main>
        <Footer lang={lang} />
      </div>
      <Overlay id={route} lang={lang} onClose={close} />
      <div id="toast" role="status" className={toastOn ? 'on' : undefined}>{T[lang].cvSoon}</div>
    </>
  );
}
