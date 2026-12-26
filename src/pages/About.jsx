import React from "react";
import { Link } from "react-router-dom";
import { PageHero } from "../components/page.jsx";
import { Words, Photo } from "../components/ui.jsx";
import { VALUES, CHARTER, FAQ, FOUNDER_NOTE, SITE } from "../content.js";

export default function About() {
  return (
    <>
      <PageHero no="06" eyebrow="About" title="Built to make kindness louder." serifFrom={3} tone="limebg" lead="UNMUTE. is a Nigerian-focused initiative that helps young people recognise online hate, respond safely and build kinder digital communities." />
      <section className="banner"><Photo slot="about-banner" /></section>
      <section className="sheet dark">
        <div className="wrap split top">
          <div><div className="eyebrow mono">01 · Mission</div><p className="big-s">To equip young Nigerians, and everyone who shares the internet with them, with the <span className="serif lime">understanding, the words and the courage</span> to challenge online hate.</p></div>
          <div><div className="eyebrow mono">Vision</div><p className="note">A digital Nigeria where everyone can speak, learn and belong without being attacked, mocked or silenced.</p>
            <div style={{ marginTop: "3rem" }}><Photo slot="mission-team" cap="Young people, planning to make kindness louder." fig="06" /></div></div>
        </div>
      </section>
      <section className="sheet ivory">
        <div className="wrap split top">
          <div><div className="eyebrow mono">02 · A note from the founder</div><Words className="lg" text="Why I built this." serifFrom={3} /></div>
          <div>{FOUNDER_NOTE.map((p, i) => <p className="rv" key={i} style={{ fontSize: "1.25rem", marginBottom: "1.4rem", maxWidth: "46ch" }}>{p}</p>)}
            <p className="serif" style={{ fontSize: "2rem" }}>{SITE.founder}</p>
            <div style={{ display: "flex", gap: "2rem", marginTop: "1.2rem", flexWrap: "wrap" }}><a className="link" href={SITE.portfolio} target="_blank" rel="noreferrer">Portfolio ↗</a><a className="link" href={SITE.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a><a className="link" href={`mailto:${SITE.email}`}>Email ↗</a></div></div>
        </div>
      </section>
      <section className="sheet limebg">
        <div className="wrap">
          <div className="eyebrow mono">03 · What we stand for</div>
          <ul className="vals">{VALUES.map(([n, d]) => <li className="rv" key={n}><h3>{n}</h3><p style={{ fontSize: "1.15rem" }}>{d}</p></li>)}</ul>
        </div>
      </section>
      <section className="sheet dark">
        <div className="wrap split top">
          <div><div className="eyebrow mono">04 · The charter</div><Words className="lg" text="Eight rules we hold ourselves to." serifFrom={4} /></div>
          <ol className="charter">{CHARTER.map((c) => <li className="rv" key={c}>{c}</li>)}</ol>
        </div>
      </section>
      <section className="sheet dark" style={{ background: "var(--navy2)" }}>
        <div className="wrap split top">
          <div><div className="eyebrow mono">05 · Questions</div><Words className="lg" text="Good questions." serifFrom={1} /></div>
          <div className="faq">{FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
        </div>
      </section>
    </>
  );
}
