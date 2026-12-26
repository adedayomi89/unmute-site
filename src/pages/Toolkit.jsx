import React, { useState } from "react";
import { PageHero } from "../components/page.jsx";
import { Words, Photo } from "../components/ui.jsx";
import { Sim, Pause, Stepper, PlatformTabs } from "../components/widgets.jsx";
import { SCRIPTS, HELPLINES, EMERGENCY, TOOLKITS } from "../content.js";

function Script({ s }) {
  const [c, setC] = useState(false);
  const copy = async () => { try { await navigator.clipboard.writeText(s[1].replace(/[“”]/g, "")); setC(true); setTimeout(() => setC(false), 1800); } catch {} };
  return <div className="script rv"><span className="mono">{s[0]}</span><q>{s[1]}</q>{s[2] && <small>Naija Pidgin: “{s[2]}”</small>}<button className="link copy" onClick={copy}>{c ? "Copied ✓" : "Copy words"}</button></div>;
}

export default function Toolkit() {
  return (
    <>
      <PageHero no="03" eyebrow="The digital toolkit" title="You don't have to be powerless." serifFrom={5} lead="Practical, safe ways to respond when you see online hate, so you always know exactly what you can do." />
      <section className="sheet dark round-top" style={{ marginTop: "-2.5rem" }}>
        <div className="wrap"><div className="eyebrow mono">01 · The five-step UNMUTE. response</div><Words className="lg" text="Pause. Assess. Support. Report. Educate." serifFrom={4} /><div style={{ marginTop: "3.5rem" }}><Stepper /></div></div>
      </section>
      <section className="sheet" style={{ background: "var(--navy2)" }}>
        <div className="wrap split" style={{ alignItems: "center" }}>
          <div><div className="eyebrow mono">Step 01 in practice</div><Words className="lg" text="Pause before you post." serifFrom={2} /><p className="lead rv" style={{ marginTop: "1.5rem" }}>A ten-second breath is the cheapest, fastest tool you have.</p></div>
          <div style={{ display: "grid", placeItems: "center" }}><Pause /></div>
        </div>
      </section>
      <section className="sheet limebg">
        <div className="wrap">
          <div className="eyebrow mono">02 · Interactive simulator</div>
          <Words className="lg" text="What would you do?" serifFrom={3} />
          <p style={{ margin: "1.2rem 0 3rem", maxWidth: "46ch" }}>Three realistic situations. Choose your response and see how it plays out, using the 5-step framework.</p>
          <Sim />
        </div>
      </section>
      <section className="sheet ivory">
        <div className="wrap">
          <div className="eyebrow mono">03 · Report it right</div>
          <Words className="lg" text="Where the report button lives." serifFrom={4} />
          <div style={{ marginTop: "3rem" }}><PlatformTabs /></div>
        </div>
      </section>
      <section className="sheet dark">
        <div className="wrap">
          <div className="eyebrow mono">04 · Intervention scripts</div>
          <Words className="lg" text="Words for when you can't find them." serifFrom={5} />
          <div className="scripts-dark" style={{ marginTop: "3rem" }}>{SCRIPTS.map((s) => <Script s={s} key={s[0]} />)}</div>
        </div>
      </section>
      <section className="sheet ivory">
        <div className="wrap">
          <div className="eyebrow mono">05 · Free downloads</div>
          <Words className="lg" text="Take the toolkit with you." serifFrom={3} />
          <div className="dl-list">{TOOLKITS.map((t) => <a key={t.file} className="dl rv" href={t.file} download><span className="mono">{t.audience}</span><b>{t.title}</b><span className="mono">PDF ↓</span></a>)}</div>
        </div>
      </section>
      <section className="sheet dark">
        <div className="wrap split top">
          <div><div className="eyebrow mono">06 · When it's more than words</div><Words className="lg" text="You're not alone." serifFrom={2} />
            <p className="lead rv" style={{ marginTop: "1.5rem" }}>If online abuse is affecting your wellbeing, or you're being threatened, talk to a trusted adult and use a support line. Threats and stalking can also be reported to the police.</p></div>
          <div className="hl" style={{ gridTemplateColumns: "1fr" }}>
            {HELPLINES.map((h) => <a key={h.name} href={`tel:${h.tel}`}><b>{h.name}</b><span>{h.detail}</span><em>{h.show}</em></a>)}
            <a href={`tel:${EMERGENCY.tel}`}><b style={{ color: "var(--coral)" }}>{EMERGENCY.name}</b><span>If anyone is in immediate danger</span><em>{EMERGENCY.show}</em></a>
          </div>
        </div>
      </section>
    </>
  );
}
