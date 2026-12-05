import { CONFIG, T } from '../data/content.js';
import CvLink from './CvLink.jsx';

export default function Contact({ lang, onSoon }) {
  const t = T[lang];
  return (
    <section id="contact">
      <div className="w">
        <p className="sm">05</p>
        <h2 className="big d rv" style={{ marginTop: 14 }}>{t.cT}</h2>
        <div className="cg">
          <div><p className="sm">{t.em}</p><p><a className="ln" href={`mailto:${CONFIG.email}`}>{CONFIG.email}</a></p></div>
          <div><p className="sm">{t.ph2}</p><p><a className="ln" href={`tel:+34${CONFIG.phone.replace(/\s/g, '')}`}>{CONFIG.phone}</a></p></div>
          <div><p className="sm">{t.loc}</p><p>{t.place}</p></div>
          <div><p className="sm">{t.li}</p><p>{CONFIG.linkedin
            ? <a className="ln" href={CONFIG.linkedin} target="_blank" rel="noopener">LinkedIn ↗</a>
            : <span style={{ color: 'var(--grey)' }}>{t.soon}</span>}</p></div>
        </div>
        <div style={{ display: 'flex', gap: 28, flexWrap: 'wrap', alignItems: 'center' }}>
          <a className="btn f" href={`mailto:${CONFIG.email}`}>{t.write} →</a>
          <CvLink className="btn" label={t.cv} onSoon={onSoon} />
        </div>
      </div>
    </section>
  );
}
