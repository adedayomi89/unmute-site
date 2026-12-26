import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Newsletter } from "./widgets.jsx";
import { NAV, SITE, HELPLINES, EMERGENCY, TICKER } from "../content.js";

export const Logo = () => (
  <Link to="/" className="logo" aria-label="UNMUTE. home">
    <i aria-hidden="true"><b style={{ height: 6 }} /><b style={{ height: 14 }} /><b style={{ height: 9 }} /><b style={{ height: 17 }} /></i>
    <span>UNMUTE<em>.</em></span>
  </Link>
);

export function Header() {
  const [hide, setHide] = useState(false), [solid, setSolid] = useState(false), [open, setOpen] = useState(false);
  useEffect(() => {
    let last = 0;
    const f = () => { const y = scrollY; setSolid(y > 40); setHide(y > last && y > 300); last = y; };
    addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);
  return (
    <>
      <header className={`hdr ${hide ? "hide" : ""} ${solid ? "solid" : ""}`}>
        <div className="wrap">
          <Logo />
          <nav className="nav" aria-label="Main">{NAV.map((n) => <NavLink key={n.to} to={n.to} className={({ isActive }) => (isActive ? "on" : "")}>{n.label}</NavLink>)}</nav>
          <button className="burger" onClick={() => setOpen(true)} aria-label="Open menu">MENU +</button>
        </div>
      </header>
      <div className={`menu ${open ? "open" : ""}`} onClick={() => setOpen(false)}>
        <button className="x mono" aria-label="Close menu">CLOSE ×</button>
        {NAV.map((n) => <Link key={n.to} to={n.to}>{n.label}</Link>)}
      </div>
    </>
  );
}

export function Progress() {
  const r = useRef();
  useEffect(() => {
    const f = () => { const h = document.documentElement; r.current.style.width = (scrollY / Math.max(1, h.scrollHeight - innerHeight)) * 100 + "%"; };
    addEventListener("scroll", f, { passive: true }); f();
    return () => removeEventListener("scroll", f);
  }, []);
  return <div className="prog" ref={r} aria-hidden="true" />;
}

export const Words = ({ text, as: T = "h2", className = "", serifFrom }) => {
  const w = text.split(" ");
  return (
    <T className={`words ${className}`} aria-label={text}>
      {w.map((x, i) => (
        <React.Fragment key={i}>
          <span aria-hidden="true"><i style={{ "--i": i }} className={serifFrom != null && i >= serifFrom ? "serif" : ""}>{x}</i></span>{" "}
        </React.Fragment>
      ))}
    </T>
  );
};

export const Photo = ({ slot, cap, fig, className = "", style }) => (
  <figure className={`photo ${className}`} style={style}>
    <div className="ph"><span>PHOTO SLOT · /public/images/{slot}.jpg</span></div>
    <img src={`/images/${slot}.jpg`} alt={cap || ""} loading="lazy" onError={(e) => (e.currentTarget.style.display = "none")} />
    {cap && <figcaption><b>FIG. {fig}</b> {cap}</figcaption>}
  </figure>
);

export const Ticker = () => (
  <div className="ticker" aria-hidden="true"><div>{[...TICKER, ...TICKER, ...TICKER, ...TICKER].map((t, i) => <span key={i}>{t}</span>)}</div></div>
);

export function Wave({ on }) {
  const ref = useRef(), live = useRef(on);
  live.current = on;
  useEffect(() => {
    const c = ref.current, x = c.getContext("2d"), st = { amp: 0.03, mx: 0.5 };
    const rd = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf, t = 0;
    const fit = () => { c.width = c.clientWidth * devicePixelRatio; c.height = c.clientHeight * devicePixelRatio; };
    const mv = (e) => { const r = c.getBoundingClientRect(); st.mx = (e.clientX - r.left) / r.width; };
    fit(); addEventListener("resize", fit); addEventListener("pointermove", mv);
    const loop = () => {
      t += 0.035; st.amp += ((live.current ? 1 : 0.03) - st.amp) * 0.045;
      x.clearRect(0, 0, c.width, c.height);
      const n = Math.max(40, Math.floor(c.width / (11 * devicePixelRatio))), bw = c.width / n;
      for (let i = 0; i < n; i++) {
        const d = Math.abs(i / n - st.mx), boost = Math.exp(-d * d * 45);
        const v = (Math.sin(i * 0.33 + t) * 0.5 + Math.sin(i * 0.11 - t * 1.3) * 0.5 + 1) / 2;
        const hh = Math.max(3 * devicePixelRatio, (0.05 + (v * 0.55 + boost * 0.4) * st.amp) * c.height);
        x.fillStyle = live.current ? "#C7F36B" : "#2C3E52";
        x.fillRect(i * bw + bw * 0.22, (c.height - hh) / 2, bw * 0.56, hh);
      }
      if (!rd) raf = requestAnimationFrame(loop);
    };
    loop();
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", fit); removeEventListener("pointermove", mv); };
  }, []);
  return <canvas ref={ref} className="wavecv" aria-hidden="true" />;
}

export function Footer() {
  const ref = useRef();
  useEffect(() => {
    const f = () => { const r = ref.current?.getBoundingClientRect(); if (!r) return; const p = Math.min(1, Math.max(0, 1 - r.top / innerHeight)); ref.current.querySelector(".big").style.transform = `translateY(${(1 - p) * 40}%)`; };
    addEventListener("scroll", f, { passive: true }); f(); return () => removeEventListener("scroll", f);
  }, []);
  return (
    <>
      <div className="sos">If you or someone near you is in immediate danger, call <a href={`tel:${EMERGENCY.tel}`}>{EMERGENCY.show}</a>. Feeling overwhelmed? Support lines are listed below.</div>
      <footer className="ftr" ref={ref}>
        <div className="wrap">
          <div className="big head" aria-hidden="true">UNMUTE<em>.</em></div>
          <div className="cols">
            <div><h5>Explore</h5><ul>{NAV.map((n) => <li key={n.to}><Link to={n.to}>{n.label}</Link></li>)}</ul><div style={{ marginTop: "1.6rem" }}><Newsletter /></div></div>
            <div><h5>Reach out</h5><ul><li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li><li><a href={SITE.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a></li><li><a href={SITE.portfolio} target="_blank" rel="noreferrer">Founder's portfolio ↗</a></li></ul></div>
            <div><h5>Support lines in Nigeria</h5><ul>{HELPLINES.map((h) => <li key={h.name}><a href={`tel:${h.tel}`}>{h.name}: {h.show}</a></li>)}</ul></div>
          </div>
          <div className="bot"><span>© {new Date().getFullYear()} UNMUTE. {SITE.footerLine}</span><button className="mono" onClick={() => scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top">Back to top ↑</button></div>
        </div>
      </footer>
    </>
  );
}

/* custom cursor ring: swells on clickable things, shrinks on press (fine pointers only) */
export function CursorRing() {
  const r = useRef();
  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let x = -200, y = -200, tx = -200, ty = -200, raf;
    const mv = (e) => { tx = e.clientX; ty = e.clientY; r.current.classList.toggle("hov", !!e.target.closest("a,button,summary,[role=button],input,textarea,select,label")); };
    const dn = () => r.current.classList.add("press"), up = () => r.current.classList.remove("press");
    const loop = () => { x += (tx - x) * 0.2; y += (ty - y) * 0.2; r.current.style.transform = `translate(${x}px,${y}px)`; raf = requestAnimationFrame(loop); };
    addEventListener("pointermove", mv, { passive: true }); addEventListener("pointerdown", dn); addEventListener("pointerup", up); loop();
    r.current.style.opacity = 1;
    return () => { cancelAnimationFrame(raf); removeEventListener("pointermove", mv); removeEventListener("pointerdown", dn); removeEventListener("pointerup", up); };
  }, []);
  return <div ref={r} className="cursor" aria-hidden="true" />;
}

/* short intro splash with the logo bars, shown once per visit */
export function PageLoader() {
  const [show, setShow] = useState(() => !sessionStorage.getItem("unmute-seen"));
  useEffect(() => { if (!show) return; const t = setTimeout(() => { sessionStorage.setItem("unmute-seen", "1"); setShow(false); }, 1500); return () => clearTimeout(t); }, [show]);
  if (!show) return null;
  return <div className="loader" aria-hidden="true"><div className="wm"><i><b /><b /><b /><b /><b /></i><span>UNMUTE<em>.</em></span></div></div>;
}

/* floating pledge button after the first screen */
export function FloatingCTA() {
  const [on, setOn] = useState(false);
  useEffect(() => { const f = () => setOn(scrollY > 700); addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f); }, []);
  return <button className={`fcta ${on ? "on" : ""}`} onClick={() => dispatchEvent(new Event("unmute:pledge"))} aria-label="Take the pledge"><span /> Take the pledge</button>;
}

