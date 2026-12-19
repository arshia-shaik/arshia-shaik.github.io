/* eslint-disable */
/* ─── Arshia Shaik · portfolio ─────────────────────────────────────────────
 One story-scroll page + a full-screen "Present" mode (press P, or open
 the page with #present). All content lives in data/*.js.
 ──────────────────────────────────────────────────────────────────────── */

const { useState, useEffect, useRef, useCallback } = React;
const P = window.PORTFOLIO;

const imgPath = (p, f) => `assets/projects/${p.folder}/${f}`;
const projectById = (id) => P.projects.find((p) => p.n === id);
const titleOf = (p) => `${p.title[0]} ${p.title[1]}`;
const featuredProjects = () => P.projects.filter((p) => p.featured).sort((a, b) => a.featured - b.featured);
const slug = (p) => (p.title[0] + " " + p.title[1]).toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const fmtYM = (d) => { const [y, m] = d.split("."); return m ? `${MONTHS[+m - 1]} ${y}` : d; };

/* reveal-on-scroll: any element with .rv fades up once it enters view */
function useReveal(dep) {
 useEffect(() => {
 const els = document.querySelectorAll(".rv:not(.in)");
 if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("in")); return; }
 const io = new IntersectionObserver((entries) => {
 entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
 }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
 els.forEach((e) => io.observe(e));
 return () => io.disconnect();
 }, [dep]);
}


/* =================================================================== */
/* LIVE BITS: in-view hook, decode text, dot field, terminal */
/* =================================================================== */
const REDUCED = typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

function useInView(ref, threshold = 0.35) {
 const [v, setV] = useState(false);
 useEffect(() => {
 const el = ref.current;
 if (!el || !("IntersectionObserver" in window)) { setV(true); return; }
 const io = new IntersectionObserver(([e]) => setV(e.isIntersecting), { threshold });
 io.observe(el);
 return () => io.disconnect();
 }, [ref, threshold]);
 return v;
}

/* text that scrambles through glyphs and resolves left to right */
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789#%&*+=<>/\\";
function Decode({ text, delay = 0, speed = 28, className = "" }) {
 const ref = useRef(null);
 const seen = useInView(ref, 0.2);
 const [out, setOut] = useState(REDUCED ? text : text.replace(/\S/g, "\u00a0"));
 const done = useRef(false);
 useEffect(() => {
 if (!seen || done.current || REDUCED) return;
 done.current = true;
 let frame = 0, raf, t0;
 const total = text.length;
 const tick = (t) => {
 if (!t0) t0 = t;
 if (t - t0 < delay) { raf = requestAnimationFrame(tick); return; }
 frame++;
 const solved = Math.floor(frame / (speed / 16));
 let str = "";
 for (let i = 0; i < total; i++) {
 const c = text[i];
 if (i < solved || c === " ") str += c;
 else if (i < solved + 6) str += GLYPHS[(Math.random() * GLYPHS.length) | 0];
 else str += "\u00a0";
 }
 setOut(str);
 if (solved < total) raf = requestAnimationFrame(tick); else setOut(text);
 };
 raf = requestAnimationFrame(tick);
 /* safety net: always land on the real text, even if frames are throttled */
 const safe = setTimeout(() => { cancelAnimationFrame(raf); setOut(text); }, delay + total * speed + 600);
 /* if interrupted (scrolled away, unmounted), finish instantly, never leave it scrambled */
 return () => { cancelAnimationFrame(raf); clearTimeout(safe); setOut(text); };
 }, [seen, text, delay, speed]);
 return <span ref={ref} className={`decode ${className}`} aria-label={text}><span aria-hidden="true">{out}</span></span>;
}

/* dot grid on a canvas: dots near the cursor get pushed away and darken */
function DotField() {
 const ref = useRef(null);
 useEffect(() => {
 const cv = ref.current; if (!cv) return;
 const ctx = cv.getContext("2d");
 let w, h, dpr, dots = [], raf = 0, running = true;
 const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999 };
 const GAP = 26, R = 150;
 const build = () => {
 dpr = Math.min(2, window.devicePixelRatio || 1);
 const r = cv.getBoundingClientRect(); w = r.width; h = r.height;
 cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
 dots = [];
 for (let y = GAP / 2; y < h; y += GAP) for (let x = GAP / 2; x < w; x += GAP) dots.push({ x, y, ox: 0, oy: 0 });
 };
 const draw = () => {
 mouse.x += (mouse.tx - mouse.x) * 0.18; mouse.y += (mouse.ty - mouse.y) * 0.18;
 ctx.clearRect(0, 0, w, h);
 let moving = Math.abs(mouse.tx - mouse.x) > 0.5;
 for (const d of dots) {
 const dx = d.x - mouse.x, dy = d.y - mouse.y, dist = Math.hypot(dx, dy);
 let tx = 0, ty = 0, a = 0.16, s = 1.1;
 if (dist < R) {
 const f = 1 - dist / R, k = f * f * 16;
 tx = (dx / (dist || 1)) * k; ty = (dy / (dist || 1)) * k;
 a = 0.16 + f * 0.7; s = 1.1 + f * 1.3;
 }
 d.ox += (tx - d.ox) * 0.2; d.oy += (ty - d.oy) * 0.2;
 if (Math.abs(tx - d.ox) > 0.05) moving = true;
 /* fade toward edges so it sits behind the copy softly */
 const edge = Math.min(1, d.y / 60, (h - d.y) / 160);
 ctx.fillStyle = `rgba(10,10,11,${a * Math.max(0, edge)})`;
 ctx.fillRect(d.x + d.ox - s / 2, d.y + d.oy - s / 2, s, s);
 }
 raf = moving && running ? requestAnimationFrame(draw) : 0;
 };
 const kick = () => { if (!raf && running) raf = requestAnimationFrame(draw); };
 const onMove = (e) => { const r = cv.getBoundingClientRect(); mouse.tx = e.clientX - r.left; mouse.ty = e.clientY - r.top; if (mouse.x < -999) { mouse.x = mouse.tx; mouse.y = mouse.ty; } kick(); };
 const onLeave = () => { mouse.tx = mouse.ty = -9999; kick(); };
 const onResize = () => { build(); kick(); };
 build(); draw();
 if (!REDUCED) { window.addEventListener("mousemove", onMove, { passive: true }); document.addEventListener("mouseleave", onLeave); }
 window.addEventListener("resize", onResize);
 return () => { running = false; cancelAnimationFrame(raf); window.removeEventListener("mousemove", onMove); document.removeEventListener("mouseleave", onLeave); window.removeEventListener("resize", onResize); };
 }, []);
 return <canvas ref={ref} className="dotfield" aria-hidden="true" />;
}

