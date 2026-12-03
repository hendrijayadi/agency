"use client";
// Small static SVG icons from the Figma file; next/image adds nothing for these.
/* eslint-disable @next/next/no-img-element */
// V2 sections. Copy lives in content.ts; motion is attached in motion.ts via data-* hooks.
import { useEffect, useRef, useState, type ComponentType } from "react";
import { Basket, Branches, Cabinet, Dish, Exploded, Keyboard, Laptop, Lockers, Loupe, Patch, Phone, Phosphor, Plot, Rebuild, Riffle, Router, Stack, Terminal, Turntable, Vault, type HairlineProps } from "@lucasmarkes/hairline/react";
import { closing, faq, hero, intro, nav, principles, process, projects, serviceCards, services, servicesHead, studio, tools } from "./content";

const mail = `mailto:${studio.email}`;

// "Start Project" button from the Figma design: red gradient pill with a send icon.
export function Cta({ label = hero.cta, href = mail }: { label?: string; href?: string }) {
  return (
    <a className="v2-cta" href={href}>
      <span>{label}</span>
      <span className="v2-cta-icon" aria-hidden="true">
        <span><img src="/figma/send.svg" alt="" width={12} height={12} /></span>
      </span>
    </a>
  );
}

// Section heading in the Figma style: a small count in brackets, then a big blue word.
function Count({ n, word, as: Tag = "h2" }: { n: string; word: string; as?: "h2" | "p" }) {
  return (
    <Tag className="v2-count">
      <span className="v2-count-n">{n}</span>
      <span className="v2-count-w">{word}</span>
    </Tag>
  );
}

// Button with a hover that rolls the label up to a copy of itself. The dark one's gradient edge
// flows and it lifts; the outline one fills with fine rules from the left.
function Btn({ kind, href, lg = false, children }: { kind: "dark" | "line"; href: string; lg?: boolean; children: string }) {
  return (
    <a className={`v2-btn2 v2-btn2-${kind}${lg ? " v2-btn2-lg" : ""}`} href={href}>
      <span className="v2-btn2-roll" data-text={children}><span>{children}</span></span>
    </a>
  );
}

// Wordmark from the Figma file (node 40006327:4008), cropped to the letters; it takes the text colour.
function LogoMark() {
  return (
    <svg className="v2-logo-word" viewBox="5 42.7 265.4 57.3" aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M5.06893 100V42.73H17.0743V67.0075L39.1286 42.73H52.9125L32.1921 65.9404L53.9796 100H41.1739L24.7221 73.5882L17.0743 81.8586V100H5.06893ZM56.5259 100L78.4024 42.73H91.5638L113.351 100H100.901L95.4766 86.2161H74.4006L69.0648 100H56.5259ZM76.1791 76.9675H93.6981L84.8941 53.935L76.1791 76.9675ZM121.701 100V42.73H133.706V90.7514H161.897V100H121.701ZM168.51 100V42.73H180.515V90.7514H208.706V100H168.51ZM213.54 100L235.417 42.73H248.578L270.366 100H257.916L252.491 86.2161H231.415L226.079 100H213.54ZM233.194 76.9675H250.713L241.909 53.935L233.194 76.9675Z" />
    </svg>
  );
}

