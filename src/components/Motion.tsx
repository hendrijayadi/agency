"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Semua animasi scroll di satu tempat. Komponen ini tidak merender apa pun;
 * ia membaca atribut data-* di halaman:
 *
 *  data-hero / data-arch  hero dipin, jendela lengkung membesar jadi layar penuh
 *  data-speed="1.2"       parallax: < 1 lebih lambat, > 1 lebih cepat dari scroll
 *  data-reveal            baris teks naik dari bawah saat masuk layar
 *  data-stack             panel yang ditumpuk panel berikutnya (mengecil sedikit)
 */
export function Motion() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({ lerp: 0.1 });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      // 1. Hero: jendela lengkung membesar (referensi: ERA Residence)
      const hero = document.querySelector<HTMLElement>("[data-hero]");
      const arch = document.querySelector<HTMLElement>("[data-arch]");
      if (hero && arch) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "+=120%",
            scrub: true,
            pin: true,
            invalidateOnRefresh: true,
          },
        });
        const r0 = arch.offsetWidth / 2;
        gsap.set(arch, { borderTopLeftRadius: r0, borderTopRightRadius: r0 });
        tl.to(arch, {
          width: () => window.innerWidth,
          height: () => window.innerHeight,
          borderTopLeftRadius: 0,
          borderTopRightRadius: 0,
          ease: "none",
        })
          .to("[data-hero-fade]", { opacity: 0, y: -40, ease: "none" }, 0)
          .from("[data-arch-caption]", { opacity: 0, y: 20 }, 0.6);
      }

      // 2. Parallax per elemen (referensi: Spyker, Casa Mami)
      gsap.utils.toArray<HTMLElement>("[data-speed]").forEach((el) => {
        const speed = parseFloat(el.dataset.speed || "1");
        gsap.fromTo(
          el,
          { y: () => (1 - speed) * -200 },
          {
            y: () => (1 - speed) * 200,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        );
      });

      // 3. Teks naik baris demi baris
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el.children, {
          yPercent: 110,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: { trigger: el, start: "top 85%" },
        });
      });

      // 4. Panel bertumpuk (referensi: Cyclemon). Posisi sticky diatur CSS,
      //    di sini panel yang tertutup hanya dikecilkan sedikit.
      const panels = gsap.utils.toArray<HTMLElement>("[data-stack]");
      panels.forEach((panel, i) => {
        const next = panels[i + 1];
        if (!next) return;
        gsap.to(panel.firstElementChild, {
          scale: 0.94,
          ease: "none",
          scrollTrigger: {
            trigger: next,
            start: "top bottom",
            end: "top top",
            scrub: true,
          },
        });
      });
    });

    return () => {
      ctx.revert();
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  return null;
}
