import { TOOLS, T } from '../data/content.js';

export default function Expertise({ lang }) {
  const t = T[lang];
  return (
    <section id="expertise">
      <div className="w">
        <p className="sm">03</p><h2 style={{ marginTop: 12 }}>{t.exT}</h2>
        <div className="eg">
          {t.groups.map((g, i) => (
            <div className="ec rv" key={i}>
              <span className="sm">0{i + 1}</span>
              <div><h3>{g[0]}</h3><p>{g[1].join(' · ')}</p></div>
            </div>
          ))}
        </div>
        <div className="tools rv">
          {TOOLS.map((g, i) => (
            <div key={i}>
              <p className="sm">{t.tg[i]}</p>
              <p>{g.map((x, k) => (k ? [<br key={'b' + k} />, x] : x))}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
