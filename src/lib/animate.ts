// Applies the animation chosen for each section. Called again whenever the
// config changes; the returned function undoes everything it set up.
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Wrap each word in .w > .wi once, so text can be revealed word by word.
function splitWords(el: HTMLElement) {
  if (el.dataset.split) return;
  const walk = (node: Node) => {
    for (const child of Array.from(node.childNodes)) {
      if (child.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        for (const part of (child.textContent ?? "").split(/(\s+)/)) {
          if (!part) continue;
          if (/^\s+$/.test(part)) { frag.append(part); continue; }
          const w = document.createElement("span"); w.className = "w";
          const wi = document.createElement("span"); wi.className = "wi"; wi.textContent = part;
          w.append(wi); frag.append(w);
        }
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE && (child as Element).tagName !== "BR") walk(child);
    }
  };
  walk(el);
  el.dataset.split = "1";
}

function splitLetters(el: HTMLElement) {
  if (el.dataset.split) return;
  const text = el.textContent ?? "";
  el.textContent = "";
  for (const ch of text) {
    const s = document.createElement("span"); s.className = "ch";
    const i = document.createElement("span"); i.className = "chi"; i.textContent = ch;
    s.append(i); el.append(s);
  }
  el.dataset.split = "1";
}

export function runAnimations(root: HTMLElement): () => void {
  const cleanups: (() => void)[] = [];
  const ctx = gsap.context(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    root.querySelectorAll<HTMLElement>("[data-anim]").forEach((sec) => {
      const anim = sec.dataset.anim;
      const isHero = sec.dataset.section === "hero";
      const enter = (trigger: Element) => (isHero ? {} : { scrollTrigger: { trigger, start: "top 85%" } });

      // A small fade for supporting text in every animated section.
      if (anim !== "none") {
        sec.querySelectorAll<HTMLElement>("[data-fade]").forEach((el) => {
          if (el.closest("[data-hover]") && anim === "hover-preview") return;
          gsap.from(el, { y: 32, opacity: 0, duration: 0.9, ease: "power3.out", delay: isHero ? 0.6 : 0, ...enter(el) });
        });
      }

      switch (anim) {
        case "lines-up":
          sec.querySelectorAll<HTMLElement>("[data-lines]").forEach((el) => {
            splitWords(el);
            gsap.from(el.querySelectorAll(".wi"), { yPercent: 110, duration: 1, ease: "power4.out", stagger: 0.04, ...enter(el) });
          });
          break;

        case "letters-rise":
          sec.querySelectorAll<HTMLElement>("[data-letters]").forEach((el) => {
            splitLetters(el);
            gsap.from(el.querySelectorAll(".chi"), { yPercent: 110, duration: 1.1, ease: "power4.out", stagger: 0.05, ...enter(el) });
          });
          sec.querySelectorAll<HTMLElement>("[data-lines]").forEach((el) => {
            splitWords(el);
            gsap.from(el.querySelectorAll(".wi"), { yPercent: 110, duration: 1, ease: "power4.out", stagger: 0.04, delay: 0.3, ...enter(el) });
          });
          break;

        case "words-scrub":
          sec.querySelectorAll<HTMLElement>("[data-words]").forEach((el) => {
            splitWords(el);
            gsap.fromTo(el.querySelectorAll(".w"), { opacity: 0.15 }, {
              opacity: 1, stagger: 0.1, ease: "none",
              scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true },
            });
          });
          break;

        case "arch-expand": {
          sec.querySelectorAll<HTMLElement>("[data-lines]").forEach((el) => {
            splitWords(el);
            gsap.from(el.querySelectorAll(".wi"), { yPercent: 110, duration: 1, ease: "power4.out", stagger: 0.05 });
          });
          const stage = sec.querySelector<HTMLElement>("[data-arch-stage]");
          const arch = sec.querySelector<HTMLElement>("[data-arch]");
          if (stage && arch) {
            gsap.fromTo(arch,
              { width: "34vw", height: "62vh", borderRadius: "40vw 40vw 0 0" },
              { width: "100vw", height: "100vh", borderRadius: "0vw 0vw 0 0", ease: "none",
                scrollTrigger: { trigger: stage, start: "top top", end: "+=120%", scrub: true, pin: true } });
          }
          break;
        }

        case "parallax":
          sec.querySelectorAll<HTMLElement>("[data-speed]").forEach((el) => {
            const sp = Number(el.dataset.speed) || 1;
            gsap.fromTo(el, { y: (sp - 1) * 160 }, { y: (1 - sp) * 160, ease: "none",
              scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
          });
          sec.querySelectorAll<HTMLElement>("[data-lines]").forEach((el) => {
            if (!isHero) return;
            splitWords(el);
            gsap.from(el.querySelectorAll(".wi"), { yPercent: 110, duration: 1, ease: "power4.out", stagger: 0.05 });
          });
          break;

        case "mask-reveal":
          sec.querySelectorAll<HTMLElement>("[data-mask]").forEach((el) => {
            gsap.fromTo(el, { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 1.2, ease: "power4.inOut",
              scrollTrigger: { trigger: el, start: "top 85%" } });
          });
          break;

        case "horizontal": {
          const pin = sec.querySelector<HTMLElement>("[data-hpin]");
          const track = sec.querySelector<HTMLElement>("[data-htrack]");
          if (pin && track) {
            const dist = () => track.scrollWidth - innerWidth + 32;
            gsap.to(track, { x: () => -dist(), ease: "none",
              scrollTrigger: { trigger: pin, start: "top top", end: () => `+=${dist()}`, scrub: true, pin: true, invalidateOnRefresh: true } });
          }
          break;
        }

        case "stack":
          sec.querySelectorAll<HTMLElement>("[data-stack]").forEach((wrap) => {
            sec.classList.add("is-stack");
            const cards = Array.from(wrap.children) as HTMLElement[];
            cards.forEach((card, i) => {
              const next = cards[i + 1];
              if (!next) return;
              gsap.to(card, { scale: 0.92, opacity: 0.5, ease: "none",
                scrollTrigger: { trigger: next, start: "top bottom", end: "top top+=120", scrub: true } });
            });
          });
          break;

        case "chapters": {
          const chs = Array.from(sec.querySelectorAll<HTMLElement>("[data-ch]"));
          const dots = Array.from(sec.querySelectorAll<HTMLElement>("[data-dot]"));
          const set = (i: number) => {
            chs.forEach((c, j) => c.classList.toggle("is-on", j === i));
            dots.forEach((d, j) => d.classList.toggle("is-on", j <= i));
          };
          chs.forEach((c) => c.classList.remove("is-on"));
          requestAnimationFrame(() => requestAnimationFrame(() => set(0)));
          gsap.fromTo(sec.querySelector(".cin-bg"), { scale: 1.18 }, { scale: 1, ease: "none",
            scrollTrigger: { trigger: sec, start: "top top", end: "bottom bottom", scrub: true } });
          ScrollTrigger.create({ trigger: sec, start: "top top", end: "bottom bottom",
            onUpdate: (st) => set(Math.min(chs.length - 1, Math.floor(st.progress * chs.length * 0.999))) });
          break;
        }

        case "project-swap": {
          const layers = Array.from(sec.querySelectorAll<HTMLElement>(".sc-proj"));
          const titles = Array.from(sec.querySelectorAll<HTMLElement>("[data-sct]"));
          const num = sec.querySelector<HTMLElement>("[data-sc-n]");
          let cur = -1;
          const set = (i: number) => {
            if (i === cur) return; cur = i;
            titles.forEach((t, j) => t.classList.toggle("is-on", j === i));
            if (num) num.textContent = String(i).padStart(2, "0");
          };
          titles.forEach((t) => t.classList.remove("is-on"));
          requestAnimationFrame(() => requestAnimationFrame(() => set(0)));
          const tl = gsap.timeline({ scrollTrigger: { trigger: sec, start: "top top", end: "bottom bottom", scrub: true,
            onUpdate: (st) => set(Math.min(layers.length, Math.round(st.progress * layers.length))) } });
          layers.forEach((l) => {
            tl.fromTo(l, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none" });
          });
          break;
        }

        case "draw-cover": {
          sec.querySelectorAll<SVGGeometryElement>(".dr-art path, .dr-art rect, .dr-art line, .dr-art circle").forEach((el, i) => {
            const len = el.getTotalLength();
            gsap.fromTo(el, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 1.6, ease: "power2.inOut", delay: 0.2 + i * 0.06 });
          });
          sec.querySelectorAll<HTMLElement>("[data-lines]").forEach((el) => {
            splitWords(el);
            gsap.from(el.querySelectorAll(".wi"), { yPercent: 110, duration: 1, ease: "power4.out", stagger: 0.05 });
          });
          gsap.to(sec.querySelector(".dr-top"), { scale: 0.94, opacity: 0.4, ease: "none",
            scrollTrigger: { trigger: sec.querySelector("[data-cover]"), start: "top bottom", end: "top top", scrub: true } });
          break;
        }

        case "split-stream": {
          sec.querySelectorAll<HTMLElement>("[data-lines]").forEach((el) => {
            splitWords(el);
            gsap.from(el.querySelectorAll(".wi"), { yPercent: 110, duration: 1, ease: "power4.out", stagger: 0.05 });
          });
          sec.querySelectorAll<HTMLElement>("[data-sp]").forEach((el) => {
            gsap.fromTo(el.querySelector(".ph"), { scale: 0.86 }, { scale: 1, ease: "none",
              scrollTrigger: { trigger: el, start: "top bottom", end: "center center", scrub: true } });
          });
          break;
        }

        case "pinned":
          sec.classList.add("is-pinned");
          break;

        case "marquee":
          sec.classList.add("is-marquee");
          break;

        case "hover-preview": {
          const list = sec.querySelector<HTMLElement>("[data-hover]");
          const ph = sec.querySelector<HTMLElement>("[data-hover-ph]");
          if (!list || !ph) break;
          const xTo = gsap.quickTo(ph, "x", { duration: 0.5, ease: "power3" });
          const yTo = gsap.quickTo(ph, "y", { duration: 0.5, ease: "power3" });
          const move = (e: MouseEvent) => { const r = sec.getBoundingClientRect(); xTo(e.clientX - r.left); yTo(e.clientY - r.top); };
          const show = () => gsap.to(ph, { autoAlpha: 1, scale: 1, duration: 0.3 });
          const hide = () => gsap.to(ph, { autoAlpha: 0, scale: 0.8, duration: 0.3 });
          gsap.set(ph, { autoAlpha: 0, scale: 0.8 });
          list.addEventListener("mousemove", move);
          list.addEventListener("mouseenter", show);
          list.addEventListener("mouseleave", hide);
          sec.classList.add("is-hover");
          cleanups.push(() => {
            list.removeEventListener("mousemove", move);
            list.removeEventListener("mouseenter", show);
            list.removeEventListener("mouseleave", hide);
          });
          break;
        }
      }
    });
  }, root);

  requestAnimationFrame(() => ScrollTrigger.refresh());

  return () => {
    cleanups.forEach((f) => f());
    ctx.revert();
    root.querySelectorAll(".is-stack,.is-pinned,.is-marquee,.is-hover").forEach((el) =>
      el.classList.remove("is-stack", "is-pinned", "is-marquee", "is-hover"));
  };
}

export { gsap, ScrollTrigger };
