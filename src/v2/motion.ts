// V2 motion. Each effect hooks onto data-* attributes in sections.tsx.
// Returns a cleanup that undoes everything, so the page can re-run it when settings change.
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function splitWords(el: HTMLElement) {
  if (el.dataset.split) return;
  const words = (el.textContent ?? "").split(/\s+/).filter(Boolean);
  el.textContent = "";
  words.forEach((w, i) => {
    const o = document.createElement("span"); o.className = "v2-w";
    const n = document.createElement("span"); n.className = "v2-wi"; n.textContent = w;
    o.append(n); el.append(o);
    if (i < words.length - 1) el.append(" ");
  });
  el.dataset.split = "1";
}

function splitLetters(el: HTMLElement) {
  if (el.dataset.split) return;
  const text = el.textContent ?? "";
  el.textContent = "";
  for (const ch of text) {
    const o = document.createElement("span"); o.className = "v2-ch";
    const n = document.createElement("span"); n.className = "v2-chi"; n.textContent = ch;
    o.append(n); el.append(o);
  }
  el.dataset.split = "1";
}

const clamp = (v: number) => Math.max(0, Math.min(1, v));

export function runMotion(root: HTMLElement, opts: { intro: boolean; delay?: number }): () => void {
  const d0 = opts.delay ?? 0;
  const cleanups: (() => void)[] = [];
  const ctx = gsap.context(() => {
    // Hero headline: words rise once on load.
    root.querySelectorAll<HTMLElement>("[data-rise]").forEach((el) => {
      splitWords(el);
      if (opts.intro) gsap.from(el.querySelectorAll(".v2-wi"), { yPercent: 105, duration: 1.1, ease: "power4.out", stagger: 0.05, delay: d0 + 0.1 });
    });

    // Board hero: tiles and copy come in, the traces draw out, then the drawing's plates come apart.
    const bp = root.querySelector<HTMLElement>(".v2-bp, .v2-hc");
    if (bp) {
      const plates = Array.from(bp.querySelectorAll<SVGGElement>("[data-plate]"));
      const rails = Array.from(bp.querySelectorAll<SVGLineElement>("[data-rail]"));
      const shift = bp.querySelector<SVGGElement>("[data-sheet-shift]");
      // Plates sit `gap` apart, each bobbing a little on its own beat; the pointer nudges the drawing.
      // The highlighted plate (data-active on the drawing) rises a little out of the stack.
      const fig = bp.querySelector<SVGSVGElement>("[data-sheet-fig]");
      const lift = plates.map(() => 0);
      const setGap = (gap: number, t = 0, px = 0) => {
        const on = Number(fig?.dataset.active ?? -1);
        plates.forEach((g, i) => {
          lift[i] += ((i === on ? 16 : 0) - lift[i]) * 0.12;
          g.setAttribute("transform", `translate(0 ${(-i * gap - lift[i] + Math.sin(t * 1.4 + i * 0.9) * 4).toFixed(2)})`);
        });
        rails.forEach((l) => l.setAttribute("y2", String(Number(l.getAttribute("y1")) - gap * 3)));
        shift?.setAttribute("transform", `translate(${px.toFixed(2)} ${(gap * 3) / 2 - 170})`);
      };
      const open = { v: opts.intro ? 0 : 96 };
      const pointer = { x: 0 };
      const toX = gsap.quickTo(pointer, "x", { duration: 1.2, ease: "power3" });
      if (opts.intro) {
        sweepIn(Array.from(bp.querySelectorAll<HTMLElement>("[data-sweep]")), d0);
        gsap.from(bp.querySelectorAll("[data-bp-in]"), { y: 18, opacity: 0, duration: 0.9, ease: "power3.out", stagger: 0.08, delay: d0 + 0.45 });
        gsap.from(bp.querySelectorAll(".v2-bp-cells-bottom > div, .v2-strip-cell"), { opacity: 0, y: 10, duration: 0.7, ease: "power2.out", stagger: 0.05, delay: d0 + 0.3 });
        const stageIn = bp.querySelector(".v2-matrix, .v2-focus, .v2-path, .v2-orbit, .v2-dial, .v2-belt, .v2-num");
        if (stageIn) gsap.from(stageIn, { opacity: 0, y: 16, scale: 0.97, duration: 1.2, ease: "power3.out", delay: d0 + 0.35 });
        if (bp.querySelector(".v2-bp-board")) gsap.from(bp.querySelector(".v2-bp-board"), { scale: 0.94, opacity: 0, duration: 1.1, ease: "power3.out", delay: d0 + 0.3 });
        gsap.to(open, { v: 96, duration: 1.6, ease: "power3.inOut", delay: d0 + 0.9 });
      }
      // Scrolling past the hero pulls the plates further apart.
      const scroll = { v: 0 };
      ScrollTrigger.create({ trigger: bp, start: "top top", end: "bottom top", onUpdate: (st) => { scroll.v = st.progress; } });
      const tick = (time: number) => {
        const breathe = Math.sin(time * 0.8) * 12 * (open.v / 96);
        setGap(open.v + breathe + scroll.v * 40, time, pointer.x);
      };
      gsap.ticker.add(tick);
      const lean = (e: MouseEvent) => toX((e.clientX / innerWidth - 0.5) * 24);
      addEventListener("mousemove", lean);
      cleanups.push(() => { gsap.ticker.remove(tick); removeEventListener("mousemove", lean); });
      cleanups.push(() => setGap(96));
    }

    // Figma hero: the word chips drop in, tilting into place, and lean a little toward the pointer.
    const chips = Array.from(root.querySelectorAll<HTMLElement>("[data-chip]"));
    if (chips.length) {
      if (opts.intro) gsap.from(chips, { y: -140, rotate: (i) => [14, -10, 12][i] ?? 0, opacity: 0, duration: 1.2, ease: "back.out(1.6)", stagger: 0.12, delay: d0 + 0.15 });
      const tos = chips.map((c) => ({ x: gsap.quickTo(c, "x", { duration: 0.8, ease: "power3" }), y: gsap.quickTo(c, "y", { duration: 0.8, ease: "power3" }) }));
      const lean = (e: MouseEvent) => {
        const dx = e.clientX / innerWidth - 0.5, dy = e.clientY / innerHeight - 0.5;
        tos.forEach((t, i) => { const k = (i + 1) * 10; t.x(dx * k); t.y(dy * k); });
      };
      addEventListener("mousemove", lean);
      cleanups.push(() => removeEventListener("mousemove", lean));
    }

    // Hero product story: four layers wipe in as the pinned section scrolls.
    const story = root.querySelector<HTMLElement>("[data-story]");
    if (story) {
      const layers = Array.from(story.querySelectorAll<HTMLElement>("[data-layer]")).slice(1);
      const stages = Array.from(story.querySelectorAll<HTMLElement>("[data-stage]"));
      const urls = Array.from(story.querySelectorAll<HTMLElement>("[data-url]"));
      const bar = story.querySelector<HTMLElement>("[data-progress]");
      const device = story.querySelector<HTMLElement>("[data-device]");
      let cur = -1;
      const update = (p: number) => {
        layers.forEach((l, i) => {
          const t = clamp((p - (0.18 + i * 0.25)) / 0.12);
          l.style.clipPath = `inset(0 ${(1 - t) * 100}% 0 0)`;
        });
        // A stage counts as reached once its layer is half wiped in.
        const stage = [0.24, 0.49, 0.74].filter((t) => p >= t).length;
        if (stage !== cur) {
          cur = stage;
          stages.forEach((s, j) => s.classList.toggle("is-on", j === stage));
          urls.forEach((u, j) => u.classList.toggle("is-on", j === stage));
        }
        if (bar) bar.style.transform = `scaleX(${p})`;
        if (device) device.style.transform = `translateY(${(0.5 - p) * 24}px) rotate(${(0.5 - p) * -1.2}deg)`;
      };
      update(0);
      ScrollTrigger.create({ trigger: story, start: "top top", end: "bottom bottom", onUpdate: (st) => update(st.progress) });
      cleanups.push(() => {
        layers.forEach((l) => (l.style.clipPath = ""));
        if (device) device.style.transform = "";
        if (bar) bar.style.transform = "";
      });
    }

    // Intro paragraph: words light up while scrolling.
    root.querySelectorAll<HTMLElement>("[data-words]").forEach((el) => {
      splitWords(el);
      gsap.fromTo(el.querySelectorAll(".v2-w"), { opacity: 0.18 }, {
        opacity: 1, stagger: 0.1, ease: "none",
        scrollTrigger: { trigger: el, start: "top 78%", end: "bottom 50%", scrub: true },
      });
    });

    // Work, stacked cards: the card underneath shrinks back as the next one covers it.
    root.querySelectorAll<HTMLElement>("[data-stack]").forEach((wrap) => {
      const cards = Array.from(wrap.children) as HTMLElement[];
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) return;
        gsap.to(card, { scale: 0.94, ease: "none",
          scrollTrigger: { trigger: next, start: "top bottom", end: "top 30%", scrub: true } });
      });
    });

    // Work, list: the preview follows the cursor.
    root.querySelectorAll<HTMLElement>("[data-hover-list]").forEach((list) => {
      const pv = list.querySelector<HTMLElement>("[data-hover-preview]");
      if (!pv) return;
      const xTo = gsap.quickTo(pv, "x", { duration: 0.6, ease: "power3" });
      const yTo = gsap.quickTo(pv, "y", { duration: 0.6, ease: "power3" });
      gsap.set(pv, { autoAlpha: 0, scale: 0.85, xPercent: -50, yPercent: -50 });
      const move = (e: MouseEvent) => { const r = list.getBoundingClientRect(); xTo(e.clientX - r.left); yTo(e.clientY - r.top); };
      const show = () => gsap.to(pv, { autoAlpha: 1, scale: 1, duration: 0.35 });
      const hide = () => gsap.to(pv, { autoAlpha: 0, scale: 0.85, duration: 0.35 });
      list.addEventListener("mousemove", move);
      list.addEventListener("mouseenter", show);
      list.addEventListener("mouseleave", hide);
      cleanups.push(() => {
        list.removeEventListener("mousemove", move);
        list.removeEventListener("mouseenter", show);
        list.removeEventListener("mouseleave", hide);
      });
    });

    // Process: the track scrolls sideways while the section is held in place.
    root.querySelectorAll<HTMLElement>("[data-hsection]").forEach((sec) => {
      const track = sec.querySelector<HTMLElement>("[data-htrack]");
      if (!track || innerWidth < 760) return;
      const dist = () => Math.max(0, track.scrollWidth - track.clientWidth);
      const size = () => { sec.style.height = `${innerHeight + dist()}px`; };
      size();
      gsap.to(track, { x: () => -dist(), ease: "none",
        scrollTrigger: { trigger: sec, start: "top top", end: "bottom bottom", scrub: true, invalidateOnRefresh: true, onRefreshInit: size } });
      sec.classList.add("is-pinned");
      cleanups.push(() => { sec.style.height = ""; sec.classList.remove("is-pinned"); });
    });

    // Services (Figma layout): the tab cards slide up into their stacked places, the project card tilts in.
    root.querySelectorAll<HTMLElement>("[data-eco]").forEach((stack) => {
      const cards = stack.querySelectorAll<HTMLElement>(".v2-eco-card");
      gsap.from(cards, { y: (i) => 60 + i * 50, ease: "none", stagger: 0.08,
        scrollTrigger: { trigger: stack, start: "top 95%", end: "top 35%", scrub: true } });
      const float = stack.querySelector<HTMLElement>("[data-eco-float]");
      if (float) gsap.from(float, { rotate: -8, y: 120, opacity: 0, ease: "none",
        scrollTrigger: { trigger: stack, start: "top 85%", end: "top 30%", scrub: true } });
    });

    // Footer wordmark: letters rise when it comes into view.
    root.querySelectorAll<HTMLElement>("[data-letters]").forEach((el) => {
      splitLetters(el);
      gsap.from(el.querySelectorAll(".v2-chi"), { yPercent: 100, duration: 1.2, ease: "power4.out", stagger: 0.06,
        scrollTrigger: { trigger: el, start: "top 92%" } });
    });
  }, root);

  requestAnimationFrame(() => ScrollTrigger.refresh());

  return () => {
    cleanups.forEach((f) => f());
    ctx.revert();
  };
}

