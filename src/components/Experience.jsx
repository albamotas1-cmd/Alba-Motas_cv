import { PROJECTS, T } from '../data/content.js';
import Ph from './Ph.jsx';

export default function Experience({ lang }) {
  const t = T[lang];
  return (
    <section id="experience">
      <div className="w">
        <div style={{ marginBottom: 56 }}><p className="sm">02</p><h2 style={{ marginTop: 12 }}>{t.expT}</h2></div>
        {t.jobs.map((j, i) => {
          const p = PROJECTS[i], name = t.proj[p.id].n;
          return (
            <article className="job rv" key={i}>
              <p className="dt sm">{j.d}</p>
              <div className="nmj">
                <h3>{j.co}</h3>
                <p>{j.r}</p>
                <a className="jimg img" href={`#${p.id}`} aria-label={`${t.open}: ${name}`}><Ph src={p.cover} label={t.ph} alt={name} /></a>
                <p className="sm" style={{ marginTop: 12 }}>{name}</p>
                <a className="btn" style={{ marginTop: 8 }} href={`#${p.id}`}>{t.open} →</a>
              </div>
              <ul>{j.p.map((x, k) => <li key={k}>{x}</li>)}</ul>
            </article>
          );
        })}
      </div>
    </section>
  );
}
