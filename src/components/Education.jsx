import { T } from '../data/content.js';

export default function Education({ lang }) {
  const t = T[lang];
  return (
    <section id="education">
      <div className="w"><div className="g">
        <div className="hd"><p className="sm">04</p><h2>{t.edT}</h2></div>
        <div className="bd">
          {t.edu.map((e, i) => (
            <div className="ed rv" key={i}>
              <div><p className="sm">{e[0]}</p><h3 style={{ marginTop: 8 }}>{e[1]}</h3></div>
              <p className="sm">{e[2]}</p>
            </div>
          ))}
          <p className="sm" style={{ marginTop: 56 }}>{t.lgT}</p>
          <div className="lg rv" style={{ marginTop: 16 }}>
            {t.lg.map((l, i) => <div key={i}><b>{l[0]}</b><span className="sm">{l[1]}</span></div>)}
          </div>
        </div>
      </div></div>
    </section>
  );
}
