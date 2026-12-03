"use client";

import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import {
  ANIM_LABELS, DEFAULT_CONFIG, SECTIONS, decodeConfig, encodeConfig, sectionDef, variantDef,
  type LabConfig, type SectionState,
} from "@/lib/config";
import { runAnimations, gsap, ScrollTrigger } from "@/lib/animate";
import { Section } from "./Sections";

const STORE = "wireframe-lab-v1";

export default function Lab() {
  const [cfg, setCfg] = useState<LabConfig>(DEFAULT_CONFIG);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState("");
  const [loading, setLoading] = useState(true);
  const mainRef = useRef<HTMLElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  // Load config from the link first, then from this browser.
  useEffect(() => {
    const fromHash = decodeConfig(location.hash);
    let saved: LabConfig | null = null;
    try { saved = JSON.parse(localStorage.getItem(STORE) ?? "null"); } catch {}
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCfg(fromHash ?? (saved?.sections ? saved : DEFAULT_CONFIG));
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(STORE, JSON.stringify(cfg));
    history.replaceState(null, "", `#${encodeConfig(cfg)}`);
  }, [cfg, ready]);

  // Preloader: a counter from 0 to 100.
  useEffect(() => {
    if (!ready || !cfg.preloader || !loading) return;
    const el = document.querySelector<HTMLElement>("[data-count]");
    const n = { v: 0 };
    const tl = gsap.timeline({ onComplete: () => setLoading(false) });
    tl.to(n, { v: 100, duration: 1.4, ease: "power2.inOut", onUpdate: () => { if (el) el.textContent = String(Math.round(n.v)); } })
      .to(".preloader", { yPercent: -100, duration: 0.8, ease: "power4.inOut" });
    return () => { tl.kill(); };
    // Runs once per page load; turning the switch on later shows it on the next reload.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);
  const showLoader = cfg.preloader && loading;

  // Smooth scroll.
  useEffect(() => {
    if (!ready || !cfg.smooth) return;
    const lenis = new Lenis({ duration: 1.15 });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); lenis.destroy(); };
  }, [ready, cfg.smooth]);

  // Section animations, rebuilt whenever a choice changes.
  useEffect(() => {
    if (!ready || showLoader || !mainRef.current) return;
    gsap.globalTimeline.timeScale(cfg.speed);
    return runAnimations(mainRef.current);
  }, [ready, showLoader, cfg]);

  // Cursor follower.
  useEffect(() => {
    const dot = cursorRef.current;
    if (!cfg.cursor || !dot) return;
    const xTo = gsap.quickTo(dot, "x", { duration: 0.35, ease: "power3" });
    const yTo = gsap.quickTo(dot, "y", { duration: 0.35, ease: "power3" });
    const move = (e: MouseEvent) => { xTo(e.clientX); yTo(e.clientY); };
    addEventListener("mousemove", move);
    return () => removeEventListener("mousemove", move);
  }, [cfg.cursor]);

  const update = (id: string, patch: Partial<SectionState>) =>
    setCfg((c) => ({ ...c, sections: c.sections.map((s) => (s.id === id ? { ...s, ...patch } : s)) }));

  const move = (id: string, dir: -1 | 1) =>
    setCfg((c) => {
      const list = [...c.sections];
      const i = list.findIndex((s) => s.id === id);
      const j = i + dir;
      if (j < 0 || j >= list.length) return c;
      [list[i], list[j]] = [list[j], list[i]];
      return { ...c, sections: list };
    });

  const copy = async (what: "link" | "text") => {
    const text = what === "link"
      ? location.href
      : cfg.sections.filter((s) => s.on).map((s) => {
          const d = sectionDef(s.id); const v = variantDef(s.id, s.variant);
          return `${d.label}: ${v.label} / ${ANIM_LABELS[s.anim]}`;
        }).join("\n") + `\nSmooth scroll: ${cfg.smooth ? "ya" : "tidak"}, preloader: ${cfg.preloader ? "ya" : "tidak"}, kecepatan: ${cfg.speed}x`;
    try { await navigator.clipboard.writeText(text); setCopied(what); setTimeout(() => setCopied(""), 1800); } catch {}
  };

  return (
    <>
      {showLoader && (
        <div className="preloader" aria-hidden="true"><span data-count>0</span></div>
      )}
      {cfg.cursor && <div className="cursor" ref={cursorRef} aria-hidden="true" />}

      <header className="nav">
        <div className="wrap nav-in">
          <span className="logo">Studio</span>
          <nav><a href="#work">Work</a><a href="#services">Services</a><a href="#process">Process</a></nav>
          <a className="btn btn-s" href="#footer">Book a call</a>
        </div>
      </header>

      <main ref={mainRef}>
        {ready && cfg.sections.filter((s) => s.on).map((s) => (
          <Section key={`${s.id}-${s.variant}-${s.anim}`} s={s} />
        ))}
      </main>

      <button className="lab-toggle" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="lab-panel">
        {open ? "Tutup" : "Atur layout & animasi"}
      </button>

      <aside id="lab-panel" className={`lab ${open ? "is-open" : ""}`} aria-label="Pengaturan wireframe" data-lenis-prevent>
        <div className="lab-head">
          <strong>Pengaturan wireframe</strong>
          <p>Pilihan tersimpan di browser ini dan di link halaman.</p>
        </div>

        <div className="lab-global">
          <label><input type="checkbox" checked={cfg.smooth} onChange={(e) => setCfg({ ...cfg, smooth: e.target.checked })} /> Smooth scroll</label>
          <label><input type="checkbox" checked={cfg.preloader} onChange={(e) => setCfg({ ...cfg, preloader: e.target.checked })} /> Preloader</label>
          <label><input type="checkbox" checked={cfg.cursor} onChange={(e) => setCfg({ ...cfg, cursor: e.target.checked })} /> Kursor custom</label>
          <label className="lab-speed">
            Kecepatan animasi <output>{cfg.speed}x</output>
            <input type="range" min={0.5} max={2} step={0.25} value={cfg.speed}
              onChange={(e) => setCfg({ ...cfg, speed: Number(e.target.value) })} />
          </label>
        </div>

        <ol className="lab-list">
          {cfg.sections.map((s, i) => {
            const d = sectionDef(s.id);
            const v = variantDef(s.id, s.variant);
            return (
              <li key={s.id} className={s.on ? "" : "is-off"}>
                <div className="lab-row">
                  <label className="lab-name">
                    <input type="checkbox" checked={s.on} onChange={(e) => update(s.id, { on: e.target.checked })} />
                    {d.label}
                  </label>
                  <span className="lab-move">
                    <button onClick={() => move(s.id, -1)} disabled={i === 0} aria-label={`Naikkan ${d.label}`}>↑</button>
                    <button onClick={() => move(s.id, 1)} disabled={i === cfg.sections.length - 1} aria-label={`Turunkan ${d.label}`}>↓</button>
                  </span>
                </div>
                <label className="lab-field">Layout
                  <select value={s.variant} onChange={(e) => {
                    const nv = variantDef(s.id, e.target.value);
                    update(s.id, { variant: nv.id, anim: nv.anims[0] });
                  }}>
                    {d.variants.map((x) => <option key={x.id} value={x.id}>{x.label}</option>)}
                  </select>
                </label>
                <label className="lab-field">Animasi
                  <select value={s.anim} onChange={(e) => update(s.id, { anim: e.target.value })}>
                    {v.anims.map((a) => <option key={a} value={a}>{ANIM_LABELS[a]}</option>)}
                  </select>
                </label>
                {v.ref && <a className="lab-ref" href={v.ref.url} target="_blank" rel="noreferrer">Referensi: {v.ref.name}</a>}
              </li>
            );
          })}
        </ol>

        <div className="lab-actions">
          <button onClick={() => copy("text")}>{copied === "text" ? "Tersalin" : "Salin ringkasan pilihan"}</button>
          <button onClick={() => copy("link")}>{copied === "link" ? "Tersalin" : "Salin link"}</button>
          <button onClick={() => setCfg(DEFAULT_CONFIG)}>Reset</button>
        </div>
        <p className="lab-note">Total {SECTIONS.length} section. Kirim ringkasan atau link ke Claude untuk dijadikan desain final.</p>
      </aside>
    </>
  );
}
