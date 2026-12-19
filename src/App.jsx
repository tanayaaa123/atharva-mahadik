import React, { useState, useEffect, useRef } from 'react';

const products = { among: ['AMONG', 'A new take on dating.', 'among'], rental: ['Rental App', 'Smarter property discovery.', 'rental'], tempo: ['TEMPO', 'Habit intelligence.', 'tempo'] };
const companies = ['Uber', 'Swiggy', 'Zomato', 'CRED', 'Airbnb', 'Apple'];
const doors = [['products', 'Products', 'What could be built?'], ['companies', 'Companies', 'What are they missing?'], ['books', 'Books', 'What needs saying?'], ['speaking', 'Speaking', 'What did I share?']];
const pad = n => String(n).padStart(2, '0');

/* ---------- hooks ---------- */
function useSeen(th = 0.15) {
  const ref = useRef(null); const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return setSeen(true);
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: th });
    io.observe(el); return () => io.disconnect();
  }, []);
  return [ref, seen];
}
const Reveal = ({ children, className = '', delay = 0 }) => { const [ref, seen] = useSeen(); return <div ref={ref} style={{ transitionDelay: delay + 'ms' }} className={`rv ${seen ? 'in' : ''} ${className}`}>{children}</div>; };
function useCount(t) {
  const [v, setV] = useState(t); const r = useRef(t);
  useEffect(() => { const from = r.current, s = performance.now(); let id; const step = n => { const p = Math.min(1, (n - s) / 700), e = 1 - Math.pow(1 - p, 3); r.current = from + (t - from) * e; setV(r.current); if (p < 1) id = requestAnimationFrame(step); }; id = requestAnimationFrame(step); return () => cancelAnimationFrame(id); }, [t]);
  return v;
}
const spot = e => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty('--x', e.clientX - r.left + 'px'); e.currentTarget.style.setProperty('--y', e.clientY - r.top + 'px'); };

/* ---------- fine-line artwork (replaces the old photos) ---------- */
function Motif({ k }) {
  const m = {
    among: <><g className="drift1"><circle className="ln1 fl" cx="155" cy="250" r="95" /></g><g className="drift2"><circle className="ln1 fl" cx="245" cy="250" r="95" /></g><circle className="ln1 dim" cx="200" cy="250" r="150" strokeDasharray="2 7" /><circle className="dotf" cx="200" cy="250" r="4" /></>,
    rental: <><path className="ln1 draw" pathLength="1" d="M50 420H350" /><path className="ln1 draw" pathLength="1" d="M70 420V230h80v190M150 420V150h95v270M245 420V270h85v150" />{[260, 300, 340, 380].map(y => <path key={y} className="ln1 dim" d={`M82 ${y}h56M162 ${y - 70}h70M162 ${y}h70M257 ${y}h60`} strokeDasharray="2 6" />)}<g className="pinb"><path className="ln1 acc" d="M298 130c-14-22-27-33-27-49a27 27 0 0 1 54 0c0 16-13 27-27 49z" /><circle className="ln1 acc" cx="298" cy="81" r="9" /></g></>,
    tempo: <><circle className="ln1 dim" cx="200" cy="230" r="150" /><circle className="tick" cx="200" cy="230" r="138" /><circle className="ln1 dim" cx="200" cy="230" r="100" /><circle className="arc" cx="200" cy="230" r="100" pathLength="1" /><text x="200" y="248" textAnchor="middle" className="num">5</text><text x="200" y="278" textAnchor="middle" className="cap">DAY STREAK</text></>,
    stage: <><path className="ln1 dim" d="M200 0L90 330M200 0L310 330" /><path className="ln1 draw" pathLength="1" d="M60 330H340M150 330V250h100v80" /><circle className="ln1 acc" cx="200" cy="205" r="22" /><path className="ln1 acc" d="M170 250c0-22 14-30 30-30s30 8 30 30" />{[70, 330].map(x => <g key={x}><circle className="ln1" cx={x} cy="258" r="16" /><path className="ln1" d={`M${x - 24} 330c0-30 10-44 24-44s24 14 24 44`} /></g>)}</>,
  }[k];
  return <svg className="motif" viewBox={k === 'stage' ? '0 0 400 340' : '0 0 400 480'} preserveAspectRatio="xMidYMid slice" role="img" aria-label={k + ' artwork'}>{m}</svg>;
}
const Frame = ({ k, className = '' }) => <div className={'frame spot ' + className} onMouseMove={spot}><Motif k={k} /></div>;

