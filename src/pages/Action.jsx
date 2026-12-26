import React from "react";
import { PageHero } from "../components/page.jsx";
import { Words, Photo } from "../components/ui.jsx";
import { Pledge, PledgeCounter, Pyramid, Wall, Ambassador } from "../components/widgets.jsx";
import { TOOLKITS } from "../content.js";

export default function Action() {
  return (
    <>
      <PageHero no="05" eyebrow="Take action" title="From bystander to upstander." serifFrom={2} lead="Culture changes when people choose not to be passive. Pick your level and start today.">
        <div style={{ marginTop: "3rem" }}><PledgeCounter /></div>
      </PageHero>
      <section className="sheet limebg round-top" style={{ marginTop: "-2.5rem" }}>
        <div className="wrap"><div className="eyebrow mono">01 · The digital pledge</div><Words className="lg" text="Put your name to it." serifFrom={3} /><div style={{ marginTop: "3rem" }}><Pledge /></div></div>
      </section>
      <section className="sheet dark">
        <div className="wrap"><div className="eyebrow mono">02 · The engagement pyramid</div><Words className="lg" text="Every level counts. Climb one." serifFrom={3} /><div style={{ marginTop: "3rem" }}><Pyramid /></div></div>
      </section>
      <section className="sheet ivory">
        <div className="wrap">
          <div className="eyebrow mono">03 · Free toolkits</div>
          <Words className="lg" text="Free tools. Take them anywhere." serifFrom={3} />
          <div className="tk" style={{ marginTop: "3rem" }}>{TOOLKITS.map((t) => <article className="rv" key={t.title}><span className="mono">{t.audience}</span><h4>{t.title}</h4><span className="mono" style={{ opacity: .6 }}>{t.tag}</span><p style={{ marginTop: ".8rem" }}>{t.desc}</p><a className="pill" style={{ background: "var(--navy)", color: "var(--lime)" }} href={t.file} download>Download PDF ↓</a></article>)}</div>
        </div>
      </section>
      <section className="sheet dark">
        <div className="wrap"><div className="eyebrow mono">04 · The kindness wall</div><Words className="lg" text="Leave a line that helps." serifFrom={3} /><div style={{ marginTop: "3rem" }}><Wall /></div></div>
      </section>
      <section className="sheet" style={{ background: "var(--navy2)" }}>
        <div className="wrap split top">
          <div><div className="eyebrow mono">05 · Ambassador programme</div><Words className="lg" text="Bring UNMUTE. to your space." serifFrom={3} /><p className="lead rv" style={{ margin: "1.5rem 0 2.5rem" }}>Schools, universities, mosques, churches, clubs, estates. Tell us where you are, and we'll send you the kit and support to start.</p><Photo slot="action-rally" cap="Culture is what we repeat." fig="05" style={{ maxWidth: 380 }} /></div>
          <Ambassador />
        </div>
      </section>
    </>
  );
}
