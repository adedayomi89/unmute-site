import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Words, Wave, Ticker, Photo, LiveThread } from "../components/ui.jsx";
import { Pause, PledgeCounter } from "../components/widgets.jsx";
import { TRUTHS, HABITS, STAT, FORMS } from "../content.js";

function ScrollWords({ text, className }) {
  const ref = useRef(); const w = text.split(" ");
  useEffect(() => {
    const f = () => { const r = ref.current.getBoundingClientRect(), p = Math.min(1, Math.max(0, (innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.3))); ref.current.querySelectorAll("span").forEach((s, i) => s.classList.toggle("on", i / w.length < p)); };
    addEventListener("scroll", f, { passive: true }); f(); return () => removeEventListener("scroll", f);
  }, []);
  return <p ref={ref} className={`scroll-words ${className}`} aria-label={text}>{w.map((x, i) => <span key={i} aria-hidden="true">{x} </span>)}</p>;
}

/* three truths: heading sticks, each truth lights up as it crosses the middle of the screen */
function Truths() {
  const refs = useRef([]), [act, setAct] = useState(0);
  useEffect(() => {
    const f = () => {
      let best = 0, bd = 1e9;
      refs.current.forEach((el, i) => { if (!el) return; const r = el.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - innerHeight / 2), p = Math.max(0.18, 1 - d / (innerHeight * 0.6)); el.style.opacity = p; el.style.transform = `translateX(${(1 - p) * 40}px)`; if (d < bd) { bd = d; best = i; } });
      setAct(best);
    };
    addEventListener("scroll", f, { passive: true }); f(); return () => removeEventListener("scroll", f);
  }, []);
  return (
    <section className="sheet dark" style={{ paddingBottom: "4rem" }}>
      <div className="wrap truths">
        <div className="sticky-l">
          <div className="eyebrow mono">02 · Why this matters</div>
          <Words className="lg" text="Three truths we can't scroll past." serifFrom={4} />
          <p className="steel" style={{ marginTop: "1.5rem", maxWidth: "30ch" }}>Every like, share and silence is a signal. Here's why those signals add up.</p>
          <ol className="dots" aria-hidden="true">{TRUTHS.map((_, i) => <li key={i} className={act === i ? "on" : ""}><span className="mono">0{i + 1}</span><i /></li>)}</ol>
        </div>
        <div className="truth-list">{TRUTHS.map(([h, p], i) => <div key={h} ref={(el) => (refs.current[i] = el)} className="truth"><span className="mono lime">0{i + 1}</span><h3>{h}</h3><p>{p}</p></div>)}</div>
      </div>
    </section>
  );
}

