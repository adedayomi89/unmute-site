import React, { useState } from "react";
import { PageHero } from "../components/page.jsx";
import { Words } from "../components/ui.jsx";
import { Recognise, ImpactRings } from "../components/widgets.jsx";
import { FORMS, DISTINCTIONS, CAUSES } from "../content.js";

export default function Understand() {
  const [f, setF] = useState(0);
  return (
    <>
      <PageHero no="02" eyebrow="Understand hate" tone="limebg" title="Know what you're standing against." serifFrom={4} lead="Not every disagreement is hate. But calling something a joke doesn't make discrimination harmless. Here is how to tell the difference." />
      <section className="sheet ivory round-top">
        <div className="wrap">
          <div className="eyebrow mono">01 · Defining online hate</div>
          <p className="lead" style={{ maxWidth: "46ch" }}>Online hate is any communication that attacks, demeans or excludes people because of who they are. Hover or tap a form to see it explained.</p>
          <div className="poster" role="list">{FORMS.map(([n], i) => <button role="listitem" key={n} className={i === f ? "on" : ""} onMouseEnter={() => setF(i)} onFocus={() => setF(i)} onClick={() => setF(i)}>{n}</button>)}</div>
          <p className="poster-desc" aria-live="polite">{FORMS[f][1]}</p>
        </div>
      </section>
      <section className="sheet dark">
        <div className="wrap">
          <div className="eyebrow mono">02 · Interactive · Recognise the difference</div>
          <Words className="lg" text="Is this online hate?" serifFrom={3} />
          <p className="steel" style={{ margin: "1.2rem 0 3rem" }}>Read each scenario, make your call, then reveal the answer.</p>
          <Recognise />
        </div>
      </section>
      <section className="sheet ivory">
        <div className="wrap">
          <div className="eyebrow mono">03 · Four lines worth knowing</div>
          <Words className="lg" text="Not every disagreement is hate." serifFrom={4} />
          <div className="dist" style={{ color: "var(--navy)" }}>{DISTINCTIONS.map(([a, b, n]) => <div className="rv" key={a}><h3><span style={{ color: "var(--deep)" }}>{a}</span><s>≠</s><span className="coral">{b}</span></h3><p style={{ color: "#4a5b6b" }}>{n}</p></div>)}</div>
        </div>
      </section>
      <section className="sheet limebg">
        <div className="wrap">
          <div className="eyebrow mono">04 · Where does it come from?</div>
          <Words className="lg" text="Explained. Never excused." serifFrom={2} />
          <div style={{ marginTop: "3rem" }}>{CAUSES.map(([n, d], i) => <div className="index-row rv" key={n}><span className="mono">0{i + 1}</span><h4>{n}</h4><p>{d}</p></div>)}</div>
        </div>
      </section>
      <section className="sheet dark">
        <div className="wrap">
          <div className="eyebrow mono">05 · Interactive · The impact</div>
          <Words className="lg" text="The ripple nobody sees." serifFrom={2} />
          <p className="steel" style={{ margin: "1.2rem 0 3rem" }}>One comment ripples outward. Select a ring to see who it reaches.</p>
          <ImpactRings />
        </div>
      </section>
    </>
  );
}