/* ---------- objectives orbit ---------- */
const groupNames = ['Win customers', 'Earn more', 'Run better'];
const goals = [
  ['Acquire more customers', 'Bring new people in.', 0], ['Improve customer conversion', 'Turn visitors into buyers.', 0], ['Improve product adoption', 'Get people to actually use it.', 0], ['Enter new markets', 'Take the product somewhere new.', 0],
  ['Increase revenue per customer', 'Earn more from each person.', 1], ['Grow transaction frequency', 'Get them to buy more often.', 1], ['Increase customer lifetime value', 'Earn more over the whole relationship.', 1], ['Improve customer retention', 'Keep people from leaving.', 1], ['Unlock new revenue streams', 'Find money in new places.', 1],
  ['Reduce customer acquisition costs', 'Pay less to win each customer.', 2], ['Improve contribution margins', 'Keep more of every sale.', 2], ['Improve operational productivity', 'Do more with the same team.', 2],
];
const radii = [170, 124, 78];
function Orbit({ active, setActive }) {
  const idx = goals.map((g, i) => ({ g, i }));
  return <svg className="orbit" viewBox="0 0 400 400" role="img" aria-label="Orbit of twelve business objectives">
    {radii.map((r, i) => <circle key={r} className={'orb-ring' + (i === 0 ? ' dashed' : '')} cx="200" cy="200" r={r} />)}
    {groupNames.map((_, gi) => { const mine = idx.filter(x => x.g[2] === gi); return <g key={gi} className={'spin s' + gi}>
      {mine.map(({ i }, k) => { const a = -Math.PI / 2 + k * 2 * Math.PI / mine.length + gi * .5, x = 200 + radii[gi] * Math.cos(a), y = 200 + radii[gi] * Math.sin(a);
        return <g key={i} className={'node n' + gi + (active === i ? ' on' : '')} onMouseEnter={() => setActive(i)} onClick={() => setActive(i)}>
          <circle className="hit" cx={x} cy={y} r="17" /><circle className="pulse" cx={x} cy={y} r="8" /><circle className="dot" cx={x} cy={y} r="5" /></g>; })}
    </g>; })}
    <text key={active} className="o-num" x="200" y="214" textAnchor="middle">{pad(active + 1)}</text>
    <text className="o-cap" x="200" y="240" textAnchor="middle">{groupNames[goals[active][2]].toUpperCase()}</text>
  </svg>;
}
function Objectives() {
  const [active, setActive] = useState(0); const refs = useRef([]); const lock = useRef(0);
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && Date.now() - lock.current > 600) setActive(+e.target.dataset.i); }), { rootMargin: '-42% 0px -50% 0px' });
    refs.current.forEach(el => el && io.observe(el)); return () => io.disconnect();
  }, []);
  const pick = i => { lock.current = Date.now(); setActive(i); };
  return <section className="goals wrap">
    <Reveal><p className="eyebrow">What every business wants</p><h2>Twelve goals behind <em>almost every</em> product decision</h2></Reveal>
    <div className="goal-layout">
      <div className="orbit-wrap"><div className="bignum"><span className="n" key={active}>{pad(active + 1)}</span><small>{groupNames[goals[active][2]]}</small></div><ul className="legend">{groupNames.map((g, i) => <li key={g} className={'lg' + i}><i />{g}</li>)}</ul></div>
      <ol className="glist">{goals.map(([t, d, g], i) => <li key={t} data-i={i} ref={el => (refs.current[i] = el)} className={'g' + g + (active === i ? ' on' : '')} onMouseEnter={() => pick(i)} onClick={() => pick(i)}>
        <span className="gn">{pad(i + 1)}</span><div><h3>{t}</h3><p>{d}</p></div><span className="gt">{groupNames[g]}</span></li>)}</ol>
    </div>
  </section>;
}