export function RouteCurtain() {
  const { pathname } = useLocation();
  const label = NAV.find((n) => pathname.startsWith(n.to))?.label || "UNMUTE.";
  return <div className="curtain" key={"c" + pathname} aria-hidden="true"><span className="head">{label}<em>.</em></span></div>;
}

/* hero card: a tiny looping story of one hateful message, one report, one kind reply */
export function LiveThread({ delay = 0 }) {
  const [step, setStep] = useState(matchMedia("(prefers-reduced-motion: reduce)").matches ? 3 : 0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let t; const tick = (s) => { t = setTimeout(() => { const n = s >= 4 ? 0 : s + 1; setStep(n); tick(n); }, s === 0 ? 1200 + delay * 1000 : s >= 3 ? 3600 : 1700); }; tick(0); return () => clearTimeout(t);
  }, [delay]);
  const sh = Math.min(step, 3);
  return (
    <div className="live" aria-hidden="true">
      <div className="live-top"><span className="mono">#class-group-chat</span><span className="mono"><i className="pulse" /> live</span></div>
      <div className="msg">
        <span className="mono">@anon_482</span>
        <div className="blur-bars"><i className={sh >= 1 ? "s1" : ""} /><i className={sh >= 1 ? "s2" : ""} /><i className={sh >= 1 ? "s3" : ""} /></div>
        {sh >= 1 && <span className="shield fadeup">✓ Reported · muted</span>}
      </div>
      {sh >= 2 && <div className="msg me fadeup">that wasn't okay. you alright?</div>}
      {sh >= 3 && <div className="msg fadeup">thanks. I didn't expect anyone to say anything.</div>}
    </div>
  );
}