export { gsap, ScrollTrigger };

/* Line sweep: each line of a [data-sweep] element is covered by a dark block of fine rules with
   the accent gradient along its foot. The block draws in from the left, the line appears under
   it, and the block pulls away to the right. Lines follow one another. */
function sweepIn(els: HTMLElement[], d0 = 0) {
  let at = d0 + 0.15;
  for (const el of els) {
    if (!el.dataset.swept) {
      el.dataset.swept = "1";
      el.innerHTML = (el.textContent ?? "").split(/(\s+)/).map((w) => (/^\s+$/.test(w) || !w ? w : `<span class="v2-sw-w">${w}</span>`)).join("");
    }
    el.querySelectorAll(".v2-sw-bar").forEach((b) => b.remove());
    const words = Array.from(el.querySelectorAll<HTMLElement>(".v2-sw-w"));
    // A pill-shaped element (the tag) is swept as one piece.
    const whole = el.classList.contains("v2-bp-tag");
    const lines: HTMLElement[][] = [];
    if (whole) lines.push(words);
    else for (const w of words) {
      const last = lines[lines.length - 1];
      if (last && Math.abs(last[0].offsetTop - w.offsetTop) < 4) last.push(w); else lines.push([w]);
    }
    for (const line of lines) {
      const bar = document.createElement("i");
      bar.className = "v2-sw-bar";
      if (whole) Object.assign(bar.style, { left: "-2px", top: "-2px", width: `${el.offsetWidth + 4}px`, height: `${el.offsetHeight + 4}px` });
      else {
        const l = Math.min(...line.map((w) => w.offsetLeft));
        const r = Math.max(...line.map((w) => w.offsetLeft + w.offsetWidth));
        const h = line[0].offsetHeight;
        Object.assign(bar.style, { left: `${l - 4}px`, top: `${line[0].offsetTop - h * 0.06}px`, width: `${r - l + 8}px`, height: `${h * 1.12}px` });
      }
      el.appendChild(bar);
      const targets = whole ? [el] : line;
      gsap.set(targets, { opacity: whole ? 1 : 0 });
      if (whole) gsap.set(el, { color: "transparent", backgroundColor: "transparent", boxShadow: "none" });
      gsap.timeline({ delay: at, onComplete: () => bar.remove() })
        .fromTo(bar, { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.38, ease: "power3.inOut" })
        .set(targets, whole ? { clearProps: "color,backgroundColor,boxShadow" } : { opacity: 1 })
        .to(bar, { clipPath: "inset(0 0 0 100%)", duration: 0.5, ease: "power3.inOut" }, "+=0.08");
      at += 0.11;
    }
    at += 0.06;
  }
}