/* ---------- books: print-style covers ---------- */
const books = [
  { t: 'Nobody Asked You to Live This Way', k: 'road', tone: 'foil', note: 'On choosing your own path.' },
  { t: 'Applauded and Afraid', k: 'stage', tone: 'foil', note: 'On success that still feels shaky.' },
  { t: 'The Things Nobody Taught Us to Say', k: 'say', tone: 'ink', note: 'On finding words for what matters.' },
];
function CoverArt({ k }) {
  if (k === 'road') return <svg viewBox="0 0 300 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1e2418" /><stop offset=".45" stopColor="#4a5a3a" /><stop offset=".72" stopColor="#f0b46a" /></linearGradient><radialGradient id="sn"><stop offset="0" stopColor="#fff0c4" /><stop offset="1" stopColor="#f2a65a" /></radialGradient></defs>
    <rect width="300" height="450" fill="url(#sk)" /><circle cx="150" cy="268" r="50" fill="url(#sn)" /><path d="M0 300l60-52 45 36 55-70 60 66 40-34 40 40v168H0z" fill="#2f3a25" /><path d="M0 330l80-40 70 28 80-34 70 36v130H0z" fill="#1b2215" /><rect y="318" width="300" height="132" fill="#161c11" />
    <path d="M150 450V372Q150 346 112 318M150 372Q150 346 188 318" fill="none" stroke="#202a18" strokeWidth="30" /><path d="M150 450V372Q150 346 112 318M150 372Q150 346 188 318" fill="none" stroke="#e3c48a" strokeWidth="1.3" strokeDasharray="7 9" /></svg>;
  if (k === 'stage') return <svg viewBox="0 0 300 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="cf" x1="0" x2=".13" spreadMethod="repeat"><stop offset="0" stopColor="#3b0a14" /><stop offset=".5" stopColor="#7b1a2c" /><stop offset="1" stopColor="#3b0a14" /></linearGradient><linearGradient id="cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe9c4" stopOpacity=".55" /><stop offset="1" stopColor="#ffe9c4" stopOpacity=".08" /></linearGradient><radialGradient id="fl"><stop offset="0" stopColor="#ffe3b0" stopOpacity=".7" /><stop offset="1" stopColor="#ffe3b0" stopOpacity="0" /></radialGradient></defs>
    <rect width="300" height="450" fill="url(#cf)" /><rect width="300" height="450" fill="#14040a" opacity=".45" /><path d="M120 0h60l78 400H42z" fill="url(#cone)" /><ellipse cx="150" cy="402" rx="115" ry="26" fill="url(#fl)" /><circle cx="150" cy="352" r="9" fill="#10040a" /><path d="M150 361c-9 0-13 14-13 38h26c0-24-4-38-13-38z" fill="#10040a" /><path d="M0 0h300v34q-25 22-50 0t-50 0-50 0-50 0-50 0z" fill="#220710" /></svg>;
  return <svg viewBox="0 0 300 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="300" height="450" fill="#efe6d4" /><path d="M52 210h150a52 52 0 0 1 0 104h-96l-34 30 6-30h-26a52 52 0 0 1 0-104z" fill="#c4573a" /><path d="M120 292h130a46 46 0 0 1 0 92h-30l6 30-34-30h-72a46 46 0 0 1 0-92z" fill="#7f9a7d" style={{ mixBlendMode: 'multiply' }} /><path transform="translate(0 -34)" d="M44 366h60a30 30 0 0 1 0 60H70l-14 14 2-14h-14a30 30 0 0 1 0-60z" fill="none" stroke="#1d1a16" strokeWidth="1.6" strokeDasharray="4 5" /><g fill="#1d1a16"><circle cx="100" cy="262" r="5" /><circle cx="122" cy="262" r="5" /><circle cx="144" cy="262" r="5" /></g></svg>;
}
function Book({ b, i }) {
  const move = e => { const r = e.currentTarget.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height, st = e.currentTarget.style; st.setProperty('--ry', ((x - .5) * 26 - 6) + 'deg'); st.setProperty('--rx', (-(y - .5) * 16) + 'deg'); st.setProperty('--gx', x * 100 + '%'); };
  const leave = e => ['--ry', '--rx', '--gx'].forEach(v => e.currentTarget.style.removeProperty(v));
  return <figure className="bk" style={{ '--i': i }}><div className="book3d">
    <div className="cover"><CoverArt k={b.k} /><span className={'bt ' + b.tone}>{b.t}</span><span className={'ba ' + b.tone}>ATHARV MAHADIK</span><i className="spine" /><i className="hinge" /><i className="grainc" /><i className="gloss" /></div><div className="pages" /></div>
    <figcaption><h3 className="serif">{b.t}</h3><p>{b.note}</p></figcaption></figure>;
}

