import React, { useEffect, useRef, useState } from "react";
import { RECOGNISE, IMPACT_FULL, FRAMEWORK, SIMS, SIM_STEPS, PLATFORM_TABS, TIERS, REFLECT, GAP, CLOSE_GAP, COMMITMENTS, SITE } from "../content.js";
import { db } from "../lib/db.js";
import { isNative, isAndroid } from "../lib/native.js";

const store = {
  get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};
const Bar = ({ v, max }) => <div className="meter"><i style={{ width: `${(v / max) * 100}%` }} /></div>;

/* ---------- Pause ring ---------- */
export function Pause() {
  const [go, setGo] = useState(false), [n, setN] = useState(10), [done, setDone] = useState(false);
  useEffect(() => {
    if (!go) return;
    const id = setInterval(() => setN((v) => { if (v <= 1) { clearInterval(id); setDone(true); setGo(false); return 0; } return v - 1; }), 1000);
    return () => clearInterval(id);
  }, [go]);
  const start = () => { setDone(false); setN(10); setGo(false); requestAnimationFrame(() => setGo(true)); };
  return (
    <div className={`ring ${go ? "go" : ""}`}>
      <svg viewBox="0 0 200 200" aria-hidden="true"><circle className="bg" cx="100" cy="100" r="94" pathLength="1000" /><circle className="fg" cx="100" cy="100" r="94" pathLength="1000" /></svg>
      <button onClick={start} aria-live="polite">{done ? <>Now reply.<small>TAP TO PAUSE AGAIN</small></> : go ? <>{n}<small>{n > 5 ? "BREATHE IN" : "BREATHE OUT"}</small></> : <>Pause<small>TAP · TEN SECONDS</small></>}</button>
    </div>
  );
}

/* ---------- Understand: reveal-the-answer scenarios ---------- */
export function Recognise() {
  const [rev, setRev] = useState({});
  const count = Object.values(rev).filter(Boolean).length, all = count === RECOGNISE.length;
  return (
    <div>
      <div className="prog-row"><span className="steel">Explored</span><b className="lime">{count} / {RECOGNISE.length}</b></div><Bar v={count} max={RECOGNISE.length} />
      <div className="cards2">
        {RECOGNISE.map((r, i) => (
          <article key={r.id} className={`scard rv ${rev[r.id] ? "open" : ""}`} style={{ "--d": `${i * 0.08}s` }}>
            <span className="mono steel">Scenario {i + 1}</span>
            <p className="scard-q">{r.scenario}</p>
            <div className="scard-a">
              {rev[r.id] ? <div className="fadeup"><span className={`chip ${r.tone}`}>{r.tone === "lime" ? "✓" : "!"} {r.verdict}</span><p>{r.answer}</p></div>
                : <button className="outline-btn" onClick={() => setRev((s) => ({ ...s, [r.id]: true }))}>◉ Reveal answer</button>}
            </div>
          </article>
        ))}
      </div>
      {all && <div className="done-banner fadeup"><div><b>You can see the line now.</b><p>Next: learn what to actually do when you spot hate.</p></div><div style={{ display: "flex", gap: "1.2rem", alignItems: "center" }}><button className="link" onClick={() => setRev({})}>↺ Reset</button><a className="pill" style={{ background: "var(--navy)", color: "var(--lime)" }} href="/toolkit">Open the toolkit</a></div></div>}
    </div>
  );
}