export function Nav({ variant = "bar" }: { variant?: string }) {
  return (
    <header className={`v2-nav v2-nav-${variant}`}>
      <a className="v2-logo" href="#top" aria-label={`${studio.name}, back to top`}>
        <LogoMark />
      </a>
      <nav className="v2-nav-links" aria-label="Main">
        {nav.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
      </nav>
      <p className="v2-nav-time">
        <span>Studio time</span>
        <strong><Clock /> {studio.timeZoneLabel} · {cityOf(studio.timeZone)}</strong>
      </p>
      {variant === "minimal" ? (
        <a className="v2-nav-cta" href={mail}>{hero.cta} <span aria-hidden="true">↗</span></a>
      ) : (
        <div className="v2-nav-actions">
          <Btn kind="dark" href={mail}>{hero.cta}</Btn>
        </div>
      )}
    </header>
  );
}

/* ---------- Hero: the product story ---------- */

function Sketch() {
  // Pencil wireframe of the same screen the later layers show.
  return (
    <svg className="v2-sketch" viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M24 30h70M300 30h76" />
        <path d="M24 64c40-1 120 1 176 0" />
        <path d="M24 82c30 1 80-1 120 0" />
        <rect x="24" y="104" width="168" height="92" rx="10" strokeDasharray="5 5" />
        <path d="M40 176c20-24 34-8 52-30s34 6 54-14 22 10 32 4" />
        <rect x="208" y="104" width="168" height="40" rx="8" />
        <rect x="208" y="156" width="168" height="40" rx="8" />
        <path d="M24 222h352M24 248h352M24 274h240" strokeDasharray="2 6" />
        <circle cx="356" cy="64" r="12" />
      </g>
      <g className="v2-sketch-notes" fill="currentColor" fontSize="11">
        <text x="230" y="80">balance first?</text>
        <text x="214" y="216">recent activity</text>
      </g>
    </svg>
  );
}

function AppUI({ live }: { live?: boolean }) {
  return (
    <div className={`v2-app${live ? " is-live" : ""}`} aria-hidden="true">
      <div className="v2-app-top">
        <span className="v2-app-brand">Northwind</span>
        <span className="v2-app-avatar" />
      </div>
      <p className="v2-app-hello">Good morning, Sam</p>
      <div className="v2-app-grid">
        <div className="v2-app-card">
          <span>Balance</span>
          <strong>€12,480</strong>
          <svg viewBox="0 0 160 50" preserveAspectRatio="none">
            <path d="M0 42C20 40 28 30 46 32S70 18 90 20s30-14 46-12 18-4 24-6" fill="none" stroke="currentColor" strokeWidth="2" />
          </svg>
        </div>
        <div className="v2-app-side">
          <div className="v2-app-pill">Send</div>
          <div className="v2-app-pill">Request</div>
        </div>
      </div>
      <ul className="v2-app-list">
        <li><span>Studio rent</span><span>−€1,200</span></li>
        <li><span>Client payment</span><span>+€4,800</span></li>
        <li><span>Software</span><span>−€86</span></li>
      </ul>
      {live && (
        <>
          <div className="v2-app-toast"><span className="v2-dot" />Live on northwind.app</div>
          <svg className="v2-app-cursor" viewBox="0 0 20 20"><path d="M3 2l13 7-6 1.5L7 17z" /></svg>
        </>
      )}
    </div>
  );
}

function Code() {
  return (
    <pre className="v2-code" aria-hidden="true">
      <code>
        <span className="k">export default function</span> <span className="f">Home</span>() {"{"}{"\n"}
        {"  "}<span className="k">const</span> {"{ balance, activity }"} = <span className="f">useAccount</span>();{"\n"}
        {"  "}<span className="k">return</span> ({"\n"}
        {"    "}<span className="t">&lt;Screen&gt;</span>{"\n"}
        {"      "}<span className="t">&lt;Greeting</span> <span className="a">name</span>=<span className="s">&quot;Sam&quot;</span> <span className="t">/&gt;</span>{"\n"}
        {"      "}<span className="t">&lt;BalanceCard</span> <span className="a">value</span>={"{balance}"} <span className="t">/&gt;</span>{"\n"}
        {"      "}<span className="t">&lt;Actions</span> <span className="a">items</span>={"{[\"Send\", \"Request\"]}"} <span className="t">/&gt;</span>{"\n"}
        {"      "}<span className="t">&lt;Activity</span> <span className="a">rows</span>={"{activity}"} <span className="t">/&gt;</span>{"\n"}
        {"    "}<span className="t">&lt;/Screen&gt;</span>{"\n"}
        {"  "});{"\n"}
        {"}"}
      </code>
    </pre>
  );
}

function Device({ still }: { still?: boolean }) {
  const urls = ["sketch.fig", "northwind.fig", "home.tsx", "northwind.app"];
  return (
    <div className="v2-device" data-device>
      <div className="v2-device-bar">
        <span /><span /><span />
        <div className="v2-device-url">
          {urls.map((u, i) => <em key={u} data-url={i} className={still ? (i === 3 ? "is-on" : "") : i === 0 ? "is-on" : ""}>{u}</em>)}
        </div>
      </div>
      <div className="v2-device-screen">
        <div className="v2-layer v2-layer-sketch" data-layer="0"><Sketch /></div>
        <div className="v2-layer v2-layer-design" data-layer="1"><AppUI /></div>
        <div className="v2-layer v2-layer-code" data-layer="2"><Code /></div>
        <div className="v2-layer v2-layer-live" data-layer="3"><AppUI live /></div>
      </div>
    </div>
  );
}

function SketchTall() {
  // Portrait version of the pencil wireframe, for the phone.
  return (
    <svg className="v2-sketch" viewBox="0 0 200 420" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 40h50" />
        <circle cx="176" cy="40" r="9" />
        <path d="M16 74c34-1 80 1 120 0" />
        <rect x="16" y="96" width="168" height="96" rx="12" strokeDasharray="5 5" />
        <path d="M30 172c16-22 28-6 44-26s30 6 46-12 20 8 30 2" />
        <rect x="16" y="206" width="80" height="40" rx="10" />
        <rect x="104" y="206" width="80" height="40" rx="10" />
        <path d="M16 280h168M16 312h168M16 344h168M16 376h110" strokeDasharray="2 6" />
      </g>
      <g className="v2-sketch-notes" fill="currentColor" fontSize="10">
        <text x="88" y="58">balance first?</text>
        <text x="16" y="268">recent activity</text>
      </g>
    </svg>
  );
}

// Hero from the Figma frame: tilted word chips and a phone. The phone runs the same
// sketch → design → code → live story while you scroll; the small chip names the stage.
function HeroChips() {
  return (
    <section className="v2-hero2" data-hero="story" data-story id="top">
      <div className="v2-hero2-sticky">
        <div className="v2-hero2-words">
          <p className="v2-chip-tag" aria-live="polite">
            {hero.stages.map((s, i) => <span key={s.name} data-stage={i} className={i === 0 ? "is-on" : ""}>{s.name}</span>)}
          </p>
          <h1 className="v2-hero2-title">
            {hero.chips.map((w, i) => (
              <span key={w} className={`v2-chip v2-chip-${i + 1}`} data-chip><span>{w}</span></span>
            ))}
          </h1>
        </div>
        <div className="v2-phone" data-device>
          <span className="v2-phone-btn v2-phone-btn-1" /><span className="v2-phone-btn v2-phone-btn-2" /><span className="v2-phone-btn v2-phone-btn-3" /><span className="v2-phone-btn v2-phone-btn-4" />
          <div className="v2-phone-screen">
            <div className="v2-layer v2-layer-sketch" data-layer="0"><SketchTall /></div>
            <div className="v2-layer v2-layer-design" data-layer="1"><AppUI /></div>
            <div className="v2-layer v2-layer-code" data-layer="2"><Code /></div>
            <div className="v2-layer v2-layer-live" data-layer="3"><AppUI live /></div>
            <span className="v2-phone-island" />
          </div>
        </div>
        <p className="v2-hero2-sub">{hero.sub2}</p>
        <div className="v2-hero-progress" aria-hidden="true"><span data-progress /></div>
      </div>
    </section>
  );
}

/* ---------- Exploded drawing of the product: four plates ---------- */
// Four plates (brand, interface, code, launch) drawn in isometric projection. They sit
// apart by SHEET_GAP; motion.ts scrubs that gap while the section is held in place.
const SHEET_GAP = 96;
const PW = 260, PD = 180, PT = 10, ISO = 0.866;
const iso = (x: number, y: number, z = 0) => `${((x - y) * ISO).toFixed(1)},${((x + y) * 0.5 - z).toFixed(1)}`;
const TOP = "matrix(0.866 0.5 -0.866 0.5 0 0)"; // maps a flat 260 × 180 drawing onto a plate's top face
const S = { vectorEffect: "non-scaling-stroke" as const };

function PlateArt({ i }: { i: number }) {
  if (i === 0) return (
    <g fill="none">
      <circle cx="78" cy="90" r="42" {...S} />
      <rect x="140" y="48" width="84" height="84" {...S} />
      <path d="M78 36v108M24 90h108" strokeDasharray="3 4" {...S} />
    </g>
  );
  if (i === 1) return (
    <g fill="none">
      <rect x="18" y="18" width="224" height="20" fill="#050505" {...S} />
      <rect x="18" y="50" width="104" height="112" {...S} />
      <path d="M18 128l34-30 26 22 18-14 26 22" {...S} />
      <rect x="134" y="50" width="50" height="14" rx="7" {...S} />
      <rect x="190" y="50" width="52" height="14" rx="7" {...S} />
      <path d="M134 82h108M134 98h86M134 114h100" {...S} />
      <rect x="134" y="136" width="70" height="26" fill="#050505" {...S} />
    </g>
  );
  if (i === 2) {
    const rows: [number, number][] = [[0, 70], [14, 120], [28, 90], [28, 136], [14, 60], [0, 40], [14, 104], [28, 80], [42, 120], [28, 64], [14, 50], [0, 36]];
    return (
      <g fill="none">
        <rect x="14" y="14" width="232" height="152" {...S} />
        {rows.map(([dx, w], k) => <path key={k} d={`M${30 + dx} ${30 + k * 11}h${w}`} strokeWidth={k % 3 === 1 ? 2.4 : 1} {...S} />)}
      </g>
    );
  }
  return (
    <g fill="none">
      <rect x="14" y="14" width="232" height="152" {...S} />
      <path d="M14 36h232" {...S} />
      <circle cx="26" cy="25" r="3" fill="#050505" /><circle cx="36" cy="25" r="3" /><circle cx="46" cy="25" r="3" />
      <circle cx="118" cy="98" r="32" {...S} />
      <path d="M104 98l10 10 20-22" strokeWidth={2.4} {...S} />
      <path d="M186 118l0 30 8-8 6 13 5-2-6-13 11 0z" fill="#fff" {...S} />
    </g>
  );
}

// The four plates, all labelled on the left so each label can run up to its cell in the
// hero's top row without crossing another. The active plate is outlined in the accent gradient.
function SheetFigure({ active = -1, onPick }: { active?: number; onPick?: (i: number) => void }) {
  const p = hero.sheet.plates;
  const corners: [number, number][] = [[0, 0], [PW, 0], [PW, PD], [0, PD]];
  const [ax, ay] = [-PD * ISO, PD * 0.5]; // left corner of each plate
  const lx = ax - 46;
  return (
    <svg className="v2-sheet-fig" viewBox="-430 -360 690 610" role="img" aria-label="Technical drawing of a product taken apart into four layers: brand, interface, code and launch" data-sheet-fig data-active={active}>
      <defs>
        <linearGradient id="v2-accent" x1="0" y1="0" x2="1" y2="0.3">
          <stop offset="0" stopColor="#ff8a1f" /><stop offset="0.5" stopColor="#ff4d8d" /><stop offset="1" stopColor="#b86bff" />
        </linearGradient>
      </defs>
      <g data-sheet-shift transform={`translate(0 ${(SHEET_GAP * 3) / 2 - 170})`}>
        {corners.map(([x, y], k) => {
          const [sx, sy] = iso(x, y).split(",").map(Number);
          return <line key={k} x1={sx} y1={sy} x2={sx} y2={sy - SHEET_GAP * 3} data-rail className="v2-sheet-rail" />;
        })}
        {p.map((pl, i) => (
          <g key={pl.n} data-plate={i} transform={`translate(0 ${-i * SHEET_GAP})`} className={i === active ? "is-active" : ""} onMouseEnter={() => onPick?.(i)}>
            <polygon className="v2-sheet-side-r" points={[iso(PW, 0), iso(PW, PD), iso(PW, PD, -PT), iso(PW, 0, -PT)].join(" ")} />
            <polygon className="v2-sheet-side-f" points={[iso(0, PD), iso(PW, PD), iso(PW, PD, -PT), iso(0, PD, -PT)].join(" ")} />
            <polygon className="v2-sheet-top" points={[iso(0, 0), iso(PW, 0), iso(PW, PD), iso(0, PD)].join(" ")} />
            <g transform={TOP} className="v2-sheet-art"><PlateArt i={i} /></g>
            <g className="v2-sheet-call" textAnchor="end">
              <circle cx={ax} cy={ay} r="3" data-anchor={i} />
              <line x1={ax} y1={ay} x2={lx} y2={ay} />
              <text x={lx - 4} y={ay - 26} className="v2-sheet-call-name" data-label={i}>{pl.n} {pl.name}</text>
              <text x={lx - 4} y={ay - 8} className="v2-sheet-call-note" data-label={i}>{pl.note}</text>
            </g>
          </g>
        ))}
      </g>
    </svg>
  );
}

function studioOpen(now: Date | null) {
  if (!now) return null;
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: studio.timeZone, weekday: "short", hour: "numeric", hourCycle: "h23" }).formatToParts(now);
  const hour = Number(parts.find((x) => x.type === "hour")?.value);
  const day = parts.find((x) => x.type === "weekday")?.value ?? "";
  return !["Sat", "Sun"].includes(day) && working(hour);
}

