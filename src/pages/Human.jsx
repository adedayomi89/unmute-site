import React from "react";
import { PageHero } from "../components/page.jsx";
import { Words, Photo } from "../components/ui.jsx";
import { Reflections, Voices, GapCloser } from "../components/widgets.jsx";
import { GAP, HELPLINES } from "../content.js";

export default function Human() {
  return (
    <>
      <PageHero no="04" eyebrow="The human side" title="Beyond the avatar." serifFrom={2} lead="Behind every profile picture is a real person with feelings, a family and a story. This chapter is for slowing down and feeling that.">
        <div style={{ marginTop: "4rem", maxWidth: 420 }}><Photo slot="human-window" cap="Behind every screen is a real person." fig="04" /></div>
      </PageHero>
      <section className="sheet ivory round-top" style={{ marginTop: "-2.5rem" }}>
        <div className="wrap">
          <div className="eyebrow mono">01 · Reflect</div>
          <Words className="lg" text="One comment. One message. Two different days." serifFrom={3} />
          <p style={{ margin: "1.2rem 0 3rem", maxWidth: "50ch", color: "#4a5b6b" }}>Four questions to sit with. Your words are private on your device unless you choose to share them anonymously.</p>
          <Reflections />
        </div>
      </section>
      <section className="sheet dark">
        <div className="wrap">
          <div className="eyebrow mono">02 · Community voices</div>
          <Words className="lg" text="In their own words." serifFrom={2} />
          <p className="steel" style={{ margin: "1.2rem 0 3rem", maxWidth: "50ch" }}>Anonymous reflections shared by people like you, reviewed before they appear.</p>
          <Voices />
        </div>
      </section>
      <section className="sheet dark" style={{ background: "var(--navy2)" }}>
        <div className="wrap">
          <div className="eyebrow mono">03 · The empathy gap</div>
          <Words className="lg" text="Why we say online what we'd never say in person." serifFrom={5} />
          <p className="steel" style={{ margin: "1.4rem 0", maxWidth: "52ch" }}>Psychologist John Suler called it the online disinhibition effect: six features of online life that loosen the restraints we feel face to face.</p>
          <div className="gap-g">{GAP.map(([n, q, d], i) => <div className="rv" key={n} style={{ "--d": `${i * .06}s` }}><h4>0{i + 1} · {n}</h4><q>{q}</q><p>{d}</p></div>)}</div>
          <div style={{ marginTop: "5rem" }}><GapCloser /></div>
        </div>
      </section>
      <section className="sheet dark">
        <div className="wrap split top">
          <div><div className="eyebrow mono">04 · If this is you</div><Words className="lg" text="Being hurt online is real." serifFrom={3} /></div>
          <div><p className="lead rv" style={{ marginBottom: "2rem" }}>It is not your fault. Save evidence, tell someone you trust, and reach out. These Nigerian support lines are free and confidential.</p>
            <div className="hl" style={{ gridTemplateColumns: "1fr" }}>{HELPLINES.map((h) => <a key={h.name} href={`tel:${h.tel}`}><b>{h.name}</b><span>{h.detail}</span><em>{h.show}</em></a>)}</div></div>
        </div>
      </section>
    </>
  );
}
