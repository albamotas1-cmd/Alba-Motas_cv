import { IDS, T } from '../data/content.js';

export default function Header({ lang, setLang, navOpen, setNavOpen }) {
  const t = T[lang];
  return (
    <header>
      <div className="w">
        <a className="logo" href="#home">ALBA MOTAS</a>
        <nav id="nv" aria-label="Main" className={navOpen ? 'open' : undefined}>
          {IDS.map((id, i) => (
            <a key={id} href={`#${id}`} onClick={() => setNavOpen(false)}>{t.nav[i]}</a>
          ))}
        </nav>
        <div style={{ display: 'flex', gap: 22, alignItems: 'center' }}>
          <div className="lang" role="group" aria-label="Language">
            {['ca', 'es', 'en'].map((l) => (
              <button key={l} data-l={l} aria-pressed={l === lang} onClick={() => setLang(l)}>{l.toUpperCase()}</button>
            ))}
          </div>
          <button className="bg" id="bg" aria-label="Menu" aria-expanded={navOpen} onClick={() => setNavOpen(!navOpen)}>Menu</button>
        </div>
      </div>
    </header>
  );
}