// Small, faint Hairline figures in a strip along the board's top and bottom edges.
const STRIP_TOP: ComponentType<HairlineProps>[] = [Patch, Router, Vault, Dish, Cabinet, Phosphor];
const STRIP_BOTTOM: ComponentType<HairlineProps>[] = [Lockers, Basket, Plot, Laptop, Terminal, Keyboard];
function BoardStrip({ figs, where }: { figs: ComponentType<HairlineProps>[]; where: string }) {
  return (
    <div className={`v2-strip v2-strip-${where}`} aria-hidden="true">
      {figs.map((Fig, i) => <div key={i} className="v2-strip-cell"><Fig intensity={0.4} label="" /></div>)}
    </div>
  );
}

/* ---------- Alternative stages for the board hero, all built from Hairline figures ---------- */
type FigC = ComponentType<HairlineProps>;
// Three figures per discipline, in the order of the plates (brand, interface, code, launch).
const STAGE_FIGS: FigC[][] = [
  [Riffle, Turntable, Loupe],
  [Exploded, Phone, Laptop],
  [Terminal, Branches, Stack],
  [Router, Plot, Rebuild],
];
// What each lead figure shows, for the caption under the large one.
const FIG_CAPTION = ["A tray of cards", "An app window in layers", "A terminal and its history", "A bar chart, lifting"];

// Version 1: a 4×3 matrix, one column per discipline; the active column draws itself, the rest stay faint.
function StageMatrix({ active, onPick }: { active: number; onPick: (i: number) => void }) {
  const p = hero.sheet.plates;
  return (
    <div className="v2-matrix">
      {p.map((pl, c) => (
        <div key={pl.n} className={`v2-matrix-col${c === active ? " is-active" : ""}`} onMouseEnter={() => onPick(c)}>
          <p className="v2-matrix-head"><span>{pl.n}</span> {pl.name}<small>{pl.note}</small></p>
          {STAGE_FIGS[c].map((Fig, r) => (
            <div key={r} className="v2-matrix-cell"><Fig intensity={0.5} play={c === active} label="" /></div>
          ))}
        </div>
      ))}
    </div>
  );
}

// Version 2: one large figure for the active discipline, the list of steps beside it.
function StageFocus({ active, onPick }: { active: number; onPick: (i: number) => void }) {
  const p = hero.sheet.plates;
  return (
    <div className="v2-focus">
      <ol className="v2-focus-list">
        {p.map((pl, i) => (
          <li key={pl.n} className={i === active ? "is-active" : ""} onMouseEnter={() => onPick(i)}>
            <span className="v2-focus-n">{pl.n}</span>
            <span className="v2-focus-name">{pl.name}</span>
            <span className="v2-focus-note">{pl.note}</span>
            <i className="v2-focus-bar" />
          </li>
        ))}
      </ol>
      <figure className="v2-focus-fig">
        <span className="v2-crop" aria-hidden="true"><i /><i /><i /><i /></span>
        {STAGE_FIGS.map((figs, i) => {
          const Fig = figs[0];
          return <div key={i} className={`v2-focus-one${i === active ? " is-active" : ""}`}><Fig intensity={0.7} play={i === active} label="" /></div>;
        })}
        <figcaption><span>Fig. {p[active].n}</span> {FIG_CAPTION[active]}</figcaption>
      </figure>
      <div className="v2-focus-thumbs" aria-hidden="true">
        {STAGE_FIGS.flatMap((figs, i) => figs.slice(1).map((Fig, j) => (
          <div key={`${i}-${j}`} className={`v2-focus-thumb${i === active ? " is-active" : ""}`}><Fig intensity={0.4} label="" /></div>
        )))}
      </div>
    </div>
  );
}

// Version 3: the four steps as stations on a dashed path; a dot travels it and lights each one in turn.
const PATH_PTS: [number, number][] = [[170, 110], [450, 230], [170, 380], [450, 505]]; // in a 620×620 box
function StagePath({ active, onPick }: { active: number; onPick: (i: number) => void }) {
  const p = hero.sheet.plates;
  const d = PATH_PTS.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ");
  const seg = PATH_PTS.slice(1).map(([x, y], i) => Math.hypot(x - PATH_PTS[i][0], y - PATH_PTS[i][1]));
  const total = seg.reduce((a, b) => a + b, 0);
  const done = seg.slice(0, active).reduce((a, b) => a + b, 0);
  const [dx, dy] = PATH_PTS[active];
  return (
    <div className="v2-path">
      <svg className="v2-path-svg" viewBox="0 0 620 620" aria-hidden="true">
        <defs>
          <linearGradient id="v2-path-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ff8a1f" /><stop offset="0.5" stopColor="#ff4d8d" /><stop offset="1" stopColor="#b86bff" />
          </linearGradient>
        </defs>
        <path d={d} className="v2-path-base" />
        <path d={d} className="v2-path-done" style={{ strokeDasharray: total, strokeDashoffset: total - done }} />
        {PATH_PTS.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4} className={`v2-path-node${i <= active ? " is-on" : ""}`} />)}
        <circle r={7} className="v2-path-dot" style={{ transform: `translate(${dx}px, ${dy}px)` }} />
      </svg>
      {p.map((pl, i) => {
        const Fig = STAGE_FIGS[i][0];
        const [x, y] = PATH_PTS[i];
        return (
          <div key={pl.n} className={`v2-path-stop${i === active ? " is-active" : ""}${i % 2 ? " is-right" : ""}`}
            style={{ left: `${(x / 620) * 100}%`, top: `${(y / 620) * 100}%` }} onMouseEnter={() => onPick(i)}>
            <div className="v2-path-fig"><Fig intensity={0.5} play={i === active} label="" /></div>
            <p className="v2-path-label"><span>{pl.n}</span> {pl.name}<small>{pl.note}</small></p>
          </div>
        );
      })}
    </div>
  );
}

// Version 4: figures ride a tilted ring around the step name; the nearest one names the step.
const ORBIT: { Fig: FigC; d: number }[] = STAGE_FIGS.flatMap((figs, d) => figs.slice(0, 2).map((Fig) => ({ Fig, d })))
  .sort((a, b) => a.d - b.d).reduce<{ Fig: FigC; d: number }[]>((acc, x, i, arr) => { acc[(i % 2) * 4 + Math.floor(i / 2)] = arr[i]; return acc; }, []);
