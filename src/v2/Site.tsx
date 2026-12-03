"use client";
// V2 page shell: loads settings, runs the preloader, smooth scroll, cursor and motion,
// and renders the "Atur" panel for switching sections, layouts and motion.
import { Fragment, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { DEFAULTS, NAV_VARIANTS, SECTION_LABELS, VARIANTS, decode, encode, type Section, type SiteConfig } from "./config";
import { runMotion, gsap, ScrollTrigger } from "./motion";
import { studio } from "./content";
import { Closing, Faq, Hero, Intro, Nav, Process, Services, Studio, Work } from "./sections";

const STORE = "agency-v11";

function renderSection(s: Section, motion: boolean) {
  switch (s.id) {
    case "hero": return <Hero variant={motion || ["c-strip", "c-stack", "c-corners", "c-frame", "orbit-r", "orbit-rb", "orbit-dial", "sheet", "orbit", "belt", "numeral", "matrix", "focus", "path", "hours", "chips"].includes(s.variant) ? s.variant : "still"} />;
    case "intro": return <Intro />;
    case "work": return <Work variant={s.variant} />;
    case "services": return <Services variant={s.variant} />;
    case "process": return <Process variant={motion ? s.variant : "grid"} />;
    case "studio": return <Studio />;
    case "faq": return <Faq />;
    case "closing": return <Closing />;
  }
}

export default function Site() {
  const [cfg, setCfg] = useState<SiteConfig>(DEFAULTS);
  const [ready, setReady] = useState(false);
  const [loading, setLoading] = useState(true); // the loader is in the first HTML, so nothing shows before it
  const [introGo, setIntroGo] = useState(false); // the hero intro starts as the loader begins to leave
  const [reduce, setReduce] = useState(false);
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState("");
  const mainRef = useRef<HTMLElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorTopRef = useRef<HTMLDivElement>(null);
  const cursorLabelRef = useRef<HTMLSpanElement>(null);
  const introDone = useRef(false);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // A link with settings in the hash opens those settings; the bare address always opens the
    // defaults (preloader and cursor on), the way a first-time visitor sees the site.
    localStorage.removeItem(STORE);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCfg(decode(location.hash) ?? DEFAULTS);
    setReduce(matchMedia("(prefers-reduced-motion: reduce)").matches);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    history.replaceState(null, "", `#${encode(cfg)}`);
  }, [cfg, ready]);

  const motion = cfg.motion && !reduce;
  const showLoader = loading;
  const count = ready && cfg.preloader && motion;

  // Preloader: counts to 100, then drops away top first while the hero intro starts behind it,
  // so the headline sweeps in as it is uncovered. Without the count it simply fades.
  useEffect(() => {
    if (!ready) return;
    const el = document.querySelector<HTMLElement>("[data-count]");
    const box = document.querySelector<HTMLElement>(".v2-loader");
    if (!box) return;
    const tl = gsap.timeline({ onComplete: () => setLoading(false) });
    if (count) {
      const n = { v: 0 };
      tl.to(n, { v: 100, duration: 1.3, ease: "power2.inOut", onUpdate: () => {
        if (el) el.textContent = String(Math.round(n.v)).padStart(3, "0");
        box.style.setProperty("--p", String(n.v));
      } })
        .add(() => setIntroGo(true), "+=0.08")
        .to(box, { yPercent: 100, duration: 1, ease: "power4.inOut" }, "<")
        .to(box.children, { yPercent: -40, opacity: 0, duration: 0.6, ease: "power3.in" }, "<");
    } else {
      tl.add(() => setIntroGo(true)).to(box, { opacity: 0, duration: 0.35, ease: "power1.out" });
    }
    return () => { tl.kill(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  // Smooth scroll, with in-page links going through it.
  useEffect(() => {
    if (!ready || !cfg.smooth || !motion) return;
    const lenis = new Lenis({ duration: 1.15 });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); lenis.destroy(); lenisRef.current = null; };
  }, [ready, cfg.smooth, motion]);

  useEffect(() => {
    const click = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const target = document.querySelector(a.getAttribute("href")!);
      if (!target) return;
      e.preventDefault();
      if (lenisRef.current) lenisRef.current.scrollTo(target as HTMLElement);
      else target.scrollIntoView({ behavior: motion ? "smooth" : "auto" });
    };
    document.addEventListener("click", click);
    return () => document.removeEventListener("click", click);
  }, [motion]);

  // Motion, rebuilt whenever a setting changes.
  useEffect(() => {
    if (!ready || !introGo || !mainRef.current || !motion) return;
    gsap.globalTimeline.timeScale(cfg.speed);
    // From the loader, the intro waits a beat so the top of the hero is uncovered first.
    const undo = runMotion(mainRef.current, { intro: !introDone.current, delay: count && !introDone.current ? 0.28 : 0 });
    introDone.current = true;
    return undo;
  }, [ready, introGo, cfg, motion, count]);

  // Cursor: a dot that trails the pointer. Over links and buttons a ticked ring opens around it;
  // over anything marked data-cursor the ring opens fully, turns, and shows that word.
  useEffect(() => {
    const dot = cursorRef.current, top = cursorTopRef.current, label = cursorLabelRef.current;
    if (!cfg.cursor || !motion || !dot || !top || matchMedia("(hover: none)").matches) return;
    const to = (el: HTMLElement, k: "x" | "y") => gsap.quickTo(el, k, { duration: 0.42, ease: "power3" });
    const xs = [to(dot, "x"), to(top, "x")], ys = [to(dot, "y"), to(top, "y")];
    const move = (e: MouseEvent) => {
      xs.forEach((f) => f(e.clientX)); ys.forEach((f) => f(e.clientY));
      const t = e.target as HTMLElement;
      const tagged = t.closest<HTMLElement>("[data-cursor]");
      const big = !!tagged, mid = !big && !!t.closest("a,button");
      if (label && tagged) label.textContent = tagged.dataset.cursor || "";
      for (const el of [dot, top]) { el.classList.toggle("is-big", big); el.classList.toggle("is-mid", mid); el.classList.add("is-on"); }
    };
    const out = () => { dot.classList.remove("is-on"); top.classList.remove("is-on"); };
    addEventListener("mousemove", move);
    document.documentElement.addEventListener("mouseleave", out);
    return () => { removeEventListener("mousemove", move); document.documentElement.removeEventListener("mouseleave", out); out(); };
  }, [cfg.cursor, motion]);

  const setSection = (id: string, patch: Partial<Section>) =>
    setCfg((c) => ({ ...c, sections: c.sections.map((s) => (s.id === id ? { ...s, ...patch } : s)) }));
  const move = (i: number, d: number) =>
    setCfg((c) => {
      const s = [...c.sections];
      const j = i + d;
      if (j < 0 || j >= s.length) return c;
      [s[i], s[j]] = [s[j], s[i]];
      return { ...c, sections: s };
    });
  const flash = (t: string) => { setCopied(t); setTimeout(() => setCopied(""), 1800); };
  const summary = () => [
    "Pilihan V2:",
    `- Nav: ${NAV_VARIANTS.find((v) => v.id === cfg.nav)?.label}`,
    ...cfg.sections.map((s) => {
      const v = VARIANTS[s.id]?.find((x) => x.id === s.variant)?.label;
      return `- ${SECTION_LABELS[s.id]}: ${s.on ? (v ?? "tampil") : "disembunyikan"}`;
    }),
    `- Smooth scroll: ${cfg.smooth ? "ya" : "tidak"}, preloader: ${cfg.preloader ? "ya" : "tidak"}, kursor: ${cfg.cursor ? "ya" : "tidak"}, animasi: ${cfg.motion ? "ya" : "tidak"}, kecepatan: ${cfg.speed}x`,
  ].join("\n");

  return (
    <div className={`v2${motion ? "" : " v2-no-motion"}`}>
      {showLoader && (
        <div className="v2-loader" aria-hidden="true">
          <span className="v2-loader-name">{studio.name}</span>
          <span className="v2-loader-count"><span data-count>000</span></span>
          <span className="v2-loader-rule" />
        </div>
      )}
      <Nav variant={cfg.nav} />
      <main ref={mainRef}>
        {cfg.sections.filter((s) => s.on).map((s) => (
          <Fragment key={`${s.id}-${s.variant}-${motion}`}>{renderSection(s, motion)}</Fragment>
        ))}
      </main>
      {cfg.cursor && motion && (
        <>
          <div className="v2-cursor" ref={cursorRef} aria-hidden="true">
            <span className="v2-cur-dot" />
            <span className="v2-cur-ring"><svg viewBox="-50 -50 100 100">
              <circle r="45" />
              {Array.from({ length: 40 }, (_, i) => <line key={i} x1="0" y1={i % 10 === 0 ? -35 : -40} x2="0" y2="-45" transform={`rotate(${i * 9})`} />)}
            </svg></span>
          </div>
          <div className="v2-cursor v2-cursor-top" ref={cursorTopRef} aria-hidden="true">
            <span className="v2-cur-ring"><svg viewBox="-50 -50 100 100">
              <defs><linearGradient id="v2-cur-grad" x1="0" x2="1"><stop offset="0" stopColor="#ff8a1f" /><stop offset=".5" stopColor="#ff4d8d" /><stop offset="1" stopColor="#b86bff" /></linearGradient></defs>
              <path d="M -24 -41.6 A 48 48 0 0 1 24 -41.6" />
            </svg></span>
            <span className="v2-cur-label" ref={cursorLabelRef} />
          </div>
        </>
      )}

      <button className="v2-panel-toggle" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        {open ? "Tutup" : "Atur"}
      </button>
      {open && (
        <aside className="v2-panel" aria-label="Pengaturan tampilan">
          <h2>Atur tampilan</h2>
          <p className="v2-panel-hint">Pilihan tersimpan di browser ini dan di link. Hanya kamu yang melihat panel ini; nanti dihapus sebelum launch.</p>
          <fieldset>
            <legend>Nav</legend>
            <select value={cfg.nav} onChange={(e) => setCfg((c) => ({ ...c, nav: e.target.value }))} aria-label="Versi nav">
              {NAV_VARIANTS.map((v) => <option key={v.id} value={v.id}>{v.label}</option>)}
            </select>
          </fieldset>
          <fieldset>
            <legend>Gerak</legend>
            {([["motion", "Animasi"], ["smooth", "Smooth scroll"], ["preloader", "Preloader (saat reload)"], ["cursor", "Kursor bulat"]] as const).map(([k, l]) => (
              <label key={k} className="v2-check">
                <input type="checkbox" checked={cfg[k]} onChange={(e) => setCfg((c) => ({ ...c, [k]: e.target.checked }))} />{l}
              </label>
            ))}
            <label className="v2-range">
              Kecepatan animasi <strong>{cfg.speed}x</strong>
              <input type="range" min={0.5} max={2} step={0.25} value={cfg.speed} onChange={(e) => setCfg((c) => ({ ...c, speed: Number(e.target.value) }))} />
            </label>
            {reduce && <p className="v2-panel-hint">Perangkat ini meminta gerak dikurangi, jadi animasi dimatikan.</p>}
          </fieldset>
          <fieldset>
            <legend>Bagian (urutan dan layout)</legend>
            <ol className="v2-panel-list">
              {cfg.sections.map((s, i) => (
                <li key={s.id}>
                  <div className="v2-panel-row">
                    <label className="v2-check">
                      <input type="checkbox" checked={s.on} onChange={(e) => setSection(s.id, { on: e.target.checked })} />
                      {SECTION_LABELS[s.id]}
                    </label>
                    <span>
                      <button onClick={() => move(i, -1)} disabled={i === 0} aria-label={`Naikkan ${SECTION_LABELS[s.id]}`}>↑</button>
                      <button onClick={() => move(i, 1)} disabled={i === cfg.sections.length - 1} aria-label={`Turunkan ${SECTION_LABELS[s.id]}`}>↓</button>
                    </span>
                  </div>
                  {VARIANTS[s.id] && (
                    <select value={s.variant} onChange={(e) => setSection(s.id, { variant: e.target.value })} aria-label={`Layout ${SECTION_LABELS[s.id]}`}>
                      {VARIANTS[s.id]!.map((v) => <option key={v.id} value={v.id}>{v.label}</option>)}
                    </select>
                  )}
                </li>
              ))}
            </ol>
          </fieldset>
          <div className="v2-panel-actions">
            <button onClick={() => navigator.clipboard.writeText(summary()).then(() => flash("Ringkasan disalin"))}>Salin ringkasan</button>
            <button onClick={() => navigator.clipboard.writeText(location.href).then(() => flash("Link disalin"))}>Salin link</button>
            <button onClick={() => setCfg(DEFAULTS)}>Reset</button>
          </div>
          {copied && <p className="v2-panel-hint" role="status">{copied}</p>}
          <p className="v2-panel-hint"><a href="/wireframe">Buka wireframe v1</a></p>
        </aside>
      )}
    </div>
  );
}
