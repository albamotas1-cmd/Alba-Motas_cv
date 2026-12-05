import { T } from '../data/content.js';

export default function About({ lang }) {
  const t = T[lang];
  return (
    <section id="about">
      <div className="w g ab">
        <div className="hd"><p className="sm">01</p><h2>{t.aboutT}</h2></div>
        <div className="bd rv">
          {t.about.map((p, i) => <p key={i}>{p}</p>)}
          <div className="facts">
            {t.facts.map((f, i) => <div key={i}><b>{f[0]}</b><span className="sm">{f[1]}</span></div>)}
          </div>
        </div>
      </div>
    </section>
  );
}