/* terminal that types a command, prints output, then moves to the next */
function Terminal({ lines }) {
 const [i, setI] = useState(0);
 const [typed, setTyped] = useState(REDUCED ? lines[0][0] : "");
 const [showOut, setShowOut] = useState(REDUCED);
 const [hist, setHist] = useState([]);
 useEffect(() => {
 if (REDUCED) return;
 const [cmd] = lines[i];
 let n = 0, t;
 setTyped(""); setShowOut(false);
 const type = () => {
 n++; setTyped(cmd.slice(0, n));
 if (n < cmd.length) t = setTimeout(type, 28 + Math.random() * 45);
 else t = setTimeout(() => { setShowOut(true); t = setTimeout(next, 2600); }, 320);
 };
 const next = () => { setHist((h) => [...h, lines[i]].slice(-1)); setI((v) => (v + 1) % lines.length); };
 t = setTimeout(type, i === 0 && hist.length === 0 ? 900 : 250);
 return () => clearTimeout(t);
 }, [i]);
 return (
 <div className="term mono" aria-live="off">
 <div className="term-bar"><span /><span /><span /><b>~/arshia — zsh</b></div>
 <div className="term-body">
 {hist.map(([c, o], k) => (
 <div className="term-old" key={k}><div><span className="pr">$</span> {c}</div><div className="out">{o}</div></div>
 ))}
 <div><span className="pr">$</span> {typed}{!showOut && <span className="caret" />}</div>
 {showOut && <div className="out">{lines[i][1]}<span className="caret" /></div>}
 </div>
 </div>
 );
}

/* =================================================================== */
/* NAV */
/* =================================================================== */
const NAV = [
 ["work", "Work"],
 ["experience", "Experience"],
 ["research", "Research"],
 ["skills", "Skills"],
 ["contact", "Contact"],
];

function Nav({ onPresent, onCmdk }) {
 const [scrolled, setScrolled] = useState(false);
 const [active, setActive] = useState("");
 useEffect(() => {
 const onScroll = () => {
 setScrolled(window.scrollY > 24);
 let cur = "";
 for (const [id] of NAV) {
 const el = document.getElementById(id);
 if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) cur = id;
 }
 setActive(cur);
 };
 onScroll();
 window.addEventListener("scroll", onScroll, { passive: true });
 return () => window.removeEventListener("scroll", onScroll);
 }, []);
 return (
 <nav className={`nav ${scrolled ? "is-scrolled" : ""}`}>
 <a href="#top" className="nav-brand">Arshia Shaik<span className="dot">.</span></a>
 <div className="nav-links">
 {NAV.map(([id, label]) => (
 <a key={id} href={`#${id}`} className={active === id ? "on" : ""}>{label}</a>
 ))}
 </div>
 <div className="nav-actions">
 <button className="cmdk-btn hide-sm" onClick={onCmdk} title="Command palette"><span>Search</span><kbd>{/Mac/.test(navigator.platform) ? "⌘" : "Ctrl"} K</kbd></button>
 <a className="btn ghost sm hide-sm" href={P.hero.resumeUrl} target="_blank" rel="noopener">Resume</a>
 <button className="btn sm" onClick={onPresent} title="Full-screen walkthrough (P)">
 <span className="play" aria-hidden="true">▶</span> Present
 </button>
 </div>
 </nav>
 );
}