/* ---------- Understand: clickable impact rings ---------- */
export function ImpactRings() {
  const [a, setA] = useState("individuals");
  const cur = IMPACT_FULL.find((i) => i.key === a);
  const rings = [["culture", 150], ["communities", 105], ["individuals", 58]];
  const key = (k) => (e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setA(k));
  return (
    <div className="split" style={{ alignItems: "center" }}>
      <svg viewBox="0 0 320 320" className="impact-svg" role="group" aria-label="Impact diagram">
        {rings.map(([k, r]) => <circle key={k} cx="160" cy="160" r={r} className={a === k ? "on" : ""} role="button" tabIndex={0} aria-pressed={a === k} aria-label={IMPACT_FULL.find((i) => i.key === k).label} onClick={() => setA(k)} onKeyDown={key(k)} />)}
        <circle cx="160" cy="160" r="10" fill="#F28B72" /><circle cx="160" cy="160" r="10" fill="#F28B72" className="ping" />
        <text x="160" y="125" textAnchor="middle">Individuals</text><text x="160" y="72" textAnchor="middle">Communities</text><text x="160" y="26" textAnchor="middle">Digital culture</text>
      </svg>
      <div>
        <div className="tabs" role="tablist">{IMPACT_FULL.map((i) => <button key={i.key} role="tab" aria-selected={a === i.key} className={a === i.key ? "on" : ""} onClick={() => setA(i.key)}>{i.label}</button>)}</div>
        <div key={cur.key} className="fadeup" style={{ marginTop: "2.2rem" }}>
          <h3 className="md" style={{ fontSize: "clamp(2rem,4vw,3.6rem)" }}>{cur.label}</h3>
          <p className="lime" style={{ fontSize: "1.3rem", margin: "1rem 0 1.6rem" }}>{cur.lead}</p>
          <ul className="pts">{cur.points.map((p) => <li key={p}><i />{p}</li>)}</ul>
        </div>
      </div>
    </div>
  );
}

/* ---------- Toolkit: framework stepper ---------- */
export function Stepper() {
  const [i, setI] = useState(0), s = FRAMEWORK[i];
  return (
    <div className="split top" style={{ gridTemplateColumns: "5fr 7fr" }}>
      <ol className="fw-list" aria-label="Framework steps">
        {FRAMEWORK.map((f, k) => <li key={f.name}><button aria-current={i === k ? "step" : undefined} className={i === k ? "on" : ""} onClick={() => setI(k)}><span className="mono">0{k + 1}</span><b>{f.name}.</b></button></li>)}
      </ol>
      <div key={s.name} className="fw-panel fadeup">
        <span className="fw-num" aria-hidden="true">0{i + 1}</span>
        <span className="mono lime">Step {i + 1} of 5</span>
        <h3>{s.name}</h3>
        <p className="lead">{s.text}</p>
        <div className="eg"><span className="mono steel">In real life</span><p>{s.example}</p></div>
        <div className="fw-nav"><button disabled={i === 0} onClick={() => setI(i - 1)}>← Previous</button><button className="lime" disabled={i === 4} onClick={() => setI(i + 1)}>Next →</button></div>
      </div>
    </div>
  );
}

