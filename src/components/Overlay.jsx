import { useEffect, useRef } from 'react';
import { PROJECTS, T } from '../data/content.js';
import Ph from './Ph.jsx';
import { Top, Meta, Vincobiosis, Milan, Websays } from './CaseStudies.jsx';

const NEXT = { ca: 'Següent projecte', es: 'Siguiente proyecto', en: 'Next project' };

function Body({ id, lang }) {
  const t = T[lang], p = PROJECTS.find((x) => x.id === id), d = t.proj[id];
  if (!p) return null;
  if (d.cs) {
    const nx = PROJECTS[(PROJECTS.findIndex((x) => x.id === id) + 1) % PROJECTS.length].id;
    return (
      <div className="w">
        {d.cs.m ? <Milan d={d} t={t} /> : d.cs.w ? <Websays p={p} d={d} t={t} /> : <Vincobiosis d={d} t={t} />}
        <div className="cr"><p className="l sm">{NEXT[lang]}</p><div className="b"><a className="btn" href={`#${nx}`}>{t.proj[nx].n} →</a></div></div>
      </div>
    );
  }
  const g = p.gallery.length ? p.gallery : [0, 0, 0];
  return (
    <div className="w">
      <Top k={d.c} t={t} />
      <h2 className="d">{d.n}</h2>
      <Meta t={t} d={d} />
      <div className="gl">{g.map((s, i) => <div className="img" key={i}><Ph src={s || (i === 0 ? p.cover : '')} label={t.ph} alt={d.n} /></div>)}</div>
    </div>
  );
}

export default function Overlay({ id, lang, onClose }) {
  const ref = useRef(null);
  const last = useRef(null);
  if (id) last.current = id;
  const open = !!id;

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (open && ref.current) {
      ref.current.scrollTop = 0;
      const b = ref.current.querySelector('#cl');
      if (b) b.focus();
    }
    return () => { document.body.style.overflow = ''; };
  }, [open, id]);

  useEffect(() => {
    const k = (e) => { if (e.key === 'Escape' && open) onClose(); };
    document.addEventListener('keydown', k);
    return () => document.removeEventListener('keydown', k);
  }, [open, onClose]);

  return (
    <div id="ov" ref={ref} role="dialog" aria-modal="true" aria-hidden={!open} className={open ? 'on' : undefined}
      onClick={(e) => { if (e.target.closest('#cl')) onClose(); }}>
      {last.current && <Body id={last.current} lang={lang} />}
    </div>
  );
}