function StageOrbit({ onFront }: { onFront?: (d: number) => void }) {
  const p = hero.sheet.plates;
  const box = useRef<HTMLDivElement>(null);
  const [front, setFront] = useState(0);
  const report = useRef(onFront);
  useEffect(() => { report.current = onFront; }, [onFront]);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const items = Array.from(el.querySelectorAll<HTMLElement>("[data-orbit]"));
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const n = items.length, step = (Math.PI * 2) / n, FRONT = Math.PI / 2;
    // The ring turns one place, then rests while the figure at the front is held up: it grows a
    // little, lifts and plays, the glow under it brightens and the label changes. With the pointer
    // on the ring it turns freely with the pointer instead; on leaving it settles on the next place.
    const TRAVEL = 1.25, DWELL = 1.7;
    let a = FRONT, raf = 0, last = -1, hover = false, v = 0, target = 0;
    let from = a, to = a, t0 = performance.now() / 1000, phase: "travel" | "dwell" = "dwell";
    const pop = items.map(() => 0), pv = items.map(() => 0);
    const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);
    const frontOf = (ang: number) => ((Math.round((FRONT - ang) / step) % n) + n) % n;
    const announce = (k: number) => { if (k !== last) { last = k; setFront(ORBIT[k].d); report.current?.(ORBIT[k].d); } };
    const place = () => {
      const held = !hover && phase === "dwell" ? frontOf(a) : -1;
      let best = 0, bestDepth = -2, glow = 0;
      items.forEach((it, k) => {
        pv[k] = (pv[k] + ((k === held ? 1 : 0) - pop[k]) * 0.09) * 0.78; // a soft spring, a touch of overshoot
        pop[k] += pv[k];
        const t = a + k * step;
        const depth = Math.sin(t); // 1 = nearest
        const sc = (0.6 + 0.55 * (depth + 1) / 2) * (1 + 0.2 * pop[k]);
        it.style.transform = `translate(-50%, -50%) translate(${(Math.cos(t) * 39).toFixed(2)}cqw, ${(depth * 17 - 1.6 * pop[k]).toFixed(2)}cqw) scale(${sc.toFixed(3)})`;
        it.style.opacity = (0.3 + 0.7 * ((depth + 1) / 2) ** 1.5).toFixed(3);
        it.style.zIndex = String(depth > 0 ? 3 : 1);
        if (depth > bestDepth) { bestDepth = depth; best = k; }
        glow = Math.max(glow, pop[k]);
      });
      el.style.setProperty("--pop", glow.toFixed(3));
      if (hover) announce(best);
    };
    const loop = () => {
      const now = performance.now() / 1000;
      if (hover) { v += (target - v) * 0.05; a += v; }
      else if (phase === "travel") {
        const p = Math.min(1, (now - t0) / TRAVEL);
        a = from + (to - from) * ease(p);
        if (p >= 1) { phase = "dwell"; t0 = now; announce(frontOf(a)); }
      } else if (now - t0 > DWELL) { phase = "travel"; from = a; to = a + step; t0 = now; }
      place();
      raf = requestAnimationFrame(loop);
    };
    const move = (e: PointerEvent) => { const r = el.getBoundingClientRect(); target = ((e.clientX - r.left) / r.width - 0.5) * 0.03; };
    const enter = () => { hover = true; v = 0; };
    const leave = () => {
      hover = false; from = a;
      to = FRONT - Math.floor((FRONT - a) / step) * step; // the next place ahead
      if (to - a < step * 0.15) to += step;
      phase = "travel"; t0 = performance.now() / 1000;
    };
    announce(frontOf(a));
    place();
    if (!still) raf = requestAnimationFrame(loop);
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => { cancelAnimationFrame(raf); el.removeEventListener("pointerenter", enter); el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); };
  }, []);
  return (
    <div className="v2-orbit" ref={box} data-cursor="Spin">
      <svg className="v2-orbit-ring" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <radialGradient id="v2-orbit-fill" cx="50%" cy="58%" r="60%">
            <stop offset="0" stopColor="#fff4f8" /><stop offset=".55" stopColor="#fbfaff" /><stop offset="1" stopColor="#fcfcfc" />
          </radialGradient>
          <linearGradient id="v2-orbit-arc" x1="0" x2="1">
            <stop offset=".22" stopColor="#ff8a1f" stopOpacity="0" /><stop offset=".36" stopColor="#ff8a1f" />
            <stop offset=".5" stopColor="#ff4d8d" /><stop offset=".64" stopColor="#b86bff" /><stop offset=".78" stopColor="#b86bff" stopOpacity="0" />
          </linearGradient>
          <clipPath id="v2-orbit-front"><rect x="0" y="56" width="100" height="50" /></clipPath>
        </defs>
        <ellipse cx="50" cy="50" rx="39" ry="20.7" />
        <ellipse className="is-front" cx="50" cy="50" rx="39" ry="20.7" clipPath="url(#v2-orbit-front)" />
      </svg>
      <span className="v2-orbit-glow" aria-hidden="true" />
      <div className="v2-orbit-center">
        {p.map((pl, i) => (
          <p key={pl.n} className={i === front ? "is-active" : ""}><span>{pl.n}</span>{pl.name}<small>{pl.note}</small></p>
        ))}
      </div>
      {ORBIT.map(({ Fig, d }, k) => (
        <div key={k} className={`v2-orbit-item${d === front ? " is-active" : ""}`} data-orbit><Fig intensity={0.5} play={d === front} label="" /></div>
      ))}
    </div>
  );
}

// Orbit "dial": a big instrument wheel rising from the floor of the stage. It turns clockwise one notch at a
// time and the figure that reaches the needle at the top is read out in the middle; hover pauses it,
// a click turns any figure to the needle.
const DIAL_TICKS = Array.from({ length: 120 }, (_, i) => i * 3);
function StageDial({ onFront }: { onFront?: (d: number) => void }) {
  const p = hero.sheet.plates;
  const box = useRef<HTMLDivElement>(null);
  const deg = useRef<HTMLSpanElement>(null);
  const goTo = useRef<(k: number) => void>(() => {});
  const [front, setFront] = useState(0);
  const report = useRef(onFront);
  useEffect(() => { report.current = onFront; }, [onFront]);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const rotor = el.querySelector<HTMLElement>(".v2-dial-rotor")!;
    const items = Array.from(el.querySelectorAll<HTMLElement>("[data-dial]"));
    const n = items.length, step = 360 / n;
    const R = parseFloat(getComputedStyle(el).getPropertyValue("--r")) || 50; // radius, in cqw
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let a = 0, target = 0, raf = 0, last = -1, paused = false;
    const place = () => {
      rotor.style.transform = `translate(-50%, -50%) rotate(${a.toFixed(3)}deg)`;
      items.forEach((it, k) => {
        const t = ((k * step + a) * Math.PI) / 180;
        const up = Math.max(0, Math.cos(t));
        const sc = 0.62 + 0.5 * up ** 4;
        it.style.transform = `translate(-50%, -50%) translate(${(Math.sin(t) * R).toFixed(2)}cqw, ${(-Math.cos(t) * R).toFixed(2)}cqw) scale(${sc.toFixed(3)})`;
        it.style.opacity = (0.25 + 0.75 * up ** 2).toFixed(3);
      });
      const k = (((Math.round(-a / step)) % n) + n) % n;
      if (deg.current) deg.current.textContent = String(Math.round(((a % 360) + 360) % 360)).padStart(3, "0");
      if (k !== last) { last = k; setFront(k); report.current?.(ORBIT[k].d); }
    };
    const loop = () => { a += (target - a) * 0.075; place(); raf = requestAnimationFrame(loop); };
    goTo.current = (k: number) => {
      const cur = -target / step;
      let d = ((k - cur) % n + n) % n; if (d > n / 2) d -= n;
      target -= d * step;
      if (still) { a = target; place(); }
    };
    const id = still ? 0 : window.setInterval(() => { if (!paused) target += step; }, 3000); // clockwise
    const enter = () => { paused = true; }, leave = () => { paused = false; };
    place();
    if (!still) raf = requestAnimationFrame(loop);
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    return () => { cancelAnimationFrame(raf); clearInterval(id); el.removeEventListener("pointerenter", enter); el.removeEventListener("pointerleave", leave); };
  }, []);
  return (
    <div className="v2-dial" ref={box} data-cursor="Paused">
      <div className="v2-dial-rotor" aria-hidden="true">
        <svg viewBox="-100 -100 200 200">
          <circle className="v2-dial-disc" r="100" />
          {DIAL_TICKS.map((t) => (
            <line key={t} className={t % 45 === 0 ? "is-major" : t % 15 === 0 ? "is-mid" : ""} x1="0" y1={t % 45 === 0 ? -87 : t % 15 === 0 ? -90 : -92.5} x2="0" y2="-95" transform={`rotate(${t})`} />
          ))}
          {ORBIT.map((_, k) => (
            <text key={k} className="v2-dial-num" x="0" y="-79" transform={`rotate(${k * 45})`}>{`F.${String(k + 1).padStart(2, "0")}`}</text>
          ))}
          <circle className="v2-dial-track" r="100" />
          <circle className="v2-dial-inner" r="74" />
        </svg>
      </div>
      <svg className="v2-dial-spin" viewBox="-100 -100 200 200" aria-hidden="true">
        <circle r="64" />
        <circle className="v2-dial-dot" cx="0" cy="64" r="1.3" />
      </svg>
      <svg className="v2-dial-window" viewBox="-100 -100 200 200" aria-hidden="true">
        <defs><linearGradient id="v2-dial-grad" x1="0" x2="1"><stop offset="0" stopColor="#ff8a1f" /><stop offset=".5" stopColor="#ff4d8d" /><stop offset="1" stopColor="#b86bff" /></linearGradient></defs>
        <path d={`M ${(-74 * Math.sin(Math.PI / 8)).toFixed(2)} ${(-74 * Math.cos(Math.PI / 8)).toFixed(2)} A 74 74 0 0 1 ${(74 * Math.sin(Math.PI / 8)).toFixed(2)} ${(-74 * Math.cos(Math.PI / 8)).toFixed(2)}`} />
      </svg>
      <span className="v2-dial-needle" aria-hidden="true" />
      <div className="v2-dial-read">
        <p className="v2-dial-deg"><span ref={deg}>000</span>°</p>
        {p.map((pl, i) => (
          <p key={pl.n} className={`v2-dial-step${i === ORBIT[front].d ? " is-active" : ""}`}><span>{pl.n}</span>{pl.name}<small>{pl.note}</small></p>
        ))}
      </div>
      {ORBIT.map(({ Fig, d }, k) => (
        <button key={k} type="button" className={`v2-dial-item${k === front ? " is-active" : ""}`} data-dial data-cursor="Turn" onClick={() => goTo.current(k)} aria-label={`Turn to ${p[d].name}`}>
          <Fig intensity={0.5} play={k === front} label="" />
        </button>
      ))}
    </div>
  );
}

