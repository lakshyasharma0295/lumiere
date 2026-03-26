import { useState, useEffect, useRef, useCallback } from "react";

const G = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700&family=DM+Sans:wght@300;400;500&family=Cormorant+Garamond:ital,wght@0,300;0,600;1,300;1,600&display=swap');

*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{background:#faf9f6;color:#1a1a2e;font-family:'DM Sans',sans-serif;overflow-x:hidden;cursor:none}

:root{
  --cream:#faf9f6;--ink:#1a1a2e;--ink2:#2d2d4a;
  --rose:#e8927c;--rose2:#c96d56;
  --sky:#7ec8e3;--sky2:#4aa8c8;
  --sage:#8fbc8b;--sage2:#5a9e56;
  --gold:#c9a96e;--gold2:#a07840;
  --aurora1:#a8d8ea;--aurora2:#ffd3b6;--aurora3:#d4a5c9;--aurora4:#c3e6cb;
  --nav-h:72px;
}

/* CURSOR */
.cursor{position:fixed;pointer-events:none;z-index:9999;mix-blend-mode:multiply;transition:transform .15s ease}
.cursor-dot{width:8px;height:8px;background:var(--ink);border-radius:50%;transform:translate(-50%,-50%)}
.cursor-ring{width:36px;height:36px;border:1.5px solid rgba(26,26,46,.35);border-radius:50%;transform:translate(-50%,-50%);transition:width .2s,height .2s,border-color .2s,transform .35s cubic-bezier(.25,1,.5,1)}
.cursor-ring.hover{width:56px;height:56px;border-color:var(--rose)}

/* AURORA BG */
.aurora-bg{position:fixed;inset:0;z-index:0;overflow:hidden;pointer-events:none}
.aurora-blob{position:absolute;border-radius:50%;filter:blur(80px);opacity:.45;animation:drift 14s ease-in-out infinite alternate}
.ab1{width:600px;height:600px;background:radial-gradient(circle,var(--aurora1),transparent 70%);top:-100px;left:-150px;animation-duration:16s}
.ab2{width:500px;height:500px;background:radial-gradient(circle,var(--aurora2),transparent 70%);top:10%;right:-100px;animation-duration:12s;animation-delay:-4s}
.ab3{width:700px;height:700px;background:radial-gradient(circle,var(--aurora3),transparent 70%);bottom:-200px;left:20%;animation-duration:18s;animation-delay:-8s}
.ab4{width:400px;height:400px;background:radial-gradient(circle,var(--aurora4),transparent 70%);bottom:10%;right:10%;animation-duration:14s;animation-delay:-2s}
@keyframes drift{0%{transform:translate(0,0) scale(1)}100%{transform:translate(40px,30px) scale(1.08)}}

/* NAV */
nav{position:fixed;top:0;left:0;right:0;height:var(--nav-h);z-index:100;display:flex;align-items:center;justify-content:space-between;padding:0 4rem;background:rgba(250,249,246,.8);backdrop-filter:blur(20px);border-bottom:1px solid rgba(26,26,46,.06)}
.logo{font-family:'Cormorant Garamond',serif;font-size:1.6rem;font-weight:600;letter-spacing:.04em;color:var(--ink);cursor:pointer;line-height:1}
.logo em{font-style:italic;color:var(--rose)}
.nav-links{display:flex;gap:3rem;align-items:center}
.nav-link{font-size:.8rem;font-weight:500;letter-spacing:.12em;text-transform:uppercase;color:rgba(26,26,46,.5);background:none;border:none;cursor:pointer;padding:.4rem 0;position:relative;transition:color .25s}
.nav-link::after{content:'';position:absolute;bottom:0;left:0;right:0;height:1px;background:var(--rose);transform:scaleX(0);transition:transform .3s cubic-bezier(.25,1,.5,1)}
.nav-link:hover,.nav-link.on{color:var(--ink)}
.nav-link:hover::after,.nav-link.on::after{transform:scaleX(1)}
.nav-cta{font-size:.75rem;font-weight:500;letter-spacing:.1em;text-transform:uppercase;padding:.65rem 1.6rem;background:var(--ink);color:#fff;border:none;border-radius:100px;cursor:pointer;transition:background .25s,transform .2s}
.nav-cta:hover{background:var(--rose2);transform:translateY(-1px)}

/* PAGE BASE */
.page{min-height:100vh;padding-top:var(--nav-h);position:relative;z-index:1}

/* ── HOME ─────────────────────── */
.hero{min-height:calc(100vh - var(--nav-h));display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:5rem;padding:6rem 4rem 4rem;max-width:1400px;margin:0 auto}
.hero-left{display:flex;flex-direction:column;gap:2rem}
.hero-eyebrow{display:flex;align-items:center;gap:.75rem;font-size:.72rem;font-weight:500;letter-spacing:.2em;text-transform:uppercase;color:var(--rose2)}
.eyebrow-dot{width:28px;height:1px;background:var(--rose2)}
.hero-h1{font-family:'Playfair Display',serif;font-size:clamp(3.5rem,6vw,6rem);font-weight:900;line-height:.95;letter-spacing:-.02em;color:var(--ink)}
.hero-h1 .italic{font-style:italic;font-weight:400;color:var(--rose2)}
.hero-h1 .stroke{-webkit-text-stroke:1.5px var(--ink);color:transparent}
.hero-desc{font-size:1.05rem;line-height:1.85;color:rgba(26,26,46,.6);max-width:480px;font-weight:300}
.hero-actions{display:flex;gap:1.2rem;align-items:center;flex-wrap:wrap}
.btn-fill{font-size:.8rem;font-weight:500;letter-spacing:.08em;text-transform:uppercase;padding:.9rem 2.4rem;background:var(--ink);color:#fff;border:none;border-radius:100px;cursor:pointer;transition:all .25s}
.btn-fill:hover{background:var(--rose2);transform:translateY(-2px);box-shadow:0 12px 30px rgba(201,109,86,.3)}
.btn-ghost{font-size:.8rem;font-weight:500;letter-spacing:.08em;text-transform:uppercase;padding:.9rem 2.4rem;background:transparent;color:var(--ink);border:1.5px solid rgba(26,26,46,.2);border-radius:100px;cursor:pointer;transition:all .25s;display:flex;align-items:center;gap:.6rem}
.btn-ghost:hover{border-color:var(--rose);color:var(--rose);transform:translateY(-2px)}
.arrow-icon{font-size:.9rem;transition:transform .2s}
.btn-ghost:hover .arrow-icon{transform:translateX(4px)}

/* HERO RIGHT — floating cards */
.hero-right{position:relative;height:520px}
.float-card{position:absolute;background:#fff;border-radius:20px;box-shadow:0 20px 60px rgba(26,26,46,.08);padding:1.6rem 2rem;animation:floatCard 6s ease-in-out infinite alternate}
.fc1{top:0;left:5%;width:260px;animation-duration:7s}
.fc2{top:25%;right:0;width:240px;animation-duration:8s;animation-delay:-3s}
.fc3{bottom:5%;left:10%;width:280px;animation-duration:6.5s;animation-delay:-1.5s}
@keyframes floatCard{0%{transform:translateY(0)}100%{transform:translateY(-16px)}}
.fc-tag{font-size:.65rem;font-weight:500;letter-spacing:.18em;text-transform:uppercase;margin-bottom:.7rem}
.fc-tag.rose{color:var(--rose2)}
.fc-tag.sky{color:var(--sky2)}
.fc-tag.sage{color:var(--sage2)}
.fc-num{font-family:'Playfair Display',serif;font-size:2.8rem;font-weight:900;color:var(--ink);line-height:1}
.fc-label{font-size:.8rem;color:rgba(26,26,46,.5);margin-top:.3rem;font-weight:300}
.fc-bar-row{display:flex;flex-direction:column;gap:.5rem;margin-top:.6rem}
.fc-mini-label{display:flex;justify-content:space-between;font-size:.72rem;color:rgba(26,26,46,.5)}
.fc-bar{height:4px;background:rgba(26,26,46,.08);border-radius:2px;overflow:hidden}
.fc-bar-fill{height:100%;border-radius:2px;transition:width 1.5s cubic-bezier(.25,1,.5,1)}
.fc-sparkline{display:flex;align-items:flex-end;gap:4px;height:40px;margin-top:.7rem}
.spark-bar{flex:1;background:var(--rose);border-radius:2px 2px 0 0;opacity:.7;transition:height .3s}

/* MARQUEE */
.marquee-wrap{overflow:hidden;border-top:1px solid rgba(26,26,46,.06);border-bottom:1px solid rgba(26,26,46,.06);padding:.9rem 0;background:rgba(255,255,255,.4)}
.marquee-track{display:flex;gap:3rem;animation:marquee 22s linear infinite;white-space:nowrap}
.marquee-item{font-family:'Cormorant Garamond',serif;font-size:1.05rem;font-style:italic;color:rgba(26,26,46,.4);letter-spacing:.06em;flex-shrink:0}
.marquee-dot{color:var(--rose);margin:0 .5rem;font-style:normal}
@keyframes marquee{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}

/* SERVICES */
.services{padding:8rem 4rem;max-width:1400px;margin:0 auto}
.section-badge{display:inline-flex;align-items:center;gap:.6rem;background:rgba(232,146,124,.1);color:var(--rose2);font-size:.7rem;font-weight:500;letter-spacing:.18em;text-transform:uppercase;padding:.5rem 1.1rem;border-radius:100px;margin-bottom:1.5rem}
.section-title{font-family:'Playfair Display',serif;font-size:clamp(2.2rem,4vw,3.6rem);font-weight:900;line-height:1.1;color:var(--ink);margin-bottom:1rem}
.section-title em{font-style:italic;color:var(--rose2);font-weight:400}
.section-sub{font-size:1rem;color:rgba(26,26,46,.5);line-height:1.8;max-width:500px;font-weight:300}
.services-header{display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:4rem;flex-wrap:wrap;gap:2rem}

.srv-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1.5rem}
.srv-card{background:#fff;border-radius:24px;padding:2.2rem;position:relative;overflow:hidden;cursor:pointer;transition:transform .3s cubic-bezier(.25,1,.5,1),box-shadow .3s}
.srv-card::before{content:'';position:absolute;inset:0;background:linear-gradient(135deg,var(--card-c1,rgba(168,216,234,.15)),var(--card-c2,rgba(255,211,182,.1)));opacity:0;transition:opacity .3s}
.srv-card:hover{transform:translateY(-6px);box-shadow:0 24px 60px rgba(26,26,46,.1)}
.srv-card:hover::before{opacity:1}
.srv-icon{width:52px;height:52px;border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:1.4rem;margin-bottom:1.5rem}
.srv-title{font-family:'Playfair Display',serif;font-size:1.3rem;font-weight:700;color:var(--ink);margin-bottom:.75rem}
.srv-desc{font-size:.88rem;line-height:1.8;color:rgba(26,26,46,.55);font-weight:300}
.srv-arrow{position:absolute;bottom:1.8rem;right:2rem;width:32px;height:32px;border-radius:50%;background:rgba(26,26,46,.06);display:flex;align-items:center;justify-content:center;font-size:.8rem;transition:all .25s}
.srv-card:hover .srv-arrow{background:var(--ink);color:#fff;transform:translate(2px,-2px)}

/* ── ABOUT ────────────────────── */
.about-wrap{max-width:1400px;margin:0 auto;padding:6rem 4rem}
.about-intro{display:grid;grid-template-columns:1fr 1.1fr;gap:7rem;align-items:center;margin-bottom:8rem}
.about-img-stack{position:relative;height:540px}
.img-card{position:absolute;border-radius:24px;overflow:hidden}
.img-main{inset:0;background:linear-gradient(135deg,#e8d5c4,#c4b5d4);top:0;left:0;right:60px;bottom:60px;display:flex;align-items:center;justify-content:center}
.img-accent{bottom:0;right:0;width:200px;height:200px;background:linear-gradient(135deg,var(--aurora2),var(--aurora3));display:flex;align-items:center;justify-content:center;box-shadow:0 20px 40px rgba(26,26,46,.12)}
.img-inner{font-family:'Playfair Display',serif;font-size:1.1rem;font-style:italic;color:var(--ink2);text-align:center;padding:2rem;line-height:1.6}
.img-stat{font-family:'Playfair Display',serif;font-size:2.5rem;font-weight:900;color:var(--ink);text-align:center;line-height:1}
.img-stat-l{font-size:.7rem;font-weight:500;letter-spacing:.15em;text-transform:uppercase;color:rgba(26,26,46,.5);margin-top:.4rem}

.about-content{display:flex;flex-direction:column;gap:2rem}
.about-quote{font-family:'Cormorant Garamond',serif;font-size:2rem;font-style:italic;line-height:1.5;color:var(--ink);font-weight:300;position:relative;padding-left:1.5rem;border-left:2px solid var(--rose)}
.about-body{font-size:1rem;line-height:1.9;color:rgba(26,26,46,.6);font-weight:300}

.values-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1.5rem;margin-top:1rem}
.val-item{padding:1.5rem;background:#fff;border-radius:16px;box-shadow:0 4px 20px rgba(26,26,46,.05)}
.val-num{font-family:'Playfair Display',serif;font-size:2rem;font-weight:900;color:var(--rose);line-height:1}
.val-label{font-size:.8rem;font-weight:500;color:rgba(26,26,46,.5);margin-top:.3rem;letter-spacing:.06em}

/* TEAM */
.team-section{padding:6rem 4rem;background:#fff;position:relative;z-index:1}
.team-section::before{content:'';position:absolute;top:0;left:0;right:0;height:100%;background:linear-gradient(180deg,var(--cream) 0%,#fff 10%,#fff 90%,var(--cream) 100%);pointer-events:none}
.team-inner{max-width:1400px;margin:0 auto;position:relative;z-index:1}
.team-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:1.5rem;margin-top:4rem}
.team-card{text-align:center;padding:2rem 1.5rem;border-radius:20px;background:var(--cream);transition:transform .3s,box-shadow .3s;cursor:pointer}
.team-card:hover{transform:translateY(-4px);box-shadow:0 16px 40px rgba(26,26,46,.08)}
.team-avatar{width:88px;height:88px;border-radius:50%;margin:0 auto 1.2rem;display:flex;align-items:center;justify-content:center;font-family:'Playfair Display',serif;font-size:1.8rem;font-weight:700;color:#fff}
.team-name{font-family:'Playfair Display',serif;font-size:1.1rem;font-weight:700;color:var(--ink);margin-bottom:.3rem}
.team-role{font-size:.75rem;font-weight:500;letter-spacing:.12em;text-transform:uppercase;color:rgba(26,26,46,.4)}

/* ── CONTACT ──────────────────── */
.contact-outer{min-height:calc(100vh - var(--nav-h));display:grid;grid-template-columns:1fr 1fr}
.contact-left{background:var(--ink);color:#fff;padding:6rem 4rem;display:flex;flex-direction:column;justify-content:center;position:relative;overflow:hidden}
.contact-left::before{content:'';position:absolute;top:-200px;right:-200px;width:500px;height:500px;background:radial-gradient(circle,rgba(232,146,124,.2),transparent 70%);border-radius:50%}
.contact-left::after{content:'';position:absolute;bottom:-100px;left:-100px;width:400px;height:400px;background:radial-gradient(circle,rgba(126,200,227,.15),transparent 70%);border-radius:50%}
.cl-content{position:relative;z-index:1}
.cl-eyebrow{font-size:.7rem;font-weight:500;letter-spacing:.25em;text-transform:uppercase;color:rgba(255,255,255,.4);margin-bottom:1.5rem}
.cl-heading{font-family:'Playfair Display',serif;font-size:clamp(2.5rem,5vw,4.5rem);font-weight:900;line-height:1;margin-bottom:2rem;color:#fff}
.cl-heading em{font-style:italic;color:var(--rose)}
.cl-desc{font-size:.95rem;line-height:1.9;color:rgba(255,255,255,.5);margin-bottom:3rem;font-weight:300;max-width:420px}
.cl-items{display:flex;flex-direction:column;gap:1.5rem}
.cl-item{display:flex;align-items:center;gap:1.2rem}
.cl-icon{width:44px;height:44px;border-radius:12px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.1);display:flex;align-items:center;justify-content:center;font-size:1.1rem;flex-shrink:0}
.cl-text-label{font-size:.65rem;font-weight:500;letter-spacing:.15em;text-transform:uppercase;color:rgba(255,255,255,.3);margin-bottom:.2rem}
.cl-text-val{font-size:.95rem;color:rgba(255,255,255,.85)}

.contact-right{padding:6rem 4rem;display:flex;flex-direction:column;justify-content:center;background:var(--cream)}
.form-heading{font-family:'Playfair Display',serif;font-size:1.6rem;font-weight:700;color:var(--ink);margin-bottom:.5rem}
.form-sub{font-size:.85rem;color:rgba(26,26,46,.45);margin-bottom:2.5rem;font-weight:300}
.form-row{display:grid;grid-template-columns:1fr 1fr;gap:1.2rem}
.field{display:flex;flex-direction:column;gap:.5rem;margin-bottom:1.2rem}
.field label{font-size:.72rem;font-weight:500;letter-spacing:.12em;text-transform:uppercase;color:rgba(26,26,46,.45)}
.field input,.field textarea,.field select{background:#fff;border:1.5px solid rgba(26,26,46,.1);border-radius:12px;padding:.85rem 1.1rem;font-size:.92rem;font-family:'DM Sans',sans-serif;color:var(--ink);outline:none;transition:border-color .2s,box-shadow .2s;width:100%}
.field input:focus,.field textarea:focus{border-color:var(--rose);box-shadow:0 0 0 3px rgba(232,146,124,.12)}
.field input::placeholder,.field textarea::placeholder{color:rgba(26,26,46,.25)}
.field textarea{resize:vertical;min-height:120px}
.submit{width:100%;padding:1.05rem;background:var(--ink);color:#fff;border:none;border-radius:100px;font-family:'DM Sans',sans-serif;font-size:.82rem;font-weight:500;letter-spacing:.12em;text-transform:uppercase;cursor:pointer;transition:all .3s;margin-top:.5rem;position:relative;overflow:hidden}
.submit::before{content:'';position:absolute;inset:0;background:var(--rose2);transform:translateX(-100%);transition:transform .35s cubic-bezier(.25,1,.5,1)}
.submit:hover::before{transform:translateX(0)}
.submit span{position:relative;z-index:1}
.submit.ok{background:var(--sage2)}
.badge-row{display:flex;gap:.8rem;flex-wrap:wrap;margin-top:2rem}
.trust-badge{display:flex;align-items:center;gap:.5rem;background:#fff;border:1px solid rgba(26,26,46,.08);border-radius:100px;padding:.4rem 1rem;font-size:.72rem;color:rgba(26,26,46,.55)}
.tb-dot{width:6px;height:6px;border-radius:50%;background:var(--sage2)}

/* FOOTER */
footer{background:var(--ink);color:rgba(255,255,255,.3);padding:3rem 4rem;display:flex;justify-content:space-between;align-items:center;position:relative;z-index:1}
footer .f-logo{font-family:'Cormorant Garamond',serif;font-size:1.4rem;font-weight:600;color:rgba(255,255,255,.7)}
footer .f-logo em{font-style:italic;color:var(--rose)}
footer p{font-size:.75rem;letter-spacing:.06em}

/* TRANSITIONS */
.page-enter{animation:fadeUp .5s cubic-bezier(.25,1,.5,1) both}
@keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}

@media(max-width:900px){
  nav{padding:0 1.5rem}
  .hero{grid-template-columns:1fr;padding:3rem 1.5rem;gap:3rem}
  .hero-right{height:300px}
  .services{padding:5rem 1.5rem}
  .srv-grid{grid-template-columns:1fr}
  .about-wrap{padding:4rem 1.5rem}
  .about-intro{grid-template-columns:1fr;gap:3rem}
  .about-img-stack{height:280px}
  .team-section{padding:4rem 1.5rem}
  .team-grid{grid-template-columns:repeat(2,1fr)}
  .contact-outer{grid-template-columns:1fr}
  .contact-left{padding:4rem 1.5rem}
  .contact-right{padding:4rem 1.5rem}
  footer{flex-direction:column;gap:1rem;text-align:center;padding:2rem 1.5rem}
  .values-grid{grid-template-columns:1fr 1fr}
}
`;

function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const ring = useRef({ x: 0, y: 0 });
  const hover = useRef(false);

  useEffect(() => {
    const move = e => { pos.current = { x: e.clientX, y: e.clientY }; };
    const over = e => {
      if (e.target.closest("button,a,[data-hover]")) { hover.current = true; ringRef.current?.classList.add("hover"); }
      else { hover.current = false; ringRef.current?.classList.remove("hover"); }
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    let id;
    const animate = () => {
      ring.current.x += (pos.current.x - ring.current.x) * 0.12;
      ring.current.y += (pos.current.y - ring.current.y) * 0.12;
      if (dotRef.current) dotRef.current.style.transform = `translate(${pos.current.x}px,${pos.current.y}px) translate(-50%,-50%)`;
      if (ringRef.current) ringRef.current.style.transform = `translate(${ring.current.x}px,${ring.current.y}px) translate(-50%,-50%)`;
      id = requestAnimationFrame(animate);
    };
    animate();
    return () => { window.removeEventListener("mousemove", move); window.removeEventListener("mouseover", over); cancelAnimationFrame(id); };
  }, []);

  return (
    <>
      <div className="cursor cursor-dot" ref={dotRef} />
      <div className="cursor cursor-ring" ref={ringRef} />
    </>
  );
}

function AuroraBg() {
  return (
    <div className="aurora-bg">
      <div className="aurora-blob ab1" />
      <div className="aurora-blob ab2" />
      <div className="aurora-blob ab3" />
      <div className="aurora-blob ab4" />
    </div>
  );
}

function SparkLine({ data, color }) {
  const max = Math.max(...data);
  return (
    <div className="fc-sparkline">
      {data.map((v, i) => (
        <div key={i} className="spark-bar" style={{ height: `${(v / max) * 100}%`, background: color, opacity: i === data.length - 1 ? 1 : 0.4 + (i / data.length) * 0.4 }} />
      ))}
    </div>
  );
}

function MiniBar({ label, pct, color }) {
  const [w, setW] = useState(0);
  useEffect(() => { const t = setTimeout(() => setW(pct), 400 + Math.random() * 200); return () => clearTimeout(t); }, [pct]);
  return (
    <div>
      <div className="fc-mini-label"><span>{label}</span><span>{pct}%</span></div>
      <div className="fc-bar"><div className="fc-bar-fill" style={{ width: `${w}%`, background: color }} /></div>
    </div>
  );
}

const MARQUEE_ITEMS = ["Creative Studio", "Digital Design", "Web Development", "Brand Identity", "Motion Design", "UI/UX Research", "Product Strategy", "Visual Systems"];

function HomePage({ setPage }) {
  return (
    <div className="page page-enter">
      <section className="hero">
        <div className="hero-left">
          <div className="hero-eyebrow"><span className="eyebrow-dot" />Creative Design Studio — Est. 2019</div>
          <h1 className="hero-h1">
            We craft<br />
            <span className="italic">beautiful</span><br />
            <span className="stroke">digital</span><br />
            things.
          </h1>
          <p className="hero-desc">Luxury interfaces and strategic design for brands that refuse to be ordinary. Your vision, rendered extraordinary.</p>
          <div className="hero-actions">
            <button className="btn-fill" data-hover onClick={() => setPage("about")}>View Our Work</button>
            <button className="btn-ghost" data-hover onClick={() => setPage("contact")}>Start a Project <span className="arrow-icon">→</span></button>
          </div>
        </div>

        <div className="hero-right">
          <div className="float-card fc1" style={{ "--delay": "0s" }}>
            <div className="fc-tag rose">Performance</div>
            <div className="fc-num">98.4</div>
            <div className="fc-label">Satisfaction Score</div>
            <SparkLine data={[60, 72, 68, 85, 79, 92, 88, 98]} color="#e8927c" />
          </div>
          <div className="float-card fc2">
            <div className="fc-tag sky">Projects</div>
            <div className="fc-num">247</div>
            <div className="fc-label">Delivered this year</div>
            <div className="fc-bar-row">
              <MiniBar label="On time" pct={96} color="#7ec8e3" />
              <MiniBar label="Under budget" pct={88} color="#a8d8ea" />
            </div>
          </div>
          <div className="float-card fc3">
            <div className="fc-tag sage">Growth</div>
            <div className="fc-num">+340%</div>
            <div className="fc-label">Avg. client revenue uplift</div>
            <div className="fc-bar-row">
              <MiniBar label="Design impact" pct={92} color="#8fbc8b" />
            </div>
          </div>
        </div>
      </section>

      <div className="marquee-wrap">
        <div className="marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} className="marquee-item">{item}<span className="marquee-dot">✦</span></span>
          ))}
        </div>
      </div>

      <section className="services">
        <div className="services-header">
          <div>
            <div className="section-badge">✦ What We Do</div>
            <h2 className="section-title">Services that <em>move</em> people.</h2>
          </div>
          <p className="section-sub">Every pixel has purpose. Every interaction tells a story. We build the connection between your brand and your audience.</p>
        </div>
        <div className="srv-grid">
          {[
            { icon: "✦", bg: "#fde8e0", c1: "rgba(232,146,124,.2)", c2: "rgba(255,211,182,.15)", title: "Brand Identity", desc: "Strategy-led identities that crystallise who you are and why it matters. From logo to language, we build systems that scale." },
            { icon: "◎", bg: "#e0f0f8", c1: "rgba(168,216,234,.25)", c2: "rgba(126,200,227,.1)", title: "UI/UX Design", desc: "Interfaces that feel inevitable. We research, prototype, and refine until every flow is frictionless and every screen is beautiful." },
            { icon: "❋", bg: "#e8f5e0", c1: "rgba(143,188,139,.2)", c2: "rgba(196,230,203,.15)", title: "Web Development", desc: "Production-grade code that matches the design pixel-perfect. Performant, accessible, and built to evolve with your business." },
            { icon: "⬡", bg: "#f0e8f5", c1: "rgba(212,165,201,.2)", c2: "rgba(168,130,195,.1)", title: "Motion & Animation", desc: "Movement that communicates. We add kinetic life to your interfaces, making complex ideas feel simple and delightful." },
            { icon: "◈", bg: "#fef5e0", c1: "rgba(201,169,110,.2)", c2: "rgba(239,210,120,.15)", title: "Strategy & Research", desc: "We don't guess. Deep user research and competitive analysis ensures every decision is grounded in evidence." },
            { icon: "◉", bg: "#e0e8f5", c1: "rgba(126,144,220,.2)", c2: "rgba(168,200,234,.1)", title: "Design Systems", desc: "Scalable component libraries that empower your team to move fast without breaking things. Built once, used everywhere." },
          ].map((s, i) => (
            <div className="srv-card" key={i} style={{ "--card-c1": s.c1, "--card-c2": s.c2 }} data-hover>
              <div className="srv-icon" style={{ background: s.bg, color: "#1a1a2e", fontSize: "1.2rem" }}>{s.icon}</div>
              <h3 className="srv-title">{s.title}</h3>
              <p className="srv-desc">{s.desc}</p>
              <div className="srv-arrow">→</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function AboutPage() {
  const bars = [
    { label: "Design Excellence", pct: 97, color: "#e8927c" },
    { label: "Client Retention", pct: 94, color: "#7ec8e3" },
    { label: "On-time Delivery", pct: 96, color: "#8fbc8b" },
    { label: "NPS Score", pct: 91, color: "#c9a96e" },
  ];
  const [widths, setWidths] = useState(bars.map(() => 0));
  useEffect(() => {
    const t = setTimeout(() => setWidths(bars.map(b => b.pct)), 300);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="page page-enter">
      <div className="about-wrap">
        <div className="about-intro">
          <div className="about-img-stack">
            <div className="img-card img-main">
              <div className="img-inner">"Design is the silent ambassador<br />of your brand."</div>
            </div>
            <div className="img-card img-accent">
              <div>
                <div className="img-stat">5+</div>
                <div className="img-stat-l" style={{ textAlign: "center", marginTop: ".4rem" }}>Years of<br />Excellence</div>
              </div>
            </div>
          </div>
          <div className="about-content">
            <div className="section-badge">✦ Our Story</div>
            <blockquote className="about-quote">We started with a question: why does so much digital design feel forgettable?</blockquote>
            <p className="about-body">In 2019, a small group of designers and engineers decided to do something about it. We built Lumière as an antidote to generic — a studio obsessed with craft, strategy, and the spaces between pixels.</p>
            <p className="about-body">Today we work with ambitious brands across fintech, lifestyle, and technology, bringing the same obsessive care to every touchpoint. Not just beautiful — but purposeful. Not just functional — but memorable.</p>
            <div className="values-grid">
              {[["247", "Projects"], ["98%", "Satisfaction"], ["40+", "Awards"]].map(([n, l]) => (
                <div className="val-item" key={l}>
                  <div className="val-num">{n}</div>
                  <div className="val-label">{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ marginBottom: "5rem" }}>
          <div className="section-badge" style={{ marginBottom: "1.5rem" }}>✦ Performance</div>
          <h2 className="section-title" style={{ marginBottom: "3rem" }}>Numbers that <em>speak</em>.</h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem 5rem" }}>
            {bars.map((b, i) => (
              <div key={i}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: ".8rem", marginBottom: ".6rem", fontWeight: 500 }}>
                  <span style={{ color: "rgba(26,26,46,.65)" }}>{b.label}</span>
                  <span style={{ color: b.color }}>{b.pct}%</span>
                </div>
                <div style={{ height: "5px", background: "rgba(26,26,46,.06)", borderRadius: "3px", overflow: "hidden" }}>
                  <div style={{ height: "100%", borderRadius: "3px", background: b.color, width: `${widths[i]}%`, transition: "width 1.6s cubic-bezier(.25,1,.5,1)" }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="team-section">
        <div className="team-inner">
          <div style={{ textAlign: "center", marginBottom: "1rem" }}>
            <div className="section-badge" style={{ margin: "0 auto 1.5rem" }}>✦ The People</div>
            <h2 className="section-title" style={{ justifyContent: "center" }}>Meet the <em>minds</em> behind it.</h2>
          </div>
          <div className="team-grid">
            {[
              { name: "Aria Chen", role: "Creative Director", init: "AC", color: "#e8927c" },
              { name: "Marcus Lee", role: "Lead Engineer", init: "ML", color: "#7ec8e3" },
              { name: "Sofia Rossi", role: "UX Strategist", init: "SR", color: "#8fbc8b" },
              { name: "James Park", role: "Motion Designer", init: "JP", color: "#c9a96e" },
            ].map((m) => (
              <div className="team-card" key={m.name} data-hover>
                <div className="team-avatar" style={{ background: m.color }}>{m.init}</div>
                <div className="team-name">{m.name}</div>
                <div className="team-role">{m.role}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", budget: "", message: "" });
  const [ok, setOk] = useState(false);
  const handleSubmit = e => {
    e.preventDefault();
    setOk(true);
    setTimeout(() => setOk(false), 3500);
  };
  return (
    <div className="page page-enter">
      <div className="contact-outer">
        <div className="contact-left">
          <div className="cl-content">
            <p className="cl-eyebrow">✦ Get In Touch</p>
            <h2 className="cl-heading">Let's build something <em>extraordinary</em>.</h2>
            <p className="cl-desc">Tell us about your project. We read every message and respond within 24 hours. No agencies, no middlemen — just the people who'll actually do the work.</p>
            <div className="cl-items">
              {[
                { icon: "✉", label: "Email Us", val: "hello@lumiere.studio" },
                { icon: "◎", label: "Location", val: "Remote — Worldwide" },
                { icon: "◷", label: "Response Time", val: "Within 24 hours" },
                { icon: "✦", label: "Status", val: "Accepting new projects" },
              ].map(item => (
                <div className="cl-item" key={item.label}>
                  <div className="cl-icon">{item.icon}</div>
                  <div>
                    <div className="cl-text-label">{item.label}</div>
                    <div className="cl-text-val">{item.val}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="contact-right">
          <h3 className="form-heading">Start a Conversation</h3>
          <p className="form-sub">Fill in the details below and we'll be in touch.</p>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="field">
                <label>Your Name</label>
                <input placeholder="Jane Smith" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
              </div>
              <div className="field">
                <label>Email Address</label>
                <input type="email" placeholder="jane@brand.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
              </div>
            </div>
            <div className="field">
              <label>Project Budget</label>
              <select value={form.budget} onChange={e => setForm({ ...form, budget: e.target.value })} style={{ background: "#fff", border: "1.5px solid rgba(26,26,46,.1)", borderRadius: "12px", padding: ".85rem 1.1rem", fontSize: ".92rem", fontFamily: "'DM Sans',sans-serif", color: form.budget ? "#1a1a2e" : "rgba(26,26,46,.25)", outline: "none", width: "100%", cursor: "pointer" }}>
                <option value="" disabled>Select a range</option>
                <option>Under $5,000</option>
                <option>$5,000 – $15,000</option>
                <option>$15,000 – $50,000</option>
                <option>$50,000+</option>
              </select>
            </div>
            <div className="field">
              <label>Tell Us About Your Project</label>
              <textarea placeholder="Share your vision, goals, timeline — as much or as little as you like..." value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
            </div>
            <button type="submit" className={`submit${ok ? " ok" : ""}`} data-hover>
              <span>{ok ? "✓ Message received — we'll be in touch!" : "Send Message"}</span>
            </button>
          </form>
          <div className="badge-row">
            {["Confidential", "No spam", "Response in 24h"].map(b => (
              <div className="trust-badge" key={b}><span className="tb-dot" />{b}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState("home");
  return (
    <>
      <style>{G}</style>
      <Cursor />
      <AuroraBg />
      <nav>
        <div className="logo" onClick={() => setPage("home")} data-hover>Lumi<em>ère</em></div>
        <div className="nav-links">
          {["home", "about", "contact"].map(p => (
            <button key={p} className={`nav-link${page === p ? " on" : ""}`} onClick={() => setPage(p)} data-hover>
              {p.charAt(0).toUpperCase() + p.slice(1)}
            </button>
          ))}
          <button className="nav-cta" onClick={() => setPage("contact")} data-hover>Start a Project</button>
        </div>
      </nav>
      {page === "home" && <HomePage setPage={setPage} />}
      {page === "about" && <AboutPage />}
      {page === "contact" && <ContactPage />}
      <footer>
        <div className="f-logo">Lumi<em>ère</em></div>
        <p>© 2025 Lumière Studio. All rights reserved.</p>
        <p>Crafted with obsession.</p>
      </footer>
    </>
  );
}