/* ---------- pages ---------- */
const Head = ({ title, sub }) => <header className="head"><h1 className="ph">{title}</h1><p>{sub}</p></header>;
const Study = () => <ol className="steps">{['The problem', 'My idea', 'How it makes money', 'What could go wrong'].map((t, i) => <li key={t}><span>{pad(i + 1)}</span><h3>{t}</h3><p>Not written yet.</p></li>)}</ol>;

function Calculator() {
  const [v, set] = useState({ rides: 100000, take: 5, price: 20, keep: 40 });
  const total = useCount(v.rides * v.take / 100 * v.price * v.keep / 100);
  const rows = [['rides', 'Rides per day', 10000, 1000000, 10000], ['take', 'Riders who buy a paid extra (%)', 1, 30, 1], ['price', 'Price of the extra (₹)', 5, 100, 5], ['keep', 'Share kept after costs (%)', 5, 90, 5]];
  return <div className="insight"><div><h3>Try the idea: one paid extra per ride</h3>
    {rows.map(([k, label, min, max, step]) => <label key={k}><span>{label}</span><b>{v[k].toLocaleString('en-IN')}</b><input type="range" min={min} max={max} step={step} value={v[k]} onChange={e => set({ ...v, [k]: +e.target.value })} style={{ '--p': ((v[k] - min) / (max - min)) * 100 + '%' }} /></label>)}</div>
    <div className="out"><p className="cap">Extra earnings</p><p className="big">₹{Math.round(total).toLocaleString('en-IN')}</p><p className="cap">per day. All starting numbers are made-up examples, not Uber data.</p></div></div>;
}

function Page({ route }) {
  if (route === 'products') return <><Head title="Product explorations" sub="Ideas, concepts and products I’ve reimagined." /><div className="row">{Object.entries(products).map(([id, [n, d, a]], i) => <Reveal key={id} delay={i * 120}><a className="card" href={'#' + id}><Frame k={a} /><div className="meta"><span>{pad(i + 1)}</span><h3>{n}</h3><i>→</i></div><p>{d}</p></a></Reveal>)}</div></>;
  if (products[route]) { const [n, d, a] = products[route]; return <><Head title={n} sub={d} /><Frame k={a} className="hero-frame" /><Study /></>; }
  if (route === 'companies') return <><Head title="Company opportunities" sub="Existing businesses. New possibilities." /><div className="list">{companies.map((c, i) => <Reveal key={c} delay={i * 60}><a className="li" href={'#company-' + c.toLowerCase()}><span>{pad(i + 1)}</span><b>{c}</b><i>→</i></a></Reveal>)}</div></>;
  const co = companies.find(c => route === 'company-' + c.toLowerCase());
  if (co) return <><Head title={co === 'Uber' ? 'Could Uber earn more per ride?' : co} sub={co === 'Uber' ? 'Move the sliders to test the money side.' : 'Opportunity study'} />{co === 'Uber' && <Calculator />}<Study /></>;
  if (route === 'books') return <><Head title="Books and writing" sub="Things I’ve put into words." /><div className="row books">{books.map((b, i) => <Book key={b.t} b={b} i={i} />)}</div><div className="shelf" /></>;
  if (route === 'speaking') return <><Head title="Speaking and appearances" sub="Conversations and panels." /><div className="talk"><Frame k="stage" /><div><p className="eyebrow">2025</p><h3 className="serif">ERP Expo 2025</h3><p>Panel discussion: The Next Chapter for Indian Businesses</p><p className="note">Replace the artwork with your real event photo when you have one.</p></div></div></>;
  if (route === 'contact') return <Head title="Let’s talk" sub="LinkedIn, Instagram and email links coming soon." />;
  return <>
    <section className="hero">
      <div className="wrap hero-in">
        <div className="mast fadein" style={{ '--i': 0 }}><span>Portfolio</span><span>Vol. 01</span><span>Atharv Mahadik</span></div>
        <h1><span className="mask"><span style={{ '--i': 1 }}>Product thinking.</span></span><span className="mask"><span style={{ '--i': 2 }}>Business <em>possibilities.</em></span></span></h1>
        <div className="hero-foot">
          <p className="lede fadein" style={{ '--i': 4 }}>A collection of products, opportunities, ideas and explorations.</p>
          <ol className="toc fadein" style={{ '--i': 5 }}>{doors.map(([id, n], i) => <li key={id}><a href={'#' + id}><span>{pad(i + 1)}</span>{n}<i>→</i></a></li>)}</ol>
        </div>
      </div>
      <div className="bigtext" aria-hidden="true"><div className="bt1">Product thinking — Business possibilities — Product thinking — Business possibilities —</div><div className="bt2">Ideas — Companies — Books — Speaking — Ideas — Companies — Books — Speaking —</div></div>
    </section>
    <div className="ticker" aria-hidden="true"><div>{[...companies, ...companies, ...companies, ...companies].map((c, i) => <span key={i}>{c}<b>◆</b></span>)}</div></div>
    <Objectives />
    <section className="wrap doorsec"><Reveal><p className="eyebrow">Explore</p><h2>Where to <em>next?</em></h2></Reveal>
      <div className="doors">{doors.map(([id, n, q], i) => <Reveal key={id} delay={i * 90}><a className="door spot" href={'#' + id} onMouseMove={spot}><span>{pad(i + 1)}</span><h3>{n}</h3><p>{q}</p><i>→</i></a></Reveal>)}</div></section>
  </>;
}

