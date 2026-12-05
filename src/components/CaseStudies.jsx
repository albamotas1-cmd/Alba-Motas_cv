import { IMG, IMGM, LINES, AUD, VS, CLAIM } from '../data/content.js';

const Row = ({ i, c, children }) => (
  <div className="cr"><p className="l sm">{`0${i + 1} — ${c.l[i]}`}</p><div className="b">{children}</div></div>
);
const Ml = ({ a }) => a.map((x, i) => <div className="ml" key={i}><span className="sm">{x[0]}</span><span>{x[1]}</span></div>);
const Ml2 = ({ a, b }) => a.map((x, i) => <div className="ml" key={i}><span className="sm">{x}</span><span>{b[i]}</span></div>);
const Cap = ({ children, mt = 10 }) => <p className="sm" style={{ marginTop: mt }}>{children}</p>;

export function Top({ k, t }) {
  return <div className="top"><span className="sm">{k}</span><button id="cl">{t.close} ✕</button></div>;
}
export function Meta({ t, d }) {
  return (
    <div className="dg">
      <dl className="m">
        <dt className="sm">{t.client}</dt><dd>{d.cl}</dd>
        <dt className="sm">{t.cat}</dt><dd>{d.c}</dd>
        <dt className="sm">{t.myrole}</dt><dd>{d.r}</dd>
      </dl>
      <p className="t">{d.d}</p>
    </div>
  );
}

export function Vincobiosis({ d, t }) {
  const c = d.cs;
  const tile = (k) => <div className="img" key={k}><img src={IMG[k]} alt={c.cap} /></div>;
  return (
    <>
      <Top k={c.k} t={t} />
      <h2 className="d">{d.n}</h2>
      <Meta t={t} d={d} />
      <div className="igg" style={{ marginTop: 56 }}>{['b', 'c', 'd'].map(tile)}</div>
      <Row i={0} c={c}><p>{c.ch}</p></Row>
      <Row i={1} c={c}><p>{c.st}</p></Row>
      <Row i={2} c={c}><p className="q">{CLAIM}</p><p>{c.con}</p></Row>
      <Row i={3} c={c}>
        <p className="sm">{c.note}</p>
        <p className="sm sb">{c.sub[0]}</p><Ml2 a={c.ln} b={LINES} />
        <p className="sm sb">{c.sub[1]}</p><Ml2 a={c.au} b={AUD} />
        <p className="sm sb">{c.sub[2]}</p><Ml2 a={c.vs} b={VS} />
        <div className="igg" style={{ marginTop: 48 }}>{['e', 'f', 'g'].map(tile)}</div>
        <p className="sm">{c.cap}</p>
      </Row>
      <Row i={4} c={c}><ul>{c.chn.map((x, i) => <li key={i}><b style={{ fontWeight: 500 }}>{`${x[0]}.`}</b>{` ${x[1]}`}</li>)}</ul></Row>
      <Row i={5} c={c}><ul>{c.my.map((x, i) => <li key={i}>{x}</li>)}</ul></Row>
    </>
  );
}

export function Milan({ d, t }) {
  const c = d.cs;
  return (
    <>
      <Top k={c.k} t={t} />
      <h2 className="d">{d.n}</h2>
      <Meta t={t} d={d} />
      <div className="igg" style={{ marginTop: 56 }}>
        {['c', 'a', 'b'].map((k) => <div className="img" key={k}><img src={IMGM[k]} alt={c.cap} /></div>)}
      </div>
      <p className="sm">{c.cap}</p>
      <Row i={0} c={c}><p>{c.ctx}</p></Row>
      <Row i={1} c={c}>
        <Ml a={c.shop} />
        <div className="img" style={{ marginTop: 32 }}><img src={IMGM.n} alt={c.nav} style={{ height: 'auto' }} /></div>
        <Cap>{c.nav}</Cap>
        <div className="img" style={{ marginTop: 32 }}><img src={IMGM.p} alt={c.pdp} style={{ height: 'auto' }} /></div>
        <Cap>{c.pdp}</Cap>
      </Row>
      <Row i={2} c={c}><p>{c.soc}</p><Ml a={c.socr} /></Row>
      <Row i={3} c={c}><p>{c.ads}</p></Row>
      <Row i={4} c={c}><p>{c.nl}</p></Row>
    </>
  );
}

export function Websays({ p, d, t }) {
  const c = d.cs;
  return (
    <>
      <Top k={c.k} t={t} />
      <h2 className="d">{d.n}</h2>
      <Meta t={t} d={d} />
      <div className="img" style={{ marginTop: 56, aspectRatio: '16/8' }}><img src={p.cover} alt={c.cap} /></div>
      <Cap>{c.cap}</Cap>
      <Row i={0} c={c}><p>{c.ctx}</p></Row>
      <Row i={1} c={c}>
        <p className="sm">{c.pl}</p><Ml a={c.pf} />
        <div className="img" style={{ marginTop: 32 }}><img src={p.gallery[0]} alt={c.dash} style={{ height: 'auto' }} /></div>
        <Cap>{c.dash}</Cap>
        <div className="img" style={{ marginTop: 32 }}><img src={IMGM.maps} alt={c.mp} style={{ height: 'auto' }} /></div>
        <Cap>{c.mp}</Cap>
      </Row>
      <Row i={2} c={c}>
        <Ml a={c.fl} />
        <div className="img" style={{ marginTop: 32, background: '#fff' }}><img src={IMGM.cyc} alt={c.flp} style={{ height: 'auto' }} /></div>
        <Cap>{c.flp}</Cap>
      </Row>
      <Row i={3} c={c}><Ml a={c.wk} /></Row>
    </>
  );
}