/* =================================================================== */
/* HERO */
/* =================================================================== */
function Hero() {
 const h = P.hero;
 return (
 <header className="hero" id="top">
 <DotField />
 <div className="wrap hero-grid">
 <div className="hero-copy">
 <div className="eyebrow rv"><span className="live" />{h.status} · {h.locale}</div>
 <h1 className="hero-name">
 <Decode text="Arshia" delay={150} /> <em><Decode text="Shaik" delay={420} /></em><span className="accent">.</span>
 </h1>
 <p className="hero-role rv">{h.role} <span className="sep">/</span> {h.headline}</p>
 <p className="hero-tag rv">{h.tagline}</p>
 <div className="hero-cta rv">
 <a className="btn" href={h.resumeUrl} target="_blank" rel="noopener">View resume <span aria-hidden="true">↗</span></a>
 <a className="btn ghost" href={`mailto:${h.email}`}>Email me</a>
 <a className="icon-link" href={h.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn">in</a>
 <a className="icon-link" href={h.github} target="_blank" rel="noopener" aria-label="GitHub">gh</a>
 </div>
 <div className="rv"><Terminal lines={h.terminal} /></div>
 <div className="hint mono rv"><kbd>{/Mac/.test(navigator.platform) ? "⌘" : "Ctrl"}</kbd><kbd>K</kbd> search everything · <kbd>P</kbd> present</div>
 </div>
 <div className="hero-portrait rv">
 <div className="portrait-frame">
 <img src={h.portrait} alt="Arshia Shaik" />
 </div>
 <div className="portrait-tag">
 <span className="mono">M.S. CS · USC</span>
 <span className="mono dim">GPA 3.83 · 2026</span>
 </div>
 </div>
 </div>
 <div className="wrap proof">
 {h.proof.map((s, i) => (
 <div className="proof-card rv" style={{ "--d": `${i * 80}ms` }} key={i}>
 <div className="proof-v"><Decode text={s.v} delay={i * 160} speed={40} /></div>
 <div className="proof-k">{s.k}</div>
 </div>
 ))}
 </div>
 <div className="wrap logos rv">
 <span className="mono dim">Worked with</span>
 {[["keck", "Keck Medicine of USC"], ["usc", "USC"], ["deepmind", "Google DeepMind"], ["anthropic", "Anthropic"], ["techm", "Tech Mahindra"], ["rizee", "RIZEE"]].map(([f, n]) => (
 <span className="logo-chip" key={f}><img src={`assets/orgs/${f}.png`} alt="" />{n}</span>
 ))}
 </div>
 </header>
 );
}

/* =================================================================== */
/* DIAGRAMS (shared by page + slides) */
/* =================================================================== */
const SPIN = "⠋⠙⠹⠸⠼⠴⠦⠧⠇⠏";
/* pipeline diagram that runs: a pulse travels along the wires, each node
   lights up in turn and a log line prints what is happening. Hover a node
   to pause on it. */
function Flow({ steps, loop, fig }) {
 const ref = useRef(null);
 const visible = useInView(ref, 0.4);
 const [active, setActive] = useState(REDUCED ? steps.length - 1 : -1);
 const [hover, setHover] = useState(null);
 const [spin, setSpin] = useState(0);
 const [run, setRun] = useState(0);
 const cur = hover != null ? hover : active;
 useEffect(() => {
 if (REDUCED || !visible || hover != null) return;
 const t = setTimeout(() => {
 setActive((a) => {
 if (a >= steps.length - 1) { setRun((r) => r + 1); return -1; }
 return a + 1;
 });
 }, active === -1 ? 500 : active >= steps.length - 1 ? 2600 : 1300);
 return () => clearTimeout(t);
 }, [visible, active, hover, steps.length]);
 useEffect(() => {
 if (REDUCED || !visible) return;
 const t = setInterval(() => setSpin((v) => (v + 1) % SPIN.length), 90);
 return () => clearInterval(t);
 }, [visible]);
 const finished = active >= steps.length - 1 && hover == null;
 const shown = steps.map((s, i) => ({ ...s, i })).filter((s) => s.i <= Math.min(cur, steps.length - 1)).slice(-3);
 return (
 <figure className="flow running" ref={ref}>
 {fig && (
 <figcaption className="fig mono">
 {fig}
 <span className={`run-state ${finished ? "ok" : ""}`}>{hover != null ? "❚❚ paused" : finished ? "✓ complete" : active < 0 ? "○ idle" : `▶ running ${Math.min(active + 1, steps.length)}/${steps.length}`}</span>
 </figcaption>
 )}
 <div className="flow-row">
 {steps.map((s, i) => {
 const state = i === cur ? "on" : i < cur ? "done" : "";
 return (
 <React.Fragment key={i}>
 <div className={`flow-node ${s.hl ? "hl" : ""} ${state}`} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
 <span className="flow-k mono"><span className="flow-i">{String(i + 1).padStart(2, "0")}</span>{s.k}</span>
 <span className="flow-v">{s.v}</span>
 </div>
 {i < steps.length - 1 && (
 <span className={`flow-wire ${i < cur ? "lit" : ""}`} aria-hidden="true">
 {i === cur - 1 && hover == null && <i key={`${run}-${i}`} />}
 </span>
 )}
 </React.Fragment>
 );
 })}
 </div>
 <div className="flow-log mono" aria-hidden="true">
 {cur < 0 && <div className="dim">$ run {fig ? fig.split("· ").pop() : "pipeline"} …</div>}
 {shown.map((s) => (
 <div key={s.i} className={s.i === cur && !finished ? "now" : ""}>
 <span className="lg-i">[{String(s.i + 1).padStart(2, "0")}]</span>
 <span className="lg-k">{s.k}</span>
 <span className="lg-v">{s.v}</span>
 <span className="lg-s">{s.i === cur && !finished && hover == null ? SPIN[spin] : "✓"}</span>
 </div>
 ))}
 </div>
 {loop && <div className="flow-loop mono"><span aria-hidden="true">↺</span> {loop}</div>}
 </figure>
 );
}

/* compact "how it works" chain for cards */
function Chain({ steps }) {
 if (!steps) return null;
 return (
 <div className="chain" aria-label="How it works">
 {steps.map((s, i) => (
 <React.Fragment key={i}>
 <span className={`chain-step ${s.hl ? "hl" : ""}`} style={{ "--i": i }}><span className="chain-n">{i + 1}</span>{s.k}</span>
 {i < steps.length - 1 && <span className="chain-line" aria-hidden="true" />}
 </React.Fragment>
 ))}
 </div>
 );
}

/* vertical numbered pipeline for the case study */
function Stepper({ steps }) {
 if (!steps) return null;
 return (
 <ol className="stepper">
 {steps.map((s, i) => (
 <li key={i} className={s.hl ? "hl" : ""}>
 <span className="st-n mono">{String(i + 1).padStart(2, "0")}</span>
 <div><span className="st-k mono">{s.k}</span><span className="st-v">{s.v}</span></div>
 </li>
 ))}
 </ol>
 );
}

const KECK_FLOW = [
 { k: "input", v: "Institutional content library" },
 { k: "retrieve", v: "FAISS vector search" },
 { k: "generate", v: "LLM via FastAPI", hl: true },
 { k: "output", v: "Structured material, on demand" },
 { k: "users", v: "Clinical staff, trained & adopted" },
];

const RESEARCH_FLOW = [
 { k: "observe", v: "Agent behavior" },
 { k: "encode", v: "Encoder LLM distills it" },
 { k: "compress", v: "Compact description", hl: true },
 { k: "decode", v: "Frozen decoder(s)" },
 { k: "verify", v: "Reproduce unseen behavior?" },
];

/* =================================================================== */
/* SECTION HEADER */
/* =================================================================== */
function SectionHead({ no, kicker, title, sub }) {
 return (
 <div className="sec-head rv">
 <div className="sec-kicker mono"><span className="no">§{no}</span>{kicker}</div>
 <h2 className="sec-title" dangerouslySetInnerHTML={{ __html: title }} />
 {sub && <p className="sec-sub">{sub}</p>}
 </div>
 );
}

/* =================================================================== */
/* SPOTLIGHTS: Keck (in production) + current research */
/* =================================================================== */
function Spotlights() {
 const keck = P.experiences.find((e) => e.slug === "KECK-25");
 const now = P.experiences.find((e) => e.current);
 const paper = P.research[0];
 return (
 <section className="section" id="impact">
 <div className="wrap">
 <SectionHead no="01" kicker="Impact" title="Shipped into a hospital. <em>Now researching what agents learn.</em>" />

 <article className="spot rv">
 <div className="spot-meta">
 <img className="spot-logo" src={keck.logo} alt="" />
 <div>
 <div className="mono dim">{keck.ts} – {keck.end}</div>
 <h3>{keck.org}</h3>
 <div className="spot-role">{keck.role}</div>
 </div>
 <span className="badge good">In production</span>
 </div>
 <div className="spot-body">
 <div className="spot-story">
 <div className="story-step"><span className="mono">Problem</span><p>Non-technical clinical staff were rebuilding the same structured material by hand, again and again.</p></div>
 <div className="story-step"><span className="mono">Build</span><p>A retrieval-augmented LLM tool that generates that material on demand from the institution's own content library.</p></div>
 <div className="story-step"><span className="mono">Result</span><p>I owned it from discovery to deployment and trained the staff. They adopted it, and it replaced the manual process.</p></div>
 </div>
 <Flow steps={KECK_FLOW} fig="FIG 1.1 · keck_rag_pipeline" />
 <div className="chips">{keck.stack.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
 </div>
 </article>

 <article className="spot spot-alt rv">
 <div className="spot-meta">
 <img className="spot-logo" src={now.logo} alt="" />
 <div>
 <div className="mono dim">{now.ts} – {now.end}</div>
 <h3>{now.role}</h3>
 <div className="spot-role">{now.org}</div>
 </div>
 <span className="badge"><span className="live" />Current</span>
 </div>
 <div className="spot-body">
 <p className="spot-lede">“{paper.title}”</p>
 <p className="spot-text">{now.brief} An encoder LLM writes down what the agent knows; a <strong>frozen</strong> decoder must reproduce behavior it has never seen from that description alone. If it can, the knowledge is real and measurable.</p>
 <Flow steps={RESEARCH_FLOW} fig="FIG 1.2 · frozen_decoder_eval" loop="RL post-training against the frozen decoder blocks collusion · multi-decoder eval checks transfer across models" />
 <div className="chips">{now.stack.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
 </div>
 </article>
 </div>
 </section>
 );
}

/* =================================================================== */
/* PROJECTS */
/* =================================================================== */
/* before/after visual for the clinical bias project (relative numbers only) */
/* coverPos: an object-position like "left top", or "contain <bg color>" to fit
   the whole image (e.g. square logos) on a matching background */
function coverStyle(p) {
 if (!p.coverPos) return null;
 const m = p.coverPos.match(/^contain\s*(.*)$/);
 return m ? { objectFit: "contain", background: m[1] || "#fff" } : { objectPosition: p.coverPos };
}

function BiasViz({ className = "" }) {
 return (
 <div className={`cover cover-type bias ${className}`}>
 <span className="mono dim">Equalized-Odds disparity · relative</span>
 <div className="bias-bars">
 <div className="bias-row"><span className="mono">baseline</span><div className="bias-track"><div className="bias-fill base" style={{ width: "100%" }} /></div><b>1.0×</b></div>
 <div className="bias-row"><span className="mono">mitigated</span><div className="bias-track"><div className="bias-fill" style={{ width: "50%" }} /></div><b className="accent">0.5×</b></div>
 </div>
 <div className="bias-foot">
 <span><b className="accent">−50%</b> disparity</span>
 <span><b>no</b> accuracy loss</span>
 <span><b>5</b> groups</span>
 <span><b>40K+</b> MIMIC-III records</span>
 </div>
 </div>
 );
}

function ProjectCover({ p, className = "" }) {
 if (p.viz === "bias") return <BiasViz className={className} />;
 if (p.imgs && p.imgs.length) {
 return <img className={`cover ${className}`} src={imgPath(p, p.imgs[0])} alt={titleOf(p)} style={coverStyle(p)} />;
 }
 /* no screenshot: render a typographic cover from the metrics */
 return (
 <div className={`cover cover-type ${className}`}>
 <span className="mono dim">{p.tag}</span>
 <div className="ct-metrics">
 {p.metrics.slice(0, 3).map((m) => (
 <div key={m.k}><span className="ct-v">{m.v}</span><span className="ct-k mono">{m.k}</span></div>
 ))}
 </div>
 <span className="ct-title">{p.title[0]} <em>{p.title[1]}</em></span>
 </div>
 );
}

function ProjectLinks({ p }) {
 return (
 <div className="plinks">
 {p.demo && <a className="btn sm" href={p.demo} target="_blank" rel="noopener" onClick={(e) => e.stopPropagation()}>▶ {p.demoLabel || "Live demo"}</a>}
 {p.paper && <a className="btn ghost sm" href={imgPath(p, p.paper)} target="_blank" rel="noopener" onClick={(e) => e.stopPropagation()}>Read paper ↗</a>}
 {p.repo && <a className="btn ghost sm" href={p.repo} target="_blank" rel="noopener" onClick={(e) => e.stopPropagation()}>Code ↗</a>}
 {!p.repo && p.codeNote && <span className="code-note mono">{p.codeNote}</span>}
 </div>
 );
}

function FeaturedProject({ p, i, onOpen }) {
 return (
 <article className={`feat rv ${i % 2 ? "flip" : ""} ${p.wide ? "wide" : ""}`} onClick={() => onOpen(p)}>
 <div className="feat-media"><ProjectCover p={p} /></div>
 <div className="feat-copy">
 <div className="feat-tag mono">{p.year} · {p.tag}</div>
 <h3 className="feat-title">{p.title[0]} <em>{p.title[1]}</em></h3>
 <span className="badge">{p.status}</span>
 <p className="feat-blurb">{p.blurb}</p>
 <Chain steps={p.flow} />
 <div className="metrics">
 {p.metrics.map((m) => (
 <div className="metric" key={m.k}><span className="metric-v">{m.v}</span><span className="metric-k mono">{m.k}</span></div>
 ))}
 </div>
 <div className="feat-foot">
 <button className="text-btn">Case study →</button>
 <ProjectLinks p={p} />
 </div>
 </div>
 </article>
 );
}

function Work({ onOpen }) {
 const featured = featuredProjects();
 return (
 <section className="section" id="work">
 <div className="wrap">
 <SectionHead no="02" kicker="Selected work" title="Projects where the AI <em>has to get it right.</em>" sub="Health information exchange, medical records, ambient clinical documentation, clinical fairness, Alzheimer's care, on-device agents and food access. Click any project for the full story." />
 <div className="feats">
 {featured.map((p, i) => <FeaturedProject key={p.n} p={p} i={i} onOpen={onOpen} />)}
 </div>
 </div>
 </section>
 );
}

function MoreWork({ onOpen }) {
 const rest = P.projects.filter((p) => !p.featured);
 return (
 <section className="section tight" id="more">
 <div className="wrap">
 <SectionHead no="05" kicker="More builds" title="Research, hackathons, <em>and one game.</em>" />
 <div className="grid-cards">
 {rest.map((p) => (
 <article className={`card rv ${p.kind === "fun" ? "fun" : ""}`} key={p.n} onClick={() => onOpen(p)}>
 <div className="card-media"><ProjectCover p={p} /></div>
 <div className="card-body">
 <div className="mono dim">{p.year} · {p.status}</div>
 <h4>{p.title[0]} <em>{p.title[1]}</em></h4>
 <p>{p.blurb}</p>
 <Chain steps={p.flow} />
 <ProjectLinks p={p} />
 </div>
 </article>
 ))}
 </div>
 </div>
 </section>
 );
}

/* key/value spec table for a project */
function SpecSheet({ p }) {
 const rows = [
 ["id", `${p.n} · ${slug(p)}`],
 ["year", p.year],
 ["context", p.tag],
 ["role", p.role],
 ["status", p.status],
 ...p.metrics.map((m) => [m.k, m.v]),
 ["stack", p.stack.join(" · ")],
 ];
 return (
 <table className="spec mono">
 <tbody>{rows.map(([k, v]) => <tr key={k}><th>{k}</th><td>{v}</td></tr>)}</tbody>
 </table>
 );
}

/* modal case study */
function ProjectModal({ p, onClose }) {
 const [shot, setShot] = useState(0);
 useEffect(() => {
 const k = (e) => { if (e.key === "Escape") onClose(); };
 window.addEventListener("keydown", k);
 document.body.style.overflow = "hidden";
 return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; };
 }, [onClose]);
 return (
 <div className="modal" onClick={onClose} role="dialog" aria-modal="true" aria-label={titleOf(p)}>
 <div className="modal-card" onClick={(e) => e.stopPropagation()}>
 <button className="modal-x" onClick={onClose} aria-label="Close">×</button>
 <div className="modal-media">
 {p.imgs && p.imgs.length ? (
 <>
 <img className="modal-shot" src={imgPath(p, p.imgs[shot])} alt="" />
 {p.imgs.length > 1 && (
 <div className="thumbs">
 {p.imgs.map((f, i) => (
 <button key={f} className={i === shot ? "on" : ""} onClick={() => setShot(i)}><img src={imgPath(p, f)} alt="" /></button>
 ))}
 </div>
 )}
 </>
 ) : <ProjectCover p={p} />}
 </div>
 <div className="modal-copy">
 <div className="mono dim">{p.year} · {p.tag}</div>
 <h3>{p.title[0]} <em>{p.title[1]}</em></h3>
 <div className="modal-badges"><span className="badge">{p.status}</span><span className="mono dim">{p.role}</span></div>
 <p className="modal-lede">{p.details}</p>
 {p.flow && <div className="modal-sec"><div className="modal-h mono">How it works</div><Stepper steps={p.flow} /></div>}
 <div className="modal-sec"><div className="modal-h mono">Spec sheet</div><SpecSheet p={p} /></div>
 <div className="modal-h mono">Details</div>
 <ul className="bullets">{p.bullets.map((b, i) => <li key={i}>{b}</li>)}</ul>
 <div className="metrics">
 {p.metrics.map((m) => <div className="metric" key={m.k}><span className="metric-v">{m.v}</span><span className="metric-k mono">{m.k}</span></div>)}
 </div>
 <div className="chips">{p.stack.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
 <ProjectLinks p={p} />
 </div>
 </div>
 </div>
 );
}

/* =================================================================== */
/* EXPERIENCE */
/* =================================================================== */
function Experience() {
 const [openSet, setOpenSet] = useState(() => new Set([P.experiences[0].slug]));
 const toggle = (id) => setOpenSet((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });
 const allOpen = openSet.size === P.experiences.length;
 return (
 <section className="section" id="experience">
 <div className="wrap">
 <SectionHead no="03" kicker="Experience" title="From radar fusion to <em>clinical LLMs.</em>" sub="Five years across defence research, cloud, backend, and healthcare AI." />
 <div className="tl-tools"><button className="text-btn mono" onClick={() => setOpenSet(allOpen ? new Set() : new Set(P.experiences.map((e) => e.slug)))}>{allOpen ? "− collapse all" : "+ expand all"}</button></div>
 <ol className="timeline">
 {P.experiences.map((e) => (
 <li className={`tl rv ${e.current ? "current" : ""} ${openSet.has(e.slug) ? "open" : ""}`} key={e.slug} id={`role-${e.slug}`}>
 <div className="tl-when mono">{e.ts}<br /><span className="dim">→ {e.end}</span></div>
 <div className="tl-dot" aria-hidden="true" />
 <div className="tl-card">
 <div className="tl-head">
 {e.logo && <img src={e.logo} alt="" className="tl-logo" />}
 <div>
 <h3>{e.role}</h3>
 <div className="tl-org">{e.org} <span className="dim">· {e.loc}</span></div>
 </div>
 </div>
 <p className="tl-brief">{e.brief}</p>
 <div className="tl-more"><div><ul className="bullets">{e.bullets.map((b, i) => <li key={i}>{b}</li>)}</ul></div></div>
 <div className="tl-foot">
 <button className="tl-toggle mono" onClick={() => toggle(e.slug)} aria-expanded={openSet.has(e.slug)}>{openSet.has(e.slug) ? "− less" : `+ ${e.bullets.length} details`}</button>
 {e.metrics && e.metrics.map((m) => <span className="stat" key={m.k}><b>{m.v}</b> {m.k}</span>)}
 <span className="grow" />
 <span className="chips small">{e.stack.slice(0, 6).map((t) => <span className="chip" key={t}>{t}</span>)}</span>
 </div>
 </div>
 </li>
 ))}
 </ol>
 </div>
 </section>
 );
}

/* =================================================================== */
/* RESEARCH */
/* =================================================================== */
function Research({ onOpen }) {
 return (
 <section className="section" id="research">
 <div className="wrap">
 <SectionHead no="04" kicker="Research & papers" title="Asking the <em>uncomfortable</em> questions." />
 <div className="papers">
 {P.research.map((r, i) => {
 const proj = r.project && projectById(r.project);
 return (
 <article className="paper rv" key={i} style={{ "--d": `${i * 80}ms` }}>
 <div className="paper-top">
 <span className={`badge ${r.status === "IN PROGRESS" ? "" : "good"}`}>{r.status}</span>
 <span className="mono dim">{r.year}</span>
 </div>
 <h3>{r.title}</h3>
 <div className="mono dim">{r.venue}</div>
 <p>{r.summary}</p>
 <div className="plinks">
 {r.pdf && <a className="btn ghost sm" href={r.pdf} target="_blank" rel="noopener">Read paper ↗</a>}
 {proj && <button className="text-btn" onClick={() => onOpen(proj)}>Project details →</button>}
 </div>
 </article>
 );
 })}
 </div>
 </div>
 </section>
 );
}

/* =================================================================== */
/* HACKATHONS */
/* =================================================================== */
function Hackathons({ onOpen }) {
 return (
 <section className="section tight" id="hackathons">
 <div className="wrap">
 <SectionHead no="06" kicker="Hackathons" title="Five builds, <em>five deadlines.</em>" />
 <div className="hacks">
 {P.hackathons.map((h) => {
 const proj = h.projectId && projectById(h.projectId);
 return (
 <button className="hack rv" key={h.no} onClick={() => proj && onOpen(proj)}>
 <span className="mono dim">{fmtYM(h.date)}</span>
 <span className="hack-event">{h.event}</span>
 <span className="hack-proj">{h.project}</span>
 <span className={`badge ${proj && proj.status.includes("TOP") ? "good" : ""}`}>{proj && proj.status.includes("TOP") ? "TOP BUILD" : h.stamp}</span>
 </button>
 );
 })}
 </div>
 </div>
 </section>
 );
}

/* =================================================================== */
/* SKILLS */
/* =================================================================== */
/* where-used index: match each skill against every project and role.
   A skill label like "AWS (EC2, S3, …)" or "LoRA / QLoRA" is split into
   tokens; any whole-word match counts. ALIAS adds wording used in the copy. */
const ALIAS = {
 "Agents": ["agent", "agentic"],
 "Tool calling": ["tool use", "tool call"],
 "HF Transformers": ["Hugging Face", "Transformers"],
 "Clinical NLP": ["ClinicalBERT", "BioGPT", "clinical language model", "medical-legal"],
 "FHIR R4": ["FHIR"],
 "PostgreSQL": ["Postgres"],
 "LLM-as-judge": ["LLM judge", "LLM-judge"],
 "Hallucination detection": ["can't trace", "planted false sentences"],
 "Next.js": ["Next.js"],
 "Medical imaging": ["fundus", "retinal", "retinopathy"],
 "Fairness evaluation": ["fairness", "Equalized Odds", "Equalized-Odds", "demographic"],
 "Claude / OpenAI / Gemini APIs": ["Claude", "OpenAI", "Gemini"],
};
function skillTokens(label) {
 const base = label.replace(/\bAPIs\b/, "").split(/\s*\/\s*|\s*\(\s*|\s*,\s*|\)/).map((t) => t.trim()).filter((t) => t.length > 1);
 return [...new Set([...base, ...(ALIAS[label] || [])])];
}
const esc = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function whereUsed(label) {
 const res = skillTokens(label).map((t) => new RegExp(`(^|[^A-Za-z0-9])${esc(t)}([^A-Za-z0-9]|$)`, "i"));
 const hit = (txt) => res.some((r) => r.test(txt));
 const out = [];
 P.experiences.forEach((e) => {
 const hay = [e.role, e.brief, ...e.bullets, ...e.stack].join(" · ");
 if (hit(hay)) out.push({ type: "role", id: e.slug, title: e.role, sub: `${e.org} · ${e.ts}`, logo: e.logo });
 });
 P.projects.forEach((p) => {
 const hay = [p.blurb, p.details, ...p.bullets, ...p.stack, ...(p.flow || []).map((f) => f.v)].join(" · ");
 if (hit(hay)) out.push({ type: "project", p, title: titleOf(p), sub: `${p.n} · ${p.year} · ${p.status}` });
 });
 return out;
}

function Skills({ onOpen }) {
 const [sel, setSel] = useState(null);
 const counts = React.useMemo(() => {
 const c = {};
 Object.values(P.skills).forEach((g) => g.items.forEach((s) => { c[s] = whereUsed(s).length; }));
 return c;
 }, []);
 const used = sel ? whereUsed(sel) : [];
 const jumpRole = (id) => {
 const el = document.getElementById(`role-${id}`);
 if (el) { el.scrollIntoView({ behavior: "smooth", block: "center" }); el.classList.add("flash"); setTimeout(() => el.classList.remove("flash"), 1600); }
 };
 return (
 <section className="section" id="skills">
 <div className="wrap">
 <SectionHead no="07" kicker="Toolkit" title="The stack, <em>with receipts.</em>" sub="Click any skill to see exactly where I've used it. Filled = what I reach for daily." />
 <div className="skills-x">
 <div className="skills">
 {Object.entries(P.skills).map(([k, g]) => (
 <div className="skill-group rv" key={k}>
 <h4>{k}</h4>
 <div className="chips">
 {g.items.map((s) => (
 <button key={s} className={`chip skill ${g.hot.includes(s) ? "hot" : ""} ${sel === s ? "sel" : ""} ${counts[s] ? "" : "zero"}`} onClick={() => setSel(sel === s ? null : s)} aria-pressed={sel === s}>
 {s}{counts[s] > 0 && <sup>{counts[s]}</sup>}
 </button>
 ))}
 </div>
 </div>
 ))}
 </div>
 <aside className="where rv" aria-live="polite">
 {!sel ? (
 <div className="where-empty">
 <div className="mono dim">$ grep -r &lt;skill&gt; ./portfolio</div>
 <p>Pick a skill on the left. I'll show every project and role that uses it.</p>
 <div className="where-try">
 {["RAG", "LoRA / QLoRA", "Clinical NLP", "FastAPI"].map((t) => <button key={t} className="chip" onClick={() => setSel(t)}>{t}</button>)}
 </div>
 </div>
 ) : (
 <>
 <div className="where-head">
 <div className="mono dim">$ grep -r "{sel}" ./portfolio</div>
 <h4>{sel}</h4>
 <div className="mono dim">{used.length ? `${used.length} match${used.length > 1 ? "es" : ""}` : "no project on this page lists it yet (coursework / tooling)"}</div>
 </div>
 <div className="where-list">
 {used.map((u) => (
 <button key={u.type + (u.id || u.p.n)} className="where-item" onClick={() => (u.type === "project" ? onOpen(u.p) : jumpRole(u.id))}>
 <span className="mono where-type">{u.type}</span>
 <span className="where-t">{u.title}</span>
 <span className="mono dim where-s">{u.sub}</span>
 <span className="where-go" aria-hidden="true">→</span>
 </button>
 ))}
 </div>
 </>
 )}
 </aside>
 </div>
 </div>
 </section>
 );
}

/* =================================================================== */
/* EDUCATION + CERTS + LEADERSHIP */
/* =================================================================== */
function Credentials() {
 const udemy = P.leadership[0];
 return (
 <section className="section" id="credentials">
 <div className="wrap">
 <SectionHead no="08" kicker="Education & credentials" title="Trained, certified, <em>teaching it forward.</em>" />
 <div className="edu">
 {P.education.map((e) => (
 <article className="edu-card rv" key={e.school}>
 <div className="mono dim">{e.ts} – {e.end}</div>
 <h3>{e.degree}</h3>
 <div className="edu-school">{e.school}</div>
 <div className="edu-gpa"><b>{e.gpa}</b> <span className="dim">{e.track}</span></div>
 <div className="chips small">{e.coursework.map((c) => <span className="chip" key={c}>{c}</span>)}</div>
 </article>
 ))}
 </div>

 <div className="certs">
 {P.certs.map((c) => (
 <a className="cert rv" key={c.code} href={c.url} target="_blank" rel="noopener">
 <img src={c.image} alt="" />
 <span className="cert-name">{c.name}</span>
 <span className="mono dim">{c.org} · {c.date}</span>
 </a>
 ))}
 </div>

 <div className="lead">
 <a className="lead-hero rv" href={udemy.url} target="_blank" rel="noopener">
 <span className="lead-v">11,000+</span>
 <span className="lead-k">learners enrolled in my AWS cloud course on Udemy</span>
 <span className="text-btn">View course ↗</span>
 </a>
 <div className="lead-list rv">
 {P.leadership.slice(1).map((l) => (
 <div className="lead-item" key={l.org + l.role}>
 <span className="lead-mark">{l.mark}</span>
 <div><b>{l.role}</b>, {l.org}<div className="mono dim">{l.when}</div></div>
 </div>
 ))}
 </div>
 </div>

 <div className="writing rv">
 <span className="mono dim">Writing on Medium</span>
 {P.writing.articles.map((a) => (
 <a key={a.title} href={a.url} target="_blank" rel="noopener">{a.title} <span aria-hidden="true">↗</span></a>
 ))}
 </div>
 </div>
 </section>
 );
}

/* =================================================================== */
/* CONTACT */
/* =================================================================== */
function Contact({ onPresent }) {
 const h = P.hero;
 return (
 <section className="section contact" id="contact">
 <div className="wrap">
 <div className="contact-card rv">
 <div className="mono dim"><span className="live" />{h.status}</div>
 <h2>Let's build something <em>that matters.</em></h2>
 <p>{h.locale}. Graduated May 2026. Happy to talk about LLM agents, evaluation, post-training, or clinical AI.</p>
 <div className="hero-cta">
 <a className="btn" href={`mailto:${h.email}`}>{h.email}</a>
 <a className="btn ghost" href={h.linkedin} target="_blank" rel="noopener">LinkedIn ↗</a>
 <a className="btn ghost" href={h.github} target="_blank" rel="noopener">GitHub ↗</a>
 <a className="btn ghost" href={h.resumeUrl} target="_blank" rel="noopener">Resume ↗</a>
 </div>
 </div>
 <footer className="foot mono dim">
 <span className="build"><span>© 2026 Arshia Mubias Shaik</span><span>react 18 · zero build step · data-driven</span><span><kbd>Ctrl</kbd><kbd>K</kbd> search</span></span>
 <button className="text-btn" onClick={onPresent}>▶ Present this portfolio (P)</button>
 </footer>
 </div>
 </section>
 );
}

/* =================================================================== */
/* PRESENT MODE, full-screen slides built from the same data */
/* =================================================================== */
function SlideProject({ p }) {
 return (
 <div className="s-proj-wrap">
 <div className="s-proj">
 <div className="s-proj-copy">
 <div className="s-kicker mono">{p.tag}</div>
 <h2 className="s-title">{p.title[0]} <em>{p.title[1]}</em></h2>
 <span className="badge">{p.status}</span>
 <p className="s-lede">{p.blurb}</p>
 <div className="metrics">{p.metrics.map((m) => <div className="metric" key={m.k}><span className="metric-v">{m.v}</span><span className="metric-k mono">{m.k}</span></div>)}</div>
 </div>
 <div className="s-proj-media"><ProjectCover p={p} /></div>
 </div>
 {p.flow && <div className="s-how"><span className="s-how-h mono">How it works</span><Flow steps={p.flow} fig={`FIG · ${slug(p)}_pipeline`} /></div>}
 </div>
 );
}

/* The deck is deliberately short: no bio (that's the spoken intro), just the
   design pattern, the three flagship systems, the evidence, and what's live. */
const PATTERN_COLS = ["Handoff", "Paper Storm", "Exam Room", "The Trial Room"];
const PATTERN = [
 ["Grounded", "every fact keeps its source", ["document + character span", "cited source lines", "exact sentence + second", "confidence per field"]],
 ["Flags, not guesses", "conflicts surfaced, not smoothed over", ["med conflicts, allergies, missed follow-ups", "providers disagree (50 vs 67 lbs), missing records", "corrections, contradictions, asymmetry", "allergy, interaction, dosage, vitals, age"]],
 ["Verified", "checked before anyone reads it", ["judge model drops unproven sentences", "drops untraceable sentences (6 of 71)", "verbatim in source, or dropped", "abstains below 0.75 instead of guessing"]],
 ["Human decides", "the system never has the last word", ["uncertain matches go to a person", "physician decides impairment & causation", "physician confirms and signs", "flagged cases go to a reviewer"]],
 ["Measured", "synthetic evals, adversarial on purpose", ["125/127 planted errors caught", "183/183 planted falsehoods caught", "60/60 findings · 16/16 probes", "19/19 cases, many adversarial"]],
];
const PROOF_WALL = [
 ["0", "false patient merges", "Handoff · held-out test"],
 ["125/127", "planted errors caught", "Handoff · fact-checker"],
 ["183/183", "planted falsehoods caught", "Paper Storm · verifier"],
 ["98.7%", "page-type accuracy", "Paper Storm · 6,407 scanned pages"],
 ["60/60", "findings correct, ~1 ms per exam", "Exam Room · on-device"],
 ["0.124", "calibration error, under-confident", "Trial Room · measured, not assumed"],
 ["0.705", "readmission AUROC; simple model beat GBM + transformer", "Handoff · held-out"],
 ["−50%", "fairness disparity, no accuracy loss", "Clinical LLMs · MIMIC-III"],
];

function buildSlides() {
 const h = P.hero;
 const keck = P.experiences.find((e) => e.slug === "KECK-25");
 const now = P.experiences.find((e) => e.current);
 const byName = (name) => P.projects.find((p) => p.title[0] === name);
 const S = [];

 S.push({ label: "AI that has to be right", node: (
 <div className="s-center s-open">
 <div className="s-kicker mono">Arshia Shaik · AI/ML engineer · healthcare AI</div>
 <h1 className="s-name">AI that has to <em>be right.</em></h1>
 <p className="s-lede">Four healthcare systems where <b>the model drafts</b>, <b>the system proves</b>, and <b>a human decides</b>.</p>
 <div className="s-open-tags mono">{PATTERN_COLS.map((c, i) => <span key={c} style={{ "--i": i }}>{c}</span>)}</div>
 </div>
 )});

 S.push({ label: "The pattern", node: (
 <div className="s-center">
 <div className="s-kicker mono">The design rule behind all four</div>
 <h2 className="s-title">One pattern, <em>four builds.</em></h2>
 <div className="s-pattern" role="table">
 <div className="sp-row sp-head" role="row">
 <span />
 {PATTERN_COLS.map((c) => <span className="mono" key={c} role="columnheader">{c}</span>)}
 </div>
 {PATTERN.map(([k, sub, cells], r) => (
 <div className="sp-row" role="row" key={k} style={{ "--r": r }}>
 <span className="sp-k" role="rowheader"><b>{String(r + 1).padStart(2, "0")} · {k}</b><i>{sub}</i></span>
 {cells.map((c, ci) => <span className="sp-c" role="cell" key={ci}>{c}</span>)}
 </div>
 ))}
 </div>
 </div>
 )});

 ["Handoff", "Paper Storm", "Exam Room"].forEach((n) => {
 const p = byName(n);
 if (p) S.push({ label: p.title[0], node: <SlideProject p={p} /> });
 });

 S.push({ label: "Evaluated, not asserted", node: (
 <div className="s-center">
 <div className="s-kicker mono">Evidence</div>
 <h2 className="s-title">Evaluated, <em>not asserted.</em></h2>
 <div className="s-wall">
 {PROOF_WALL.map(([v, k, src], i) => (
 <div className="sw-card" key={i} style={{ "--i": i }}>
 <span className="sw-v">{v}</span>
 <span className="sw-k">{k}</span>
 <span className="sw-s mono">{src}</span>
 </div>
 ))}
 </div>
 <div className="mono dim s-foot">Synthetic data unless noted. Each number comes from that project's own evaluation run.</div>
 </div>
 )});

 S.push({ label: "Shipped + next", node: (
 <div className="s-center s-duo">
 <div className="s-kicker mono">Shipped, and what's next</div>
 <h2 className="s-title">Shipped into a hospital. <em>Now researching what agents learn.</em></h2>
 <div className="duo-row">
 <div className="duo-h"><b>Keck Medicine of USC</b><span className="mono dim">{keck.ts} – {keck.end} · RAG tool adopted by clinical staff, replaced a manual workflow</span></div>
 <Flow steps={KECK_FLOW} fig="deployed · keck_rag_pipeline" />
 </div>
 <div className="duo-row">
 <div className="duo-h"><b>Agent learning research, USC</b><span className="mono dim">{now.ts} – now · can a frozen model reproduce what an agent learned from its description alone?</span></div>
 <Flow steps={RESEARCH_FLOW} fig="in progress · frozen_decoder_eval" />
 </div>
 </div>
 )});

 S.push({ label: "See one live", node: (
 <div className="s-center s-close">
 <div className="s-kicker mono">Thank you</div>
 <h2 className="s-name">Want to see <em>one live?</em></h2>
 <div className="s-live">
 {P.projects.filter((p) => p.demo && ["Exam Room", "Paper Storm"].includes(p.title[0])).map((p) => (
 <a key={p.n} href={p.demo} target="_blank" rel="noopener" className="live-item">
 <b>{p.title[0]}</b><span className="mono dim">{p.demo.replace("https://", "")}</span><span aria-hidden="true">↗</span>
 </a>
 ))}
 <div className="live-item static"><b>Handoff · The Trial Room</b><span className="mono dim">walkthrough on request · code available on request</span></div>
 </div>
 <p className="s-lede mono">{h.email}</p>
 <div className="mono dim">arshia-shaik.github.io · linkedin.com/in/arshiamubiasshaik</div>
 </div>
 )});
 return S;
}

function Present({ onExit }) {
 const slides = React.useMemo(buildSlides, []);
 const [i, setI] = useState(() => {
 const m = location.hash.match(/present-(\d+)/);
 return m ? Math.min(slides.length - 1, Math.max(0, +m[1] - 1)) : 0;
 });
 const [overview, setOverview] = useState(false);
 const go = useCallback((n) => setI((cur) => Math.min(slides.length - 1, Math.max(0, typeof n === "function" ? n(cur) : n))), [slides.length]);

 useEffect(() => { history.replaceState(null, "", `#present-${i + 1}`); }, [i]);
 useEffect(() => {
 const k = (e) => {
 if (["ArrowRight", "PageDown", " ", "Enter"].includes(e.key)) { e.preventDefault(); go((c) => c + 1); }
 else if (["ArrowLeft", "PageUp", "Backspace"].includes(e.key)) { e.preventDefault(); go((c) => c - 1); }
 else if (e.key === "Home") go(0);
 else if (e.key === "End") go(slides.length - 1);
 else if (e.key === "Escape") { overview ? setOverview(false) : onExit(); }
 else if (e.key === "g" || e.key === "o") setOverview((v) => !v);
 else if (e.key === "f") {
 if (document.fullscreenElement) document.exitFullscreen();
 else document.documentElement.requestFullscreen && document.documentElement.requestFullscreen();
 }
 };
 window.addEventListener("keydown", k);
 document.body.style.overflow = "hidden";
 return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; };
 }, [go, onExit, overview, slides.length]);

 return (
 <div className="present">
 <div className="present-bar" style={{ width: `${((i + 1) / slides.length) * 100}%` }} />
 {overview ? (
 <div className="overview">
 {slides.map((s, n) => (
 <button key={n} className={n === i ? "on" : ""} onClick={() => { go(n); setOverview(false); }}>
 <span className="mono dim">{String(n + 1).padStart(2, "0")}</span>{s.label}
 </button>
 ))}
 </div>
 ) : (
 <div className="slide" key={i}>{slides[i].node}</div>
 )}
 <div className="present-ctl">
 <button onClick={onExit} className="mono">✕ exit</button>
 <span className="grow" />
 <button onClick={() => setOverview((v) => !v)} className="mono">▦ slides</button>
 <button onClick={() => go(i - 1)} disabled={i === 0} aria-label="Previous slide">←</button>
 <span className="mono">{i + 1} / {slides.length}</span>
 <button onClick={() => go(i + 1)} disabled={i === slides.length - 1} aria-label="Next slide">→</button>
 </div>
 </div>
 );
}

/* =================================================================== */
/* COMMAND PALETTE (⌘K / Ctrl+K) */
/* =================================================================== */
function CommandPalette({ open, onClose, onOpenProject, onPresent }) {
 const [q, setQ] = useState("");
 const [sel, setSel] = useState(0);
 const inputRef = useRef(null);
 const [toast, setToast] = useState("");
 const items = React.useMemo(() => {
 const go = (id) => () => document.getElementById(id) && document.getElementById(id).scrollIntoView({ behavior: "smooth" });
 const h = P.hero;
 return [
 { g: "action", label: "Present portfolio", hint: "P", run: onPresent },
 { g: "action", label: "Open resume (PDF)", hint: "↗", run: () => window.open(h.resumeUrl, "_blank") },
 { g: "action", label: "Copy email address", hint: h.email, run: () => { navigator.clipboard && navigator.clipboard.writeText(h.email); setToast("email copied"); setTimeout(() => setToast(""), 1600); }, keep: true },
 { g: "action", label: "LinkedIn", hint: "↗", run: () => window.open(h.linkedin, "_blank") },
 { g: "action", label: "GitHub", hint: "↗", run: () => window.open(h.github, "_blank") },
 ...[["top", "Top"], ["impact", "Impact"], ["work", "Selected work"], ["experience", "Experience"], ["research", "Research"], ["more", "More builds"], ["hackathons", "Hackathons"], ["skills", "Skills"], ["credentials", "Education & certs"], ["contact", "Contact"]]
 .map(([id, l]) => ({ g: "section", label: l, hint: `#${id}`, run: go(id) })),
 ...P.projects.map((p) => ({ g: "project", label: titleOf(p), hint: `${p.n} · ${p.year}`, run: () => onOpenProject(p), extra: p.stack.join(" ") + " " + p.tag })),
 ];
 }, [onOpenProject, onPresent]);
 const list = items.filter((it) => (it.label + " " + it.hint + " " + (it.extra || "") + " " + it.g).toLowerCase().includes(q.trim().toLowerCase()));

 useEffect(() => { if (open) { setQ(""); setSel(0); setTimeout(() => inputRef.current && inputRef.current.focus(), 10); } }, [open]);
 useEffect(() => { setSel(0); }, [q]);
 if (!open) return null;
 const run = (it) => { if (!it) return; if (!it.keep) onClose(); it.run(); };
 const onKey = (e) => {
 if (e.key === "ArrowDown") { e.preventDefault(); setSel((v) => Math.min(list.length - 1, v + 1)); }
 else if (e.key === "ArrowUp") { e.preventDefault(); setSel((v) => Math.max(0, v - 1)); }
 else if (e.key === "Enter") { e.preventDefault(); run(list[sel]); }
 else if (e.key === "Escape") { e.preventDefault(); onClose(); }
 };
 let lastG = null;
 return (
 <div className="cmdk-wrap" onClick={onClose}>
 <div className="cmdk" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Command palette">
 <div className="cmdk-in">
 <span className="mono dim">›</span>
 <input ref={inputRef} value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={onKey} placeholder="Search projects, sections, actions…  try “lora”, “clinical”, “resume”" />
 <kbd>esc</kbd>
 </div>
 <div className="cmdk-list">
 {list.length === 0 && <div className="cmdk-empty mono dim">no matches</div>}
 {list.map((it, i) => {
 const head = it.g !== lastG; lastG = it.g;
 return (
 <React.Fragment key={it.g + it.label}>
 {head && <div className="cmdk-g mono">{it.g}s</div>}
 <button className={`cmdk-item ${i === sel ? "on" : ""}`} onMouseEnter={() => setSel(i)} onClick={() => run(it)}>
 <span>{it.label}</span><span className="mono dim">{it.hint}</span>
 </button>
 </React.Fragment>
 );
 })}
 </div>
 <div className="cmdk-foot mono dim"><span><kbd>↑</kbd><kbd>↓</kbd> navigate</span><span><kbd>↵</kbd> open</span><span>{toast}</span></div>
 </div>
 </div>
 );
}

/* =================================================================== */
/* APP */
/* =================================================================== */
function App() {
 const [open, setOpen] = useState(null);
 const [cmdk, setCmdk] = useState(false);
 const [presenting, setPresenting] = useState(() => location.hash.startsWith("#present"));
 useReveal(presenting);

 const startPresent = useCallback(() => {
 setOpen(null);
 setPresenting(true);
 try { document.documentElement.requestFullscreen && document.documentElement.requestFullscreen(); } catch (e) {}
 }, []);
 const exitPresent = useCallback(() => {
 setPresenting(false);
 history.replaceState(null, "", location.pathname);
 if (document.fullscreenElement) document.exitFullscreen();
 }, []);

 useEffect(() => {
 const k = (e) => {
 if ((e.metaKey || e.ctrlKey) && (e.key === "k" || e.key === "K")) { e.preventDefault(); if (!presenting) setCmdk((v) => !v); return; }
 if (presenting || open || cmdk) return;
 if (e.target.closest && e.target.closest("input, textarea")) return;
 if ((e.key === "p" || e.key === "P") && !e.metaKey && !e.ctrlKey) startPresent();
 };
 window.addEventListener("keydown", k);
 return () => window.removeEventListener("keydown", k);
 }, [presenting, open, cmdk, startPresent]);

 if (presenting) return <Present onExit={exitPresent} />;

 return (
 <>
 <Nav onPresent={startPresent} onCmdk={() => setCmdk(true)} />
 <main>
 <Hero />
 <Spotlights />
 <Work onOpen={setOpen} />
 <Experience />
 <Research onOpen={setOpen} />
 <MoreWork onOpen={setOpen} />
 <Hackathons onOpen={setOpen} />
 <Skills onOpen={setOpen} />
 <Credentials />
 <Contact onPresent={startPresent} />
 </main>
 {open && <ProjectModal p={open} onClose={() => setOpen(null)} />}
 <CommandPalette open={cmdk} onClose={() => setCmdk(false)} onOpenProject={setOpen} onPresent={startPresent} />
 </>
 );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