// Version 5: one belt per step, running in turns left and right; the active belt is lit, hover holds it.
function StageBelt({ active, onPick }: { active: number; onPick: (i: number) => void }) {
  const p = hero.sheet.plates;
  return (
    <div className="v2-belt">
      {p.map((pl, i) => (
        <div key={pl.n} className={`v2-belt-row${i === active ? " is-active" : ""}${i % 2 ? " is-rev" : ""}`} onMouseEnter={() => onPick(i)}>
          <p className="v2-belt-label"><span>{pl.n}</span>{pl.name}<small>{pl.note}</small></p>
          <div className="v2-belt-track">
            <div className="v2-belt-run" style={{ animationDuration: `${26 + i * 5}s` }}>
              {[0, 1].map((rep) => STAGE_FIGS[i].concat(STAGE_FIGS[(i + 1) % 4][2]).map((Fig, j) => (
                <div key={`${rep}-${j}`} className="v2-belt-fig" aria-hidden={rep === 1 || undefined}><Fig intensity={0.4} label="" /></div>
              )))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// Version 6: the step number drawn huge in hairlines, its figure in front, a ruler counting the steps.
function StageNumeral({ active, onPick }: { active: number; onPick: (i: number) => void }) {
  const p = hero.sheet.plates;
  return (
    <div className="v2-num">
      <div className="v2-num-big" aria-hidden="true">
        {p.map((pl, i) => <span key={pl.n} className={i === active ? "is-active" : i < active ? "is-past" : ""}>{pl.n}</span>)}
      </div>
      <div className="v2-num-fig">
        {STAGE_FIGS.map((figs, i) => {
          const Fig = figs[0];
          return <div key={i} className={`v2-num-one${i === active ? " is-active" : ""}`}><Fig intensity={0.7} play={i === active} label="" /></div>;
        })}
      </div>
      <div className="v2-num-text">
        {p.map((pl, i) => <p key={pl.n} className={i === active ? "is-active" : ""}>{pl.name}<small>{pl.note}</small></p>)}
      </div>
      <ol className="v2-num-ruler">
        {p.map((pl, i) => (
          <li key={pl.n} className={i === active ? "is-active" : i < active ? "is-past" : ""} onMouseEnter={() => onPick(i)}>
            <i /><span>{pl.n}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* Strips of tiles above and below the hero, in our own marks: registration crosses, an index
   label per figure, rules like the preloader number, a step ruler and the copy's dot grid.
   Each figure belongs to a step; the tiles of the step at the front of the orbit light up. */
type Tile = { k: "fig"; Fig: FigC; d: number; w: number } | { k: "rule" | "ticks" | "dots" | "gap"; w: number };
const TILES_TOP: Tile[] = [
  { k: "dots", w: 1.3 }, { k: "fig", Fig: Phosphor, d: 0, w: 2 }, { k: "rule", w: 0.8 }, { k: "fig", Fig: Laptop, d: 1, w: 2 },
  { k: "ticks", w: 1.3 }, { k: "fig", Fig: Dish, d: 3, w: 2 }, { k: "gap", w: 0.4 }, { k: "fig", Fig: Cabinet, d: 2, w: 2 }, { k: "dots", w: 1.2 },
];
const TILES_BOTTOM: Tile[] = [
  { k: "ticks", w: 1 }, { k: "fig", Fig: Patch, d: 2, w: 2.2 }, { k: "gap", w: 0.4 }, { k: "fig", Fig: Loupe, d: 0, w: 2 }, { k: "rule", w: 0.8 },
  { k: "fig", Fig: Keyboard, d: 1, w: 2 }, { k: "dots", w: 1.2 }, { k: "fig", Fig: Vault, d: 3, w: 2 }, { k: "rule", w: 0.6 },
];
function TileStrip({ tiles, active, where, moving = false }: { tiles: Tile[]; active: number; where: "top" | "bottom"; moving?: boolean }) {
  const p = hero.sheet.plates;
  const first = where === "top" ? 1 : 5;
  // A moving strip runs the tiles twice in a row and slides by one set, so the loop has no seam.
  const list = moving ? tiles.concat(tiles) : tiles;
  const body = list.map((t, j) => {
        const i = j % tiles.length;
        const key = j;
        const w = moving ? { width: `${t.w * 92}px` } : undefined;
        if (t.k !== "fig") return <div key={key} style={w} className={`v2-tile is-${t.k}`}>{t.k === "ticks" && <span>{where === "top" ? "0—100" : "01—04"}</span>}</div>;
        const f = first + tiles.slice(0, i).filter((x) => x.k === "fig").length;
        const { Fig } = t;
        return (
          <div key={key} style={w} className={`v2-tile is-fig${t.d === active ? " is-active" : ""}`}>
            <span className="v2-tile-label">F.{String(f).padStart(2, "0")} · {p[t.d].name}</span>
            <i className="v2-tile-cross" /><i className="v2-tile-cross" />
            <div className="v2-tile-fig"><Fig intensity={0.5} play={t.d === active} label="" /></div>
          </div>
        );
      });
  if (moving) {
    return (
      <div className={`v2-tiles v2-tiles-${where} is-moving`} aria-hidden="true">
        <div className="v2-tiles-run">{body}</div>
      </div>
    );
  }
  return (
    <div className={`v2-tiles v2-tiles-${where}`} style={{ gridTemplateColumns: tiles.map((t) => `${t.w}fr`).join(" ") }} aria-hidden="true">
      {body}
    </div>
  );
}

/* Hero "center": the orbit in the middle of the page, in four layouts.
   strip   — tile strips above and below; copy on the left, the steps on the right.
   stack   — headline centred above the orbit, copy and buttons centred below.
   corners — the orbit large; kicker, status, headline and buttons in the four corners.
   frame   — headline and buttons in one row, the orbit in a frame with the steps as its header. */
function HeroCenter({ layout }: { layout: "strip" | "stack" | "corners" | "frame" }) {
  const p = hero.sheet.plates;
  const [active, setActive] = useState(0);
  const now = useNow();
  const open = studioOpen(now);
  const title = <h1 className="v2-hc-title" data-sweep>{hero.centerTitle.join(" ")}</h1>;
  const kicker = <p className="v2-hc-kicker" data-bp-in>{hero.centerKicker}</p>;
  const sub = <p className="v2-hc-sub" data-sweep>{hero.bpSub}</p>;
  const actions = (
    <div className="v2-hc-actions" data-bp-in>
      <Btn kind="dark" href={mail}>{hero.cta}</Btn>
      <Btn kind="line" href="#work">Our work</Btn>
    </div>
  );
  const info = (
    <dl className="v2-hc-info" data-bp-in>
      <div><dt>Status</dt><dd suppressHydrationWarning><i className={`v2-status${open ? " is-open" : ""}`} />{open === null ? "—" : open ? "Open, at our desks" : "Closed, back at 09:00"}</dd></div>
      <div><dt>Reply</dt><dd>{hero.sheet.reply}</dd></div>
    </dl>
  );
  const steps = (
    <ol className="v2-hc-steps" aria-hidden="true">
      {p.map((pl, i) => <li key={pl.n} className={i === active ? "is-active" : ""}><span>{pl.n}</span>{pl.name}<i /></li>)}
    </ol>
  );
  const orbit = <div className="v2-hc-orbit"><StageOrbit onFront={setActive} /></div>;
  return (
    <section className={`v2-hc v2-hc-${layout}`} id="top">
      {layout === "strip" && (
        <>
          <TileStrip tiles={TILES_TOP} active={active} where="top" />
          <div className="v2-hc-main">
            <div className="v2-hc-left">{kicker}{title}{sub}{actions}</div>
            {orbit}
            <div className="v2-hc-right">{steps}{info}</div>
          </div>
          <TileStrip tiles={TILES_BOTTOM} active={active} where="bottom" />
        </>
      )}
      {layout === "stack" && (
        <div className="v2-hc-main">
          {kicker}{title}{orbit}{sub}{actions}
          <div className="v2-hc-base">{steps}{info}</div>
        </div>
      )}
      {layout === "corners" && (
        <div className="v2-hc-main">
          <i className="v2-hc-mark" /><i className="v2-hc-mark" /><i className="v2-hc-mark" /><i className="v2-hc-mark" />
          <div className="v2-hc-tl">{kicker}{steps}</div>
          <div className="v2-hc-tr">{info}</div>
          {orbit}
          <div className="v2-hc-bl">{title}{sub}</div>
          <div className="v2-hc-br">{actions}</div>
        </div>
      )}
      {layout === "frame" && (
        <div className="v2-hc-main">
          <div className="v2-hc-head"><div><p className="v2-bp-tag" data-sweep>{hero.tag}</p>{title}</div>{info}</div>
          <div className="v2-hc-frame">{steps}{orbit}</div>
          <div className="v2-hc-foot">{sub}{actions}</div>
        </div>
      )}
    </section>
  );
}

/* Hero "board": thin-line layout. The board holds the exploded drawing; the highlighted plate
   walks through the layers and follows the pointer. The bottom row is live studio information. */
function HeroBoard({ stage = "sheet", flip = false, belt = false }: { stage?: string; flip?: boolean; belt?: boolean }) {
  const p = hero.sheet.plates;
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);
  const now = useNow();
  const open = studioOpen(now);

  // Without a pointer on it, the highlight walks through the layers.
  useEffect(() => {
    if (hovering || stage === "orbit" || stage === "dial") return;
    const id = setInterval(() => setActive((a) => (a + 1) % p.length), 2600);
    return () => clearInterval(id);
  }, [hovering, p.length, stage]);

  const pick = (i: number) => { setActive(i); setHovering(true); };
  return (
    <section className={`v2-bp${flip ? " is-flip" : ""}${belt ? " is-belt" : ""}${stage === "dial" ? " is-dial" : ""}`} id="top" data-sheet onMouseLeave={() => setHovering(false)}>
      {stage !== "sheet" && !belt && <TileStrip tiles={TILES_TOP} active={active} where="top" />}
      <div className="v2-bp-main">
        <div className="v2-bp-copy">
          <p className="v2-bp-tag" data-sweep>{hero.tag}</p>
          <h1 className="v2-bp-title" data-sweep>{hero.bpTitle}</h1>
          <p className="v2-bp-sub" data-sweep>{hero.bpSub}</p>
          <div className="v2-bp-actions" data-bp-in>
            <Btn kind="dark" href={mail} lg>{hero.cta}</Btn>
            <Btn kind="line" href="#work" lg>Our work</Btn>
          </div>
        </div>
        <div className="v2-bp-stage" data-stage={stage}>
          {stage === "sheet" ? (
            <div className="v2-bp-board">
              <BoardStrip figs={STRIP_TOP} where="top" />
              <div className="v2-bp-board-in"><SheetFigure active={active} onPick={pick} /></div>
              <BoardStrip figs={STRIP_BOTTOM} where="bottom" />
            </div>
          ) : stage === "matrix" ? <StageMatrix active={active} onPick={pick} />
            : stage === "focus" ? <StageFocus active={active} onPick={pick} />
            : stage === "orbit" ? <StageOrbit onFront={setActive} />
            : stage === "dial" ? <StageDial onFront={setActive} />
            : stage === "belt" ? <StageBelt active={active} onPick={pick} />
            : stage === "numeral" ? <StageNumeral active={active} onPick={pick} />
            : <StagePath active={active} onPick={pick} />}
        </div>
      </div>
      {stage !== "sheet" && (belt
        ? <TileStrip tiles={TILES_TOP.concat(TILES_BOTTOM)} active={active} where="bottom" moving />
        : <TileStrip tiles={TILES_BOTTOM} active={active} where="bottom" />)}
      <dl className="v2-bp-cells v2-bp-cells-bottom">
        <div className="v2-bp-cells-blank" aria-hidden="true" />
        <div><dt>Status</dt><dd suppressHydrationWarning><i className={`v2-status${open ? " is-open" : ""}`} />{open === null ? "—" : open ? "Open, at our desks" : "Closed, back at 09:00"}</dd></div>
        <div><dt>Reply</dt><dd>{hero.sheet.reply}</dd></div>
        <div><dt>Disciplines</dt><dd>{hero.sheet.disciplines}</dd></div>
      </dl>
    </section>
  );
}

/* ---------- Hero "hours": your working day against ours ---------- */
const DAY_START = 9, DAY_END = 18;
const wrap24 = (h: number) => ((h % 24) + 24) % 24;
const hhmm = (h: number) => {
  const m = Math.round(wrap24(h) * 60) % 1440;
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
};
const working = (h: number) => h >= DAY_START && h < DAY_END;
const cityOf = (tz: string) => (tz.split("/").pop() ?? tz).replace(/_/g, " ");
// A stretch of the 24-hour ribbon, split in two where it runs past midnight.
const bands = (start: number, len: number): [number, number][] => {
  const s = wrap24(start);
  return s + len <= 24 ? [[s, len]] : [[s, 24 - s], [0, len - (24 - s)]];
};

function HeroHours() {
  const now = useNow();
  const [tz, setTz] = useState("");
  const [hover, setHover] = useState<number | null>(null);
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setTz(Intl.DateTimeFormat().resolvedOptions().timeZone), []);
  const ready = now && tz;
  const utc = now ? now.getUTCHours() + now.getUTCMinutes() / 60 : 0;
  const youOff = ready ? offsetHours(tz, now) : 0;
  const ourOff = now ? offsetHours(studio.timeZone, now) : 0;
  const diff = ourOff - youOff; // studio time minus visitor time
  const youNow = wrap24(utc + youOff);
  const ourNow = wrap24(utc + ourOff);

  const steps = Array.from({ length: 96 }, (_, k) => k / 4);
  const both = steps.map((t) => working(t) && working(wrap24(t + diff)));
  const overlap = both.filter(Boolean).length / 4;
  const runs: [number, number][] = [];
  both.forEach((on, k) => {
    if (!on) return;
    const last = runs[runs.length - 1];
    if (last && last[0] + last[1] === k / 4) last[1] += 0.25; else runs.push([k / 4, 0.25]);
  });

  const state = working(ourNow)
    ? `We are at our desks, ${Math.floor(ourNow - DAY_START)} ${Math.floor(ourNow - DAY_START) === 1 ? "hour" : "hours"} into the day.`
    : `Our day starts in ${Math.ceil(wrap24(DAY_START - ourNow))} ${Math.ceil(wrap24(DAY_START - ourNow)) === 1 ? "hour" : "hours"}.`;
  const pct = (h: number) => `${(h / 24) * 100}%`;

  return (
    <section className="v2-hours" id="top">
      <div className="v2-hours-top">
        <span>({hero.hours.label})</span>
        <span>{cityOf(studio.timeZone)} <Clock /> {studio.timeZoneLabel}</span>
      </div>
      <h1 className="v2-hours-title">
        <span>{ready ? <>It&rsquo;s <b>{hhmm(youNow)}</b> in {cityOf(tz)}.</> : <>It&rsquo;s <b>--:--</b> where you are.</>}</span>
        <span className="v2-hours-state">{now ? state : " "}</span>
      </h1>
      <div className="v2-hours-foot">
        <p>{ready ? (overlap > 0 ? hero.hours.overlap(overlap) : hero.hours.noOverlap) : hero.sub}</p>
        <a className="v2-hours-cta" href={mail}>{hero.cta} <span aria-hidden="true">↗</span></a>
      </div>
      <div
        className="v2-ribbon"
        onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); setHover(Math.max(0, Math.min(24, ((e.clientX - r.left) / r.width) * 24))); }}
        onMouseLeave={() => setHover(null)}
        aria-hidden="true"
      >
        <div className="v2-ribbon-hours">{Array.from({ length: 24 }, (_, h) => <span key={h} className={h % 6 === 0 ? "is-six" : h % 3 === 0 ? "" : "is-minor"} style={{ left: pct(h) }}>{h % 3 === 0 ? String(h).padStart(2, "0") : ""}</span>)}</div>
        <div className="v2-ribbon-row">
          <em>You{ready ? ` — ${cityOf(tz)}` : ""}</em>
          {bands(DAY_START, DAY_END - DAY_START).map(([s, l], k) => <i key={k} className="v2-band" style={{ left: pct(s), width: pct(l) }} />)}
        </div>
        <div className="v2-ribbon-row">
          <em>{studio.name} — studio</em>
          {ready && bands(DAY_START - diff, DAY_END - DAY_START).map(([s, l], k) => <i key={k} className="v2-band v2-band-us" style={{ left: pct(s), width: pct(l) }} />)}
        </div>
        {ready && runs.map(([s, l], k) => <i key={k} className="v2-overlap" style={{ left: pct(s), width: pct(l) }} />)}
        {ready && <span className="v2-ribbon-now" style={{ left: pct(youNow) }}><b>Now</b></span>}
        {ready && hover !== null && (
          <span className="v2-ribbon-scrub" style={{ left: pct(hover) }}>
            <b>Your {hhmm(hover)} · Our {hhmm(hover + diff)}</b>
          </span>
        )}
      </div>
    </section>
  );
}

export function Hero({ variant }: { variant: string }) {
  if (variant === "c-strip" || variant === "c-stack" || variant === "c-corners" || variant === "c-frame") {
    return <HeroCenter layout={variant.slice(2) as "strip" | "stack" | "corners" | "frame"} />;
  }
  if (variant === "orbit-r") return <HeroBoard stage="orbit" flip />;
  if (variant === "orbit-rb") return <HeroBoard stage="orbit" belt />;
  if (variant === "orbit-dial") return <HeroBoard stage="dial" belt />;
  if (variant === "sheet" || variant === "matrix" || variant === "focus" || variant === "path" || variant === "orbit" || variant === "belt" || variant === "numeral") return <HeroBoard stage={variant} />;
  if (variant === "hours") return <HeroHours />;
  if (variant === "chips") return <HeroChips />;
  const still = variant === "still";
  return (
    <section className={`v2-hero${still ? " is-still" : " is-story"}`} data-hero={variant} data-story={still ? undefined : ""} id="top">
      <div className="v2-hero-sticky">
        <div className="v2-hero-copy">
          <h1 className="v2-display" data-rise>{hero.title}</h1>
          <ol className="v2-stages">
            {hero.stages.map((s, i) => (
              <li key={s.name} data-stage={i} className={still ? (i === 3 ? "is-on" : "") : i === 0 ? "is-on" : ""}>
                <span className="v2-stage-name">{s.name}</span>
                <span className="v2-stage-text">{s.text}</span>
              </li>
            ))}
          </ol>
          <div className="v2-hero-foot">
            <p>{hero.sub}</p>
            <Cta />
          </div>
        </div>
        <Device still={still} />
        {!still && <div className="v2-hero-progress" aria-hidden="true"><span data-progress /></div>}
      </div>
    </section>
  );
}

/* ---------- Intro ---------- */

export function Intro() {
  return (
    <section className="v2-intro v2-wrap">
      <p className="v2-intro-text" data-words>{intro}</p>
    </section>
  );
}

/* ---------- Work ---------- */

// Hairline figures (github.com/lucasmarkes/hairline, MIT) stand in for case-study images.
// Each project gets the figure closest to what was built.
const PROJECT_FIGS: ComponentType<HairlineProps>[] = [Laptop, Phone, Basket, Plot];
const STEP_FIGS: ComponentType<HairlineProps>[] = [Loupe, Riffle, Keyboard, Branches];

function ProjectArt({ i, play }: { i: number; play?: boolean }) {
  const p = projects[i];
  const Fig = PROJECT_FIGS[i % PROJECT_FIGS.length];
  return (
    <div className="v2-art" style={{ background: p.hue, ["--fig-ink" as string]: p.ink, ["--fig-bg" as string]: p.hue }}>
      <div className="v2-fig-box"><Fig play={play} intensity={0.6} label={`Line drawing standing in for the ${p.name} case study`} /></div>
    </div>
  );
}

export function Work({ variant }: { variant: string }) {
  const [hover, setHover] = useState(0);
  return (
    <section className={`v2-work v2-work-${variant}`} id="work">
      <div className="v2-wrap v2-head">
        <Count n={`(${String(projects.length).padStart(2, "0")})`} word="projects" />
        <p className="v2-note">Project names and images are placeholders until the first case studies are ready.</p>
      </div>
      {variant === "list" ? (
        <div className="v2-wrap v2-list" data-hover-list>
          {projects.map((p, i) => (
            <a key={p.name} href="#work" className="v2-list-row" onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)}>
              <span className="v2-list-name">{p.name}</span>
              <span className="v2-list-what">{p.what}</span>
              <span className="v2-list-year">{p.year}</span>
            </a>
          ))}
          <div className="v2-list-preview" data-hover-preview aria-hidden="true">
            {projects.map((p, i) => <div key={p.name} className={i === hover ? "is-on" : ""}><ProjectArt i={i} /></div>)}
          </div>
        </div>
      ) : (
        <div className="v2-wrap v2-stack" data-stack>
          {projects.map((p, i) => (
            <a key={p.name} href="#work" className="v2-card" style={{ top: `calc(96px + ${i * 22}px)` }}>
              <div className="v2-card-meta">
                <span className="v2-card-name">{p.name}</span>
                <span>{p.what}</span>
                <span>{p.year}</span>
              </div>
              <ProjectArt i={i} />
            </a>
          ))}
        </div>
      )}
    </section>
  );
}

/* ---------- Services ---------- */

export function Services({ variant = "tabs" }: { variant?: string }) {
  if (variant === "tabs") return <Ecosystem />;
  return <ServicesList />;
}

/* Services in the Figma "ecosystem" layout: stacked cards with tabs, a floating project card and the CTA. */
const TAB_LEFT = [48.97, 28.55, 13.76, 40.36]; // tab position per card, % of card width, from the Figma frame

function Tab() {
  return (
    <svg className="v2-eco-tab" viewBox="0 0 484 66" width="484" height="66" preserveAspectRatio="none" aria-hidden="true">
      <path className="v2-eco-tab-fill" d="M0 64C7.4 64 14.58 61.43 20.3 56.74L80.6 7.26C86.32 2.57 93.5 0 100.9 0H383C390.4 0 397.58 2.57 403.3 7.26L463.6 56.74C469.32 61.43 476.5 64 483.9 64V66H0Z" />
      <path className="v2-eco-tab-line" d="M0 65C7.4 65 14.58 62.43 20.3 57.74L80.6 8.26C86.32 3.57 93.5 1 100.9 1H383C390.4 1 397.58 3.57 403.3 8.26L463.6 57.74C469.32 62.43 476.5 65 483.9 65" />
    </svg>
  );
}

function Ecosystem() {
  const p = projects[0];
  return (
    <section className="v2-eco" id="services">
      <div className="v2-eco-tools">
        <p className="v2-eco-tools-label">Tools we build with</p>
        <ul>{tools.map((t) => <li key={t}>{t}</li>)}</ul>
      </div>
      <div className="v2-eco-head">
        <div className="v2-eco-head-left">
          <Count n={servicesHead.count} word={servicesHead.word} />
          <img className="v2-eco-arrow" src="/figma/arrow-long.svg" alt="" width={141} height={66} />
        </div>
        <Count n={servicesHead.rightCount} word={servicesHead.rightWord} as="p" />
      </div>
      <div className="v2-eco-stack" data-eco>
        {serviceCards.map((c, i) => (
          <article key={c.name} className={`v2-eco-card${i === 0 ? " is-first" : ""}`} style={{ ["--tab" as string]: `${TAB_LEFT[i]}%` }}>
            <Tab />
            <span className="v2-eco-tab-label">{c.tab}</span>
            <div className="v2-eco-row">
              <h3 className="v2-eco-name"><span className="v2-eco-num">{String(i + 1).padStart(2, "0")}</span>{c.name}</h3>
              {i > 0 && <span className="v2-eco-tag">{c.tag}</span>}
              <div className="v2-eco-right">
                <p>{c.line}</p>
                <a className="v2-eco-go" href={mail} aria-label={`Ask about ${c.name}`}>
                  <img src="/figma/arrow-circle.svg" alt="" width={20} height={20} />
                </a>
              </div>
            </div>
            {i === serviceCards.length - 1 && <div className="v2-eco-cta"><Cta /></div>}
          </article>
        ))}
        <div className="v2-eco-float" data-eco-float aria-hidden="true">
          <div className="v2-eco-float-card">
            <div className="v2-eco-float-img"><ProjectArt i={0} play /></div>
            <div className="v2-eco-float-foot">
              <span className="v2-eco-float-who">
                <span className="v2-eco-float-avatar" />
                <span><strong>{p.name}</strong><em>{p.what}</em></span>
              </span>
              <span className="v2-eco-float-btn">View case</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServicesList() {
  const [open, setOpen] = useState(0);
  return (
    <section className="v2-services v2-wrap" id="services">
      <div className="v2-head">
        <h2 className="v2-h2">What we do</h2>
        <p className="v2-note">Book one service or all of them. Most clients start with design and stay for the build.</p>
      </div>
      <ul className="v2-acc">
        {services.map((s, i) => {
          const on = open === i;
          return (
            <li key={s.name} className={on ? "is-open" : ""}>
              <button className="v2-acc-head" aria-expanded={on} onClick={() => setOpen(on ? -1 : i)}>
                <span className="v2-acc-name">{s.name}</span>
                <span className="v2-acc-time">{s.time}</span>
                <span className="v2-acc-icon" aria-hidden="true" />
              </button>
              <div className="v2-acc-body">
                <div className="v2-acc-inner">
                  <p>{s.text}</p>
                  <ul>{s.items.map((it) => <li key={it}>{it}</li>)}</ul>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/* ---------- Process ---------- */

function StepFig({ i }: { i: number }) {
  const Fig = STEP_FIGS[i % STEP_FIGS.length];
  return <div className="v2-step-fig"><Fig intensity={0.6} label={`Line drawing for the ${process[i].name} step`} /></div>;
}

export function Process({ variant }: { variant: string }) {
  return (
    <section className={`v2-process v2-process-${variant}`} id="process" data-hsection={variant === "horizontal" ? "" : undefined}>
      <div className="v2-process-sticky">
        <div className="v2-wrap v2-head">
          <Count n={`(${String(process.length).padStart(2, "0")})`} word="steps" />
          <p className="v2-note">A typical product engagement, from first call to launch. Smaller projects move faster.</p>
        </div>
        <div className="v2-process-track" data-htrack>
          {process.map((s, i) => (
            <article key={s.name} className="v2-step">
              <span className="v2-step-when">{s.when}</span>
              <h3>{s.name}</h3>
              <p>{s.text}</p>
              <StepFig i={i} />
              <div className="v2-step-bar" aria-hidden="true"><span style={{ width: `${(i + 1) * 25}%` }} /></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Studio and time zones ---------- */

const CITIES = [
  { name: "London", tz: "Europe/London" },
  { name: "New York", tz: "America/New_York" },
  { name: "Singapore", tz: "Asia/Singapore" },
];

function offsetHours(tz: string, at: Date) {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "numeric", minute: "numeric", hourCycle: "h23", day: "numeric" }).formatToParts(at);
  const g = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  const utc = at.getUTCHours() + at.getUTCMinutes() / 60;
  let diff = g("hour") + g("minute") / 60 - utc;
  if (g("day") !== at.getUTCDate()) diff += diff < 0 ? 24 : -24;
  if (diff > 14) diff -= 24;
  if (diff < -12) diff += 24;
  return diff;
}

function useNow() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);
  return now;
}

export function Clock({ tz = studio.timeZone }: { tz?: string }) {
  const now = useNow();
  const t = now ? new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "2-digit", minute: "2-digit" }).format(now) : "--:--";
  return <span suppressHydrationWarning>{t}</span>;
}

export function Studio() {
  const now = useNow();
  // Each row shows that city's 9:00 to 18:00 working day on the studio's 24-hour clock.
  const home = now ? offsetHours(studio.timeZone, now) : 8;
  const rows = [{ name: "Studio", tz: studio.timeZone }, ...CITIES].map((c) => {
    const start = (((9 - ((now ? offsetHours(c.tz, now) : 0) - home)) % 24) + 24) % 24;
    return { ...c, start };
  });
  return (
    <section className="v2-studio" id="studio">
      <div className="v2-wrap v2-studio-grid">
        <div>
          <h2 className="v2-h2">One team, across your time zone</h2>
          <ul className="v2-principles">
            {principles.map((p) => <li key={p.name}><h3>{p.name}</h3><p>{p.text}</p></li>)}
          </ul>
        </div>
        <div className="v2-tz">
          <div className="v2-tz-now">
            <span className="v2-dot" />
            <span>Studio time <strong><Clock /></strong> {studio.timeZoneLabel}</span>
          </div>
          <div className="v2-tz-chart" role="img" aria-label="Working hours of the studio compared with London, New York and Singapore">
            {rows.map((r) => (
              <div key={r.name} className="v2-tz-row">
                <span className="v2-tz-name">{r.name}</span>
                <div className="v2-tz-bar">
                  {[0, 24].map((shift) => (
                    <span key={shift} style={{ left: `${((r.start - shift) / 24) * 100}%`, width: `${(9 / 24) * 100}%` }} />
                  ))}
                </div>
              </div>
            ))}
            <div className="v2-tz-axis" aria-hidden="true"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div>
          </div>
          <p className="v2-note">Working hours, 9:00 to 18:00 local, on studio time. Studio location and time zone are placeholders.</p>
        </div>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */

export function Faq() {
  const [open, setOpen] = useState(-1);
  return (
    <section className="v2-faq v2-wrap">
      <Count n={`(${String(faq.length).padStart(2, "0")})`} word="questions" />
      <ul className="v2-acc v2-acc-small">
        {faq.map((f, i) => {
          const on = open === i;
          return (
            <li key={f.q} className={on ? "is-open" : ""}>
              <button className="v2-acc-head" aria-expanded={on} onClick={() => setOpen(on ? -1 : i)}>
                <span className="v2-acc-name">{f.q}</span>
                <span className="v2-acc-icon" aria-hidden="true" />
              </button>
              <div className="v2-acc-body"><div className="v2-acc-inner"><p>{f.a}</p></div></div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/* ---------- Closing and footer ---------- */

export function Closing() {
  return (
    <footer className="v2-closing">
      <div className="v2-wrap v2-closing-top">
        <h2 className="v2-display v2-closing-title">{closing.title}</h2>
        <div className="v2-closing-side">
          <p>{closing.text}</p>
          <Cta label={closing.cta} />
          <a className="v2-mail" href={mail}>{studio.email}</a>
        </div>
      </div>
      <div className="v2-wrap v2-foot">
        <ul>{studio.socials.map((s) => <li key={s}><a href="#top">{s}</a></li>)}</ul>
        <span>Studio time <Clock /> {studio.timeZoneLabel}</span>
        <span>© {new Date().getFullYear()} {studio.name}</span>
      </div>
      <div className="v2-wordmark" aria-hidden="true" data-letters>{studio.name}</div>
    </footer>
  );
}