export default function Home() {
  const [on, setOn] = useState(false), [f, setF] = useState(0), heroRef = useRef();
  useEffect(() => { const t = setTimeout(() => setOn(true), 6000); return () => clearTimeout(t); }, []);
  useEffect(() => { const h = () => { if (heroRef.current) heroRef.current.style.setProperty("--py", Math.min(scrollY, 900) + "px"); }; addEventListener("scroll", h, { passive: true }); return () => removeEventListener("scroll", h); }, []);
  return (
    <>
      <section className={`hero dark ${on ? "lit" : ""}`} ref={heroRef}>
        <div className="glow" /><div className="hero-img" aria-hidden="true"><Photo slot="hero-portrait" /></div>
        <div className="hero-card" aria-hidden="true"><LiveThread /></div>
        <div className="wrap hero-in">
          <div className="state mono" aria-live="polite"><b />{on ? "Live. You're unmuted." : "Muted. Most of us stay here."}</div>
          <h1 className="xl">The internet doesn't have to be a <span className="serif">cruel place.</span></h1>
          <button className="mute" aria-pressed={on} onClick={() => setOn((v) => !v)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5z" />{on ? <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" /> : <path d="m16 9 5 6m0-6-5 6" />}</svg>
            {on ? "Mute again" : "Press to unmute"}
          </button>
          <Wave on={on} />
        </div>
        <div className="scrollcue mono">Scroll ↓</div>
      </section>
      <Ticker />

      <section className="sheet ivory round-top" style={{ marginTop: "-1rem" }}>
        <div className="wrap">
          <div className="eyebrow mono">01 · The problem is closer than you think</div>
          <ScrollWords className="big-s" text="Behind every screen is a human being. Online hate chips away at confidence, wellbeing and belonging, and at whether people keep showing up at all." />
          <div className="split top" style={{ marginTop: "5rem" }}>
            <div className="rv">
              <p className="mono">What it can look like. Select to learn more</p>
              <p className="lead" style={{ margin: "1.6rem 0", maxWidth: "30ch" }}>{STAT.text}</p>
              <a className="link" href={STAT.href} target="_blank" rel="noreferrer">{STAT.src} ↗</a>
            </div>
            <div>
              <div className="mono" style={{ display: "flex", justifyContent: "space-between", marginBottom: "1rem" }}><span>Forms of online hate</span><span>{String(f + 1).padStart(2, "0")} / {String(FORMS.length).padStart(2, "0")}</span></div>
              <ul className="forms">{FORMS.map(([n, d], i) => <li key={n} className={f === i ? "on" : ""}><button onMouseEnter={() => setF(i)} onFocus={() => setF(i)} onClick={() => setF(i)}><span className="mono">0{i + 1}</span><b>{n}</b></button><p>{d}</p></li>)}</ul>
              <Link className="link" to="/understand" style={{ marginTop: "2rem" }}>Learn to recognise it ↗</Link>
            </div>
          </div>
        </div>
      </section>

      <Truths />

      <section className="dark" style={{ paddingBottom: 0 }}>
        <div className="wrap" style={{ margin: "3rem auto 2rem" }}><div className="eyebrow mono">03 · Small actions. Real impact.</div><Words className="lg" text="You don't need a platform to make a difference." serifFrom={6} /></div>
        <div className="bands">{HABITS.map((h, i) => <Link to={h.to} className="band" key={i}><Photo slot={h.img} /><div className="in"><span className="n mono">0{i + 1}</span><h3>{h.word}</h3><p>{h.line}</p></div></Link>)}</div>
      </section>

      <section className="sheet ivory">
        <div className="wrap split" style={{ alignItems: "center" }}>
          <Photo slot="hero-friends" cap="Different people. Same internet. Shared responsibility." fig="02" style={{ maxWidth: 480 }} />
          <div><div className="eyebrow mono">04 · Introducing UNMUTE.</div><Words className="lg" text="Find your voice. Use it wisely." serifFrom={3} /><p className="lead rv" style={{ margin: "2rem 0" }}>A youth-focused movement that helps Nigerians recognise online hate, respond safely and make kindness the louder voice. Free tools, honest practice and a community that expects better.</p><div style={{ display: "flex", gap: "2rem", flexWrap: "wrap", alignItems: "center" }}><Link className="pill" to="/toolkit">Open the toolkit</Link><PledgeCounter /></div></div>
        </div>
      </section>

      <section className="sheet dark" style={{ background: "var(--navy2)" }}>
        <div className="wrap split" style={{ alignItems: "center" }}>
          <div><div className="eyebrow mono">05 · Try it now</div><Words className="lg" text="Ten seconds is all it takes." /><p className="lead rv" style={{ marginTop: "1.5rem" }}>Next time something online makes your blood rise, give yourself one slow breath cycle before you type. Try it here.</p></div>
          <div style={{ display: "grid", placeItems: "center" }}><Pause /></div>
        </div>
      </section>

      <section className="sheet limebg" style={{ overflow: "hidden", position: "relative" }}>
        <div className="num" aria-hidden="true">→</div>
        <div className="wrap">
          <Words className="xl" text="Write the next chapter of the internet." serifFrom={6} />
          <div style={{ display: "flex", gap: "1.2rem", flexWrap: "wrap", marginTop: "3rem" }}>
            <button className="pill" style={{ background: "var(--navy)", color: "var(--lime)" }} onClick={() => dispatchEvent(new Event("unmute:pledge"))}>Take the pledge</button>
            <Link className="pill ghost" to="/toolkit">Open the toolkit</Link>
          </div>
        </div>
      </section>
    </>
  );
}