const pals = [['stone', '#e9e3d8', '#9a5a3c', 'Stone'], ['sand', '#f4eee1', '#8a6a3a', 'Sand'], ['umber', '#1d1814', '#d49a76', 'Umber']];
export default function App() {
  const read = () => window.location.hash.slice(1) || 'home';
  const [route, setRoute] = useState(read); const [open, setOpen] = useState(false); const [scrolled, setScrolled] = useState(false); const prog = useRef(null);
  const [palette, setPalette] = useState(() => { try { return localStorage.getItem('palette4') || 'stone'; } catch { return 'stone'; } });
  useEffect(() => {
    const go = () => { setRoute(read()); setOpen(false); window.scrollTo(0, 0); };
    const esc = e => e.key === 'Escape' && setOpen(false);
    const sc = () => { const h = document.documentElement; h.style.setProperty('--sy', Math.min(h.scrollTop, 900)); h.style.setProperty('--sx', h.scrollTop); setScrolled(h.scrollTop > 8); if (prog.current) prog.current.style.transform = `scaleX(${h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)})`; };
    window.addEventListener('hashchange', go); window.addEventListener('keydown', esc); window.addEventListener('scroll', sc, { passive: true }); sc();
    return () => { window.removeEventListener('hashchange', go); window.removeEventListener('keydown', esc); window.removeEventListener('scroll', sc); };
  }, []);
  useEffect(() => { document.documentElement.dataset.palette = palette; document.querySelector('meta[name=theme-color]')?.setAttribute('content', pals.find(p => p[0] === palette)[1]); try { localStorage.setItem('palette4', palette); } catch {} }, [palette]);
  useEffect(() => { document.documentElement.style.overflow = open ? 'hidden' : ''; return () => { document.documentElement.style.overflow = ''; }; }, [open]);
  const nav = [...doors, ['contact', 'Contact']];
  const swatches = <div className="sw">{pals.map(([p, bg, ac, l]) => <button key={p} className={palette === p ? 'sel' : ''} style={{ background: `linear-gradient(135deg,${bg} 50%,${ac} 50%)` }} aria-label={l + ' theme'} title={l} onClick={() => setPalette(p)} />)}</div>;
  return <>
    <header className={'bar' + (scrolled || open ? ' sc' : '')}><div className="wrap bar-in">
      <a className="brand" href="#home">Atharv Mahadik</a>
      <nav className="links">{nav.map(([id, n]) => <a key={id} href={'#' + id} className={route === id ? 'on' : ''}>{n}</a>)}{swatches}</nav>
      <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><i /><i /></button>
    </div><div className="prog" ref={prog} /></header>
    <div className={'sheet' + (open ? ' open' : '')} aria-hidden={!open}>{nav.map(([id, n], i) => <a key={id} href={'#' + id} style={{ '--i': i }} className={route === id ? 'on' : ''}><span>{pad(i + 1)}</span>{n}</a>)}<div className="sheet-sw">{swatches}</div></div>
    <main key={route} className={'page' + (route === 'home' ? ' home' : ' wrap')}>{route === 'home' ? <Page route={route} /> : <Page route={route} />}</main>
    <footer><div className="wrap foot"><p className="serif big-name">Atharv Mahadik</p><div><span>Product thinking. Business possibilities.</span><a href="#contact">Contact →</a></div></div></footer>
  </>;
}
