import React, { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { Header, Footer, Progress, CursorRing, PageLoader, FloatingCTA, RouteCurtain } from "./components/ui.jsx";
import { PledgeDialog } from "./components/widgets.jsx";
import Home from "./pages/Home.jsx";
import Understand from "./pages/Understand.jsx";
import Toolkit from "./pages/Toolkit.jsx";
import Human from "./pages/Human.jsx";
import Action from "./pages/Action.jsx";
import About from "./pages/About.jsx";

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    scrollTo(0, 0);
    document.body.dataset.tone = ["/understand", "/about"].includes(pathname) ? "lime" : "dark";
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.15 });
    const t = setTimeout(() => document.querySelectorAll(".rv,.words,.rings").forEach((n) => io.observe(n)), 60);
    return () => { clearTimeout(t); io.disconnect(); };
  }, [pathname]);
  return (
    <>
      <a href="#main" className="mono" style={{ position: "absolute", left: "-999px" }}>Skip to content</a>
      <PageLoader /><CursorRing /><Progress /><Header /><FloatingCTA /><PledgeDialog />
      <RouteCurtain />
      <main id="main" key={pathname}>
        <Routes>
          <Route path="/" element={<Home />} /><Route path="/understand" element={<Understand />} /><Route path="/toolkit" element={<Toolkit />} />
          <Route path="/human-side" element={<Human />} /><Route path="/take-action" element={<Action />} /><Route path="/about" element={<About />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