/* ---------- Toolkit: simulator with scoring ---------- */
const RATE = { best: ["Best response", "lime", 2], okay: ["It's okay", "steel", 1], harmful: ["Could make it worse", "coral", 0] };
export function Sim() {
  const [idx, setIdx] = useState(0), [choice, setChoice] = useState(null), [ratings, setRatings] = useState([]);
  const fin = idx >= SIMS.length, sim = SIMS[Math.min(idx, SIMS.length - 1)];
  const picked = choice !== null ? sim.options[choice] : null;
  const pts = ratings.reduce((a, r) => a + RATE[r][2], 0), max = SIMS.length * 2;
  const choose = (k) => { if (choice !== null) return; setChoice(k); setRatings((r) => [...r, sim.options[k][1]]); };
  const next = () => { setChoice(null); setIdx((v) => v + 1); };
  const restart = () => { setIdx(0); setChoice(null); setRatings([]); };
  return (
    <div>
      <div className="prog-row"><span className="steel">Progress</span><b className="lime">{ratings.length} / {SIMS.length}</b></div><Bar v={ratings.length} max={SIMS.length} />
      {fin ? (
        <div className="done-card fadeup"><span className="trophy">★</span><p className="score">{pts}<small>/{max}</small></p><h3>{pts === max ? "Certified upstander." : pts >= max / 2 ? "You're on your way." : "Every upstander starts somewhere."}</h3><p>The best responses protect the person targeted, avoid spreading harm and keep you safe. Try again to explore other choices. Every option teaches something.</p><button className="pill" style={{ background: "var(--navy)", color: "var(--lime)" }} onClick={restart}>↺ Try again</button></div>
      ) : (
        <div key={sim.title} className="split top fadeup" style={{ marginTop: "3rem" }}>
          <div>
            <span className="mono lime">Situation {idx + 1} · {sim.title}</span>
            <p className="lead" style={{ margin: "1rem 0 2rem", maxWidth: "34ch" }}>{sim.setup}</p>
            <div className="thread">{sim.thread.map(([w, t], k) => <p key={k} style={{ animationDelay: `${0.2 + k * 0.15}s` }} className="fadeup"><b>{w}</b>{t}</p>)}</div>
          </div>
          <div>
            <div className="mono steel" style={{ marginBottom: ".6rem" }}>What do you do?</div>
            {sim.options.map(([t, v], k) => <button key={k} className={`opt ${choice === k ? "sel" : ""}`} disabled={choice !== null} onClick={() => choose(k)}><span>{t}</span>{picked && choice === k && <span className={`tag ${v}`}>✓</span>}</button>)}
            {picked && (
              <div className="feed fadeup" aria-live="polite">
                <span className={`chip ${RATE[picked[1]][1]}`}>{RATE[picked[1]][0]}</span>
                <p>{picked[2]}</p>
                <div className="steps-used"><span className="mono">Framework steps used:</span>{FRAMEWORK.map((f) => <i key={f.name} className={SIM_STEPS[idx][choice].includes(f.name) ? "on" : ""}>{f.name}</i>)}</div>
                <button className="pill" style={{ background: "var(--navy)", color: "var(--lime)", marginTop: "1rem" }} onClick={next}>{idx === SIMS.length - 1 ? "See my result" : "Next situation"} →</button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- Toolkit: platform tabs ---------- */
export function PlatformTabs() {
  const [p, setP] = useState(0);
  return (
    <div>
      <div className="tabs light" role="tablist">{PLATFORM_TABS.map(([n], i) => <button key={n} role="tab" aria-selected={p === i} className={p === i ? "on" : ""} onClick={() => setP(i)}>{n}</button>)}</div>
      <ol key={p} className="plat-steps fadeup">{PLATFORM_TABS[p][1].map((s, i) => <li key={i}><span className="mono">0{i + 1}</span>{s}</li>)}</ol>
      <p className="mono" style={{ opacity: .6 }}>Menus change often. Look for ⋯, a flag, or Settings → Privacy.</p>
    </div>
  );
}

/* ---------- Take action: engagement tabs ---------- */
export function Pyramid() {
  const [a, setA] = useState(2), t = TIERS[a];
  return (
    <div className="split top">
      <div className="pyr-tabs" role="tablist">
        {[...TIERS].reverse().map((x, ri) => { const i = TIERS.length - 1 - ri; return <button key={x.level} role="tab" aria-selected={a === i} className={a === i ? "on" : ""} style={{ width: `${48 + ri * 17}%` }} onClick={() => setA(i)}>{x.level}</button>; })}
      </div>
      <div key={t.level} className="fadeup">
        <span className="mono">{t.tag}</span>
        <h3 className="md" style={{ margin: ".6rem 0 1rem", fontSize: "clamp(2rem,4.4vw,4rem)" }}>{t.level}</h3>
        <p style={{ fontSize: "1.3rem", maxWidth: "30ch" }}>{t.line}</p>
        <ul className="pts dk">{t.actions.map((x, i) => <li key={x} className="fadeup" style={{ animationDelay: `${0.1 + i * 0.07}s` }}><i />{x}</li>)}</ul>
      </div>
    </div>
  );
}

/* ---------- Human side: empathy-gap closer ---------- */
export function GapCloser() {
  const [on, setOn] = useState([]);
  const closed = on.length === CLOSE_GAP.length, gap = 100 - (on.length / CLOSE_GAP.length) * 100;
  return (
    <div className="gapbox">
      <div>
        <span className="mono lime">Interactive · Close the gap</span>
        <h3>Mindfulness brings the person back into view.</h3>
        <p className="steel">Switch on each habit and watch the distance shrink.</p>
        <div style={{ marginTop: "1.6rem" }}>{CLOSE_GAP.map((p) => { const act = on.includes(p); return <button key={p} className={`tog ${act ? "on" : ""}`} aria-pressed={act} onClick={() => setOn((s) => (act ? s.filter((x) => x !== p) : [...s, p]))}><span>{p}</span><i><b /></i></button>; })}</div>
      </div>
      <div className="gapviz" aria-live="polite">
        <div style={{ gap: `${gap * 2.2 + 8}px` }}>
          <span className="me">You</span><em style={{ width: `${gap * 2.2}px`, opacity: gap > 0 ? 1 : 0 }} /><span className={`them ${closed ? "on" : ""}`}>Them</span>
        </div>
        <p>{closed ? "Gap closed. You can see a person now." : `${on.length} of ${CLOSE_GAP.length} habits switched on`}</p>
      </div>
    </div>
  );
}

/* ---------- Human side: reflections (private or shared) + community voices ---------- */
export function Reflections() {
  const [open, setOpen] = useState(0), [v, setV] = useState(() => store.get("unmute-journal2", {})), [st, setSt] = useState({});
  const upd = (i, t) => { const n = { ...v, [i]: t }; setV(n); store.set("unmute-journal2", n); };
  const share = async (i) => {
    setSt((s) => ({ ...s, [i]: "sending" }));
    try { await db.insert("reflections", { theme: REFLECT[i].title, body: v[i].trim(), approved: false }); setSt((s) => ({ ...s, [i]: "shared" })); }
    catch { setSt((s) => ({ ...s, [i]: "fail" })); }
  };
  return (
    <div className="stories">
      {REFLECT.map((r, i) => {
        const on = open === i, text = v[i] || "";
        return (
          <article key={r.title} className={on ? "on" : ""} onClick={() => !on && setOpen(i)}>
            <div className="st-top"><span className="av">{r.title[0]}</span><span className="mono">Reflection 0{i + 1}</span></div>
            <h3>{r.title}</h3>
            {on ? (
              <div className="fadeup" style={{ animationDelay: ".2s" }}>
                <p className="st-prompt">{r.prompt}</p><p className="steel" style={{ fontSize: ".95rem" }}>{r.nudge}</p>
                <textarea aria-label={`Your reflection on ${r.title}`} value={text} onChange={(e) => upd(i, e.target.value)} maxLength={600} placeholder="Write here. It saves privately on this device as you type." />
                <div className="st-actions">
                  <button className="pill" disabled={text.trim().length < 10 || st[i] === "sending" || st[i] === "shared"} onClick={() => share(i)}>{st[i] === "shared" ? "Shared ✓" : st[i] === "sending" ? "Sharing…" : "Share anonymously"}</button>
                  <span className="mono steel">{st[i] === "shared" ? "Thank you. It appears after a quick review." : st[i] === "fail" ? "Couldn't share right now. Your words are still saved here." : "Private by default. Sharing is optional and anonymous."}</span>
                </div>
              </div>
            ) : <button className="mono more">Open this reflection →</button>}
          </article>
        );
      })}
    </div>
  );
}
export function Voices() {
  const [items, setItems] = useState(null);
  useEffect(() => { db.list("reflections", "approved=eq.true&order=created_at.desc&limit=9").then(setItems).catch(() => setItems([])); }, []);
  if (items === null) return <p className="mono steel">Loading voices…</p>;
  if (!items.length) return <p className="serif" style={{ fontSize: "clamp(1.6rem,3vw,2.6rem)", maxWidth: "26ch", opacity: .6 }}>No shared reflections yet. Yours could be the first voice here.</p>;
  return <div className="voices">{items.map((x, i) => <blockquote key={x.id} className="rv" style={{ "--d": `${i * .07}s` }}>“{x.body}”<small>Anonymous · {x.theme}</small></blockquote>)}</div>;
}

/* ---------- Pledge: 3 steps, card drawn on canvas, counter ---------- */
export function PledgeCounter() {
  const [n, setN] = useState(null), [shown, setShown] = useState(0);
  useEffect(() => { db.rpc("pledge_count").then((v) => setN(Number(v))).catch(() => {}); }, []);
  useEffect(() => { if (n == null) return; let k = 0; const id = setInterval(() => { k += Math.max(1, Math.ceil(n / 30)); if (k >= n) { k = n; clearInterval(id); } setShown(k); }, 30); return () => clearInterval(id); }, [n]);
  if (n == null) return null;
  return <span className="counter"><b>{shown}</b> {n === 1 ? "person has" : "people have"} pledged</span>;
}
export function Pledge({ compact }) {
  const [step, setStep] = useState(0), [name, setName] = useState(""), [sel, setSel] = useState([0, 1]), [url, setUrl] = useState(null), [copied, setCopied] = useState(false);
  const toggle = (i) => setSel((s) => (s.includes(i) ? s.filter((x) => x !== i) : [...s, i]));
  const make = async () => {
    await Promise.all(["700 110px 'Space Grotesk'", "500 40px Inter", "italic 64px 'Instrument Serif'", "500 28px 'JetBrains Mono'"].map((f) => document.fonts?.load(f).catch(() => {})));
    const W = 1080, H = 1350, c = document.createElement("canvas"); c.width = W; c.height = H;
    const g = c.getContext("2d"); g.fillStyle = "#C7F36B"; g.fillRect(0, 0, W, H); g.fillStyle = "#101A24";
    for (let i = 0; i < 38; i++) { const h = 30 + Math.abs(Math.sin(i * 0.5)) * 150 + ((i * 37) % 13) * 4; g.fillRect(70 + i * 25, H - 90 - h, 12, h); }
    g.font = "500 28px 'JetBrains Mono', monospace"; g.fillText("UNMUTE.  PLEDGE CARD", 70, 100);
    g.font = "700 110px 'Space Grotesk', sans-serif"; g.fillText("I COMMIT TO", 70, 250);
    g.font = "500 40px 'Inter', sans-serif";
    [...sel].sort((a, b) => a - b).forEach((k, r) => g.fillText("→  " + COMMITMENTS[k], 70, 345 + r * 78));
    g.font = "italic 64px 'Instrument Serif', serif"; g.fillText(name ? `— ${name}` : "— A kinder internet", 70, H - 270);
    g.font = "500 24px 'JetBrains Mono', monospace"; g.fillText("MAKE KINDNESS LOUDER", 70, H - 30);
    setUrl(c.toDataURL("image/png")); setStep(2);
    db.insert("pledges", { first_name: name.trim().split(" ")[0].slice(0, 40) || null, commitments: sel }).catch(() => {});
  };
  const copy = async () => { try { await navigator.clipboard.writeText(`I just took the UNMUTE. pledge: ${sel.slice(0, 2).map((k) => COMMITMENTS[k].toLowerCase()).join(", ")}${sel.length > 2 ? " and more" : ""}. Make kindness louder. ${location.origin}/take-action`); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch {} };
  return (
    <div className={compact ? "" : "split top"}>
      <div>
        <div className="steps-row mono">{["Your name", "Commitments", "Your card"].map((s, i) => <span key={s} className={i <= step ? "on" : ""}>0{i + 1} {s}</span>)}</div>
        {step === 0 && <div className="fadeup"><label htmlFor="pn">First name (optional, never stored in full)</label><input id="pn" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Ada" maxLength={40} /><button className="pill" style={{ marginTop: "2rem" }} onClick={() => setStep(1)}>Continue →</button></div>}
        {step === 1 && <div className="fadeup"><div className="checks">{COMMITMENTS.map((c, i) => <label key={c}><input type="checkbox" checked={sel.includes(i)} onChange={() => toggle(i)} />{c}</label>)}</div><div style={{ display: "flex", gap: "1.5rem", alignItems: "center", marginTop: "1.6rem" }}><button className="pill" disabled={!sel.length} onClick={make}>Create my card</button><button className="link" onClick={() => setStep(0)}>← Back</button></div></div>}
        {step === 2 && <div className="fadeup"><p className="big-s" style={{ fontSize: "2.2rem" }}>You're in. <span className="serif">Now make it public.</span></p><div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap", marginTop: "1.6rem", alignItems: "center" }}>{isAndroid() ? <span className="mono steel" style={{ maxWidth: "26ch" }}>Take a screenshot of your card to share it.</span> : <a className="pill" href={url} download="UNMUTE-pledge.png">Download card ↓</a>}<button className="link" onClick={copy}>{copied ? "Copied ✓" : "Copy share text"}</button><button className="link" onClick={() => { setStep(1); setUrl(null); }}>Edit</button></div></div>}
      </div>
      <div className="card-out" aria-live="polite">{url ? <img className="fadeup" src={url} alt="Your UNMUTE. pledge card" /> : <p className="serif" style={{ fontSize: "2rem", maxWidth: "16ch", opacity: .5 }}>Choose what you'll actually do. Then make it public.</p>}</div>
    </div>
  );
}
export function PledgeDialog() {
  const [open, setOpen] = useState(false);
  useEffect(() => { const o = () => setOpen(true), k = (e) => e.key === "Escape" && setOpen(false); addEventListener("unmute:pledge", o); addEventListener("keydown", k); return () => { removeEventListener("unmute:pledge", o); removeEventListener("keydown", k); }; }, []);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);
  if (!open) return null;
  return <div className="dlg" role="dialog" aria-modal="true" aria-label="Take the pledge" onClick={() => setOpen(false)}><div className="dlg-in limebg" onClick={(e) => e.stopPropagation()}><button className="x mono" onClick={() => setOpen(false)}>CLOSE ×</button><h2 className="lg" style={{ margin: "1rem 0 2rem" }}>Put your name to it.</h2><Pledge compact /></div></div>;
}

/* ---------- Kindness wall (shared, Supabase) ---------- */
const BAD = /(https?:\/\/|www\.)/i;
export function Wall() {
  const [m, setM] = useState(null), [t, setT] = useState(""), [msg, setMsg] = useState(""), [reported, setReported] = useState(() => store.get("unmute-reported", []));
  useEffect(() => { db.list("wall_messages", "approved=eq.true&order=created_at.desc&limit=48").then(setM).catch(() => { setM([]); setMsg("Couldn't reach the wall just now. Try again later."); }); }, []);
  const add = async (e) => {
    e.preventDefault(); const v = t.trim();
    if (v.length < 2) return; if (BAD.test(v)) return setMsg("Please leave links out of the wall.");
    setMsg("Pinning…");
    try { const r = await db.insert("wall_messages", { body: v.slice(0, 160) }, true); setM((x) => [r[0], ...(x || [])]); setT(""); setMsg("Pinned. Thank you for adding kindness."); }
    catch { setMsg("Couldn't pin that. Please try again."); }
  };
  const report = async (id) => { try { await db.insert("wall_reports", { message_id: id }); } catch {} const n = [...reported, id]; setReported(n); store.set("unmute-reported", n); };
  return (
    <div>
      <form onSubmit={add} style={{ maxWidth: 640 }}>
        <label htmlFor="wm">Write a line of encouragement for anyone who needs it</label>
        <textarea id="wm" value={t} onChange={(e) => setT(e.target.value)} maxLength={160} placeholder="You are not alone. I'm proud of you for speaking up." />
        <div style={{ display: "flex", gap: "1.5rem", alignItems: "center", marginTop: "1.2rem", flexWrap: "wrap" }}><button className="pill">Pin to the wall</button><span className="mono" aria-live="polite" style={{ opacity: .7 }}>{msg}</span></div>
        <p className="mono" style={{ marginTop: "1rem", opacity: .55 }}>Public and anonymous. Please keep it kind: messages with links are blocked and reported ones are hidden.</p>
      </form>
      {m === null ? <p className="mono" style={{ marginTop: "2rem" }}>Loading the wall…</p> : <div className="wall">{m.filter((x) => !reported.includes(x.id)).map((x, i) => <blockquote key={x.id} className="fadeup" style={{ animationDelay: `${Math.min(i, 12) * 0.05}s` }}>{x.body}<small>{new Date(x.created_at || Date.now()).toLocaleDateString()} · <button onClick={() => report(x.id)}>report</button></small></blockquote>)}{!m.length && <p className="serif" style={{ fontSize: "1.8rem", opacity: .6 }}>The wall is empty. Be the first to leave a line.</p>}</div>}
    </div>
  );
}

/* ---------- Ambassador form: saved to Supabase and emailed through Netlify Forms ---------- */
const enc = (d) => Object.keys(d).map((k) => encodeURIComponent(k) + "=" + encodeURIComponent(d[k])).join("&");
export function Ambassador() {
  const [st, setSt] = useState("idle");
  const [f, setF] = useState({ name: "", email: "", role: "Student (JSS / SS)", organisation: "", location: "", motivation: "" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = async (e) => {
    e.preventDefault(); if (e.target.elements["bot-field"]?.value) return; setSt("sending");
    const app = isNative(); // inside the Windows/Android apps, send the email copy to the live site and trust only the database save
    const [a, b] = await Promise.allSettled([db.insert("ambassador_applications", f), fetch(app ? `${SITE.url}/` : "/", { method: "POST", mode: app ? "no-cors" : "same-origin", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: enc({ "form-name": "ambassador", ...f }) })]);
    setSt(a.status === "fulfilled" || (!app && b.status === "fulfilled" && b.value.ok) ? "done" : "fail");
  };
  const mail = `mailto:${SITE.email}?subject=${encodeURIComponent("UNMUTE. Ambassador application")}&body=${encodeURIComponent(Object.entries(f).map(([k, v]) => `${k}: ${v}`).join("\n"))}`;
  if (st === "done") return <p className="big-s fadeup">Thank you, {f.name.split(" ")[0] || "friend"}. <span className="serif lime">We'll be in touch.</span></p>;
  return (
    <form onSubmit={submit} style={{ maxWidth: 720 }}>
      <p hidden><label>Don't fill this out <input name="bot-field" /></label></p>
      <label htmlFor="a1">Full name</label><input id="a1" required value={f.name} onChange={set("name")} />
      <label htmlFor="a2">Email</label><input id="a2" type="email" required value={f.email} onChange={set("email")} />
      <label htmlFor="a3">I am a</label>
      <select id="a3" value={f.role} onChange={set("role")}>{["Student (JSS / SS)", "University or polytechnic student", "Teacher or educator", "Parent or guardian", "Community or faith leader", "Other"].map((o) => <option key={o}>{o}</option>)}</select>
      <label htmlFor="a4">School, organisation or community</label><input id="a4" value={f.organisation} onChange={set("organisation")} />
      <label htmlFor="a5">City and state</label><input id="a5" value={f.location} onChange={set("location")} />
      <label htmlFor="a6">Why do you want to bring UNMUTE. to your space?</label><textarea id="a6" required value={f.motivation} onChange={set("motivation")} maxLength={1500} />
      <button className="pill" style={{ marginTop: "2rem" }} disabled={st === "sending"}>{st === "sending" ? "Sending…" : "Apply to be an ambassador"}</button>
      {st === "fail" && <p className="mono" style={{ marginTop: "1rem" }}>Couldn't send from here. <a href={mail} style={{ textDecoration: "underline" }}>Email your application instead ↗</a></p>}
    </form>
  );
}

/* ---------- Footer newsletter ---------- */
export function Newsletter() {
  const [e, setE] = useState(""), [st, setSt] = useState("idle");
  const go = async (ev) => { ev.preventDefault(); setSt("sending"); try { await db.insert("subscribers", { email: e.trim().toLowerCase() }); setSt("done"); } catch (er) { setSt(String(er.message).includes("409") ? "done" : "fail"); } };
  return st === "done" ? <p className="lime">You're in. Thank you.</p> : (
    <form onSubmit={go} className="news"><label htmlFor="nl">Get new toolkits and campaigns</label><div><input id="nl" type="email" required value={e} onChange={(x) => setE(x.target.value)} placeholder="you@example.com" /><button className="link">{st === "sending" ? "…" : "Join →"}</button></div>{st === "fail" && <small className="coral">Couldn't subscribe right now.</small>}</form>
  );
}
