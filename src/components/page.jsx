import React from "react";
import { Words } from "./ui.jsx";
export const PageHero = ({ no, eyebrow, title, lead, tone = "dark", serifFrom, children }) => (
  <section className={`pagehero ${tone}`}>
    <div className="num" aria-hidden="true">{no}</div>
    <div className="wrap">
      <div className="eyebrow mono">Chapter {no} · {eyebrow}</div>
      <Words as="h1" className="xl" text={title} serifFrom={serifFrom} />
      {lead && <p className="lead rv" style={{ "--d": ".4s" }}>{lead}</p>}
      {children}
    </div>
  </section>
);
