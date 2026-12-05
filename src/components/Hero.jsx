import { CONFIG, T } from '../data/content.js';
import Ph from './Ph.jsx';
import CvLink from './CvLink.jsx';

export default function Hero({ lang, onSoon }) {
  const t = T[lang];
  return (
    <section id="home">
      <div className="w">
        <div className="hero">
          <h1 className="nm"><span>Alba</span><span>Motas</span><span>Ventura</span></h1>
          <div className="portrait img rv"><Ph src={CONFIG.portrait} label="Portrait — CONFIG.portrait" alt="Alba Motas Ventura" /></div>
        </div>
        <div className="hmeta rv">
          <p className="r sm">{t.role}</p>
          <p className="q">{t.tag}</p>
          <div className="a">
            <a className="btn" href="#experience">{t.exp} →</a>
            <CvLink className="btn f" label={t.cv} onSoon={onSoon} />
          </div>
        </div>
      </div>
    </section>
  );
}
