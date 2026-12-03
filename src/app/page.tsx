import { Motion } from "@/components/Motion";
import { Plate } from "@/components/Plate";
import {
  about,
  hero,
  process,
  projects,
  services,
  studio,
  testimonial,
} from "@/content/site";

const mailto = `mailto:${studio.email}?subject=${encodeURIComponent("Proyek baru")}`;

export default function Home() {
  return (
    <>
      <Motion />
      <Nav />
      <main>
        <Hero />
        <Foreword />
        <Contents />
        <Marquee />
        <Work />
        <About />
        <Process />
        <Quote />
        <Contact />
      </main>
      <Colophon />
    </>
  );
}

/* ------------------------------------------------------------------ */

function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 text-[#f4f1ea] mix-blend-difference">
      <nav className="flex items-center justify-between px-5 py-4 md:px-8">
        <a href="#top" className="font-serif text-2xl leading-none">
          {studio.name}
          <sup className="eyebrow ml-1 align-top text-[0.6rem]">®</sup>
        </a>
        <ul className="eyebrow hidden gap-8 md:flex">
          <li><a href="#isi" className="hover:underline">Layanan</a></li>
          <li><a href="#karya" className="hover:underline">Karya</a></li>
          <li><a href="#studio" className="hover:underline">Studio</a></li>
          <li><a href="#proses" className="hover:underline">Proses</a></li>
        </ul>
        <a href="#kontak" className="eyebrow border-b border-current pb-0.5">
          Mulai proyek →
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section
      id="top"
      data-hero
      className="relative h-svh overflow-hidden px-5 pt-24 md:px-8 md:pt-28"
    >
      <div data-hero-fade className="relative z-20">
        <div className="eyebrow flex justify-between border-b border-rule pb-3 text-ink-soft">
          <span>{hero.lead}</span>
          <span>{studio.issue}</span>
        </div>
        <h1 className="mt-6 font-serif text-[13vw] leading-[0.9] tracking-[-0.02em] md:text-[7.6vw]">
          <span className="block">{hero.title[0]}</span>
          <span className="block pl-[8vw] italic md:pl-[22vw]">{hero.title[1]}</span>
          <span className="block">{hero.title[2]}</span>
          <span className="block text-right italic text-accent">{hero.title[3]}</span>
        </h1>
        <p className="mt-6 max-w-xs text-sm leading-relaxed text-ink-soft md:absolute md:bottom-[-28svh] md:mt-0">
          {hero.note}
        </p>
      </div>

      {/* Jendela lengkung: membesar jadi layar penuh saat di-scroll */}
      <div
        data-arch
        className="arch plate absolute bottom-0 left-1/2 z-10 h-[38svh] w-[64vw] -translate-x-1/2 md:h-[50svh] md:w-[28vw]"
        style={{ ["--tone" as string]: "#2c2a27" }}
      >
        <div className="absolute inset-0 grid place-items-center">
          <span className="font-serif text-[18vw] italic leading-none text-paper/15 md:text-[10vw]">
            Reel
          </span>
        </div>
        <p
          data-arch-caption
          className="eyebrow absolute bottom-5 left-1/2 w-max -translate-x-1/2 text-paper/80"
        >
          {hero.figure}
        </p>
      </div>
    </section>
  );
}

function Foreword() {
  return (
    <section className="grid gap-8 px-5 py-28 md:grid-cols-12 md:px-8 md:py-40">
      <p className="eyebrow text-ink-soft md:col-span-3">Kata pengantar</p>
      <div className="md:col-span-8">
        <p className="font-serif text-3xl leading-[1.15] md:text-5xl">
          <span className="float-left mr-3 mt-1 font-serif text-[5.5rem] leading-[0.75] text-accent md:text-[8rem]">
            B
          </span>
          anyak website terlihat bagus di hari peluncuran lalu dilupakan. Kami
          membuat yang sebaliknya: produk digital yang jelas, cepat, dan tetap
          berguna setelah bertahun-tahun, karena desain dan kodenya dikerjakan
          oleh tim yang sama.
        </p>
      </div>
    </section>
  );
}

function Contents() {
  return (
    <section id="isi" className="px-5 pb-24 md:px-8 md:pb-40">
      <div className="flex items-end justify-between border-b border-ink pb-4">
        <h2 className="font-serif text-5xl md:text-8xl">Daftar isi</h2>
        <span className="eyebrow text-ink-soft">Layanan kami</span>
      </div>
      <ol>
        {services.map((s) => (
          <li key={s.no} className="group border-b border-rule">
            <div className="grid grid-cols-[3rem_1fr_auto] items-baseline gap-4 py-6 transition-colors duration-300 group-hover:bg-ink group-hover:text-paper md:grid-cols-[6rem_1fr_1fr_6rem] md:px-4 md:py-8">
              <span className="eyebrow">{s.no}</span>
              <span className="font-serif text-3xl md:text-5xl">{s.title}</span>
              <span className="col-span-3 col-start-2 text-sm leading-relaxed text-ink-soft group-hover:text-paper/70 md:col-span-1 md:col-start-auto md:max-w-sm">
                {s.desc}
              </span>
              <span className="eyebrow row-start-1 col-start-3 text-right md:col-start-auto md:row-start-auto">
                hal. {s.page}
              </span>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Marquee() {
  const words = services.map((s) => s.title);
  const row = [...words, ...words];
  return (
    <div className="overflow-hidden border-y border-ink py-5" aria-hidden>
      <div className="marquee flex w-max gap-10 whitespace-nowrap font-serif text-4xl italic md:text-6xl">
        {[...row, ...row].map((w, i) => (
          <span key={i} className="flex items-center gap-10">
            {w}
            <span className="text-accent not-italic">✳</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function Work() {
  return (
    <section id="karya" className="px-5 py-28 md:px-8 md:py-40">
      <div className="mb-20 grid gap-6 md:grid-cols-12">
        <h2 className="font-serif text-5xl leading-none md:col-span-7 md:text-8xl">
          Karya <em className="text-accent">pilihan</em>
        </h2>
        <p className="text-sm leading-relaxed text-ink-soft md:col-span-4 md:col-start-9 md:self-end">
          Setiap proyek dibaca seperti satu artikel: masalahnya apa, apa yang
          kami putuskan, dan apa hasilnya.
        </p>
      </div>

      <div className="flex flex-col gap-32 md:gap-48">
        {projects.map((p, i) => {
          const flip = i % 2 === 1;
          return (
            <article key={p.no} className="grid gap-6 md:grid-cols-12 md:gap-8">
              <Plate
                tone={p.tones[0]}
                fig={`FIG. ${String(i * 2 + 2).padStart(2, "0")}`}
                label="Ganti dengan gambar utama proyek"
                speed={0.9}
                className={`aspect-[5/4] md:col-span-7 ${flip ? "md:col-start-6 md:row-start-1" : ""}`}
              />
              <div
                className={`flex flex-col gap-6 md:col-span-4 md:row-start-1 ${flip ? "md:col-start-1" : "md:col-start-9"} md:pt-32`}
              >
                <Plate
                  tone={p.tones[1]}
                  fig={`FIG. ${String(i * 2 + 3).padStart(2, "0")}`}
                  label="Detail / mockup"
                  speed={1.2}
                  className="aspect-[3/4] w-3/4 md:w-full"
                />
                <div>
                  <p className="eyebrow flex justify-between border-b border-rule pb-2 text-ink-soft">
                    <span>No. {p.no}</span>
                    <span>{p.year}</span>
                  </p>
                  <h3 className="mt-4 font-serif text-4xl leading-none md:text-5xl">
                    {p.name}
                  </h3>
                  <p className="mt-1 font-serif text-xl italic text-ink-soft">{p.client}</p>
                  <p className="mt-4 text-sm leading-relaxed">{p.summary}</p>
                  <ul className="eyebrow mt-4 flex flex-wrap gap-2">
                    {p.role.map((r) => (
                      <li key={r} className="rounded-full border border-ink px-3 py-1">
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="studio" className="bg-paper-2 px-5 py-28 md:px-8 md:py-40">
      <div className="grid gap-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="eyebrow text-ink-soft">Tentang studio</p>
          <h2 className="mt-6 font-serif text-5xl leading-[0.95] md:text-7xl" data-reveal>
            <span className="block">{about.title}</span>
          </h2>
          <div className="mt-8 space-y-4 text-base leading-relaxed text-ink-soft">
            {about.body.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
          <dl className="mt-10 grid grid-cols-2 border-t border-ink">
            {about.facts.map((f) => (
              <div key={f.k} className="border-b border-rule py-4 pr-4">
                <dt className="eyebrow text-ink-soft">{f.k}</dt>
                <dd className="mt-1 font-serif text-2xl">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Kolase (referensi: Casa Mami, Elles Bailey) */}
        <div className="relative h-[110svh] md:col-span-6 md:col-start-7">
          <Plate tone="#a8977c" fig="FIG. 08" label="Foto tim" speed={0.85}
            className="absolute left-0 top-0 aspect-[4/5] w-[62%] -rotate-2" />
          <Plate tone="#6f7465" fig="FIG. 09" label="Ruang kerja" speed={1.25}
            className="absolute right-0 top-[22%] aspect-square w-[46%] rotate-3" />
          <Plate tone="#c4b59b" fig="FIG. 10" label="Sketsa / proses" speed={1.05}
            className="absolute bottom-[12%] left-[8%] aspect-[3/2] w-[52%] rotate-1" />
          <div
            data-speed="1.4"
            className="absolute bottom-[4%] right-[4%] w-[44%] rotate-[-4deg] bg-paper p-5 shadow-[0_20px_40px_-20px_rgb(0_0_0/0.35)]"
          >
            <p className="font-serif text-2xl italic leading-tight">
              “Satu tim, dari sketsa pertama sampai rilis.”
            </p>
            <p className="eyebrow mt-3 text-ink-soft">Catatan studio</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="proses" aria-label="Proses kerja">
      {process.map((step, i) => (
        <div key={step.no} data-stack className="sticky top-0 h-svh">
          <div
            className="flex h-full flex-col justify-between border-t border-ink px-5 py-10 md:px-8 md:py-14"
            style={{ background: step.tone }}
          >
            <div className="eyebrow flex justify-between text-ink-soft">
              <span>Proses kerja</span>
              <span>Bab {step.no} dari {process[process.length - 1].no}</span>
            </div>
            <div className="grid items-end gap-8 md:grid-cols-12">
              <span className="font-serif text-[38vw] leading-[0.75] md:col-span-6 md:text-[24vw]">
                {step.no}
              </span>
              <div className="md:col-span-5 md:col-start-8">
                <h3 className="font-serif text-6xl italic md:text-8xl">{step.title}</h3>
                <p className="mt-6 max-w-md text-base leading-relaxed text-ink-soft md:text-lg">
                  {step.body}
                </p>
              </div>
            </div>
            <div className="h-1 bg-rule">
              <div className="h-full bg-accent" style={{ width: `${((i + 1) / process.length) * 100}%` }} />
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}

function Quote() {
  return (
    <section className="relative z-10 bg-paper px-5 py-32 md:px-8 md:py-48">
      <figure className="mx-auto max-w-5xl text-center">
        <span className="font-serif text-8xl leading-none text-accent">“</span>
        <blockquote className="font-serif text-3xl leading-[1.2] md:text-6xl">
          {testimonial.quote}
        </blockquote>
        <figcaption className="eyebrow mt-10 text-ink-soft">
          {testimonial.name} — {testimonial.role}
        </figcaption>
      </figure>
    </section>
  );
}

function Contact() {
  return (
    <section id="kontak" className="relative z-10 bg-ink px-5 pb-20 pt-28 text-paper md:px-8 md:pt-40">
      <p className="eyebrow text-paper/60">Halaman terakhir</p>
      <h2 className="mt-6 font-serif text-[14vw] leading-[0.85] md:text-[9vw]">
        Punya proyek?
        <br />
        <em className="text-accent">Ceritakan.</em>
      </h2>
      <div className="mt-14 grid gap-10 md:grid-cols-12">
        <a
          href={mailto}
          className="font-serif text-3xl underline decoration-1 underline-offset-8 hover:text-accent md:col-span-7 md:text-5xl"
        >
          {studio.email}
        </a>
        <div className="space-y-6 text-sm leading-relaxed text-paper/70 md:col-span-4 md:col-start-9">
          <p>
            Ceritakan sedikit tentang bisnismu, apa yang ingin dibuat, dan
            kapan targetnya. Kami membalas dalam satu hari kerja.
          </p>
          <a
            href={mailto}
            className="eyebrow inline-block rounded-full bg-paper px-6 py-4 text-ink transition-colors hover:bg-accent hover:text-paper"
          >
            Mulai proyek →
          </a>
        </div>
      </div>
    </section>
  );
}

function Colophon() {
  return (
    <footer className="relative z-10 overflow-hidden bg-ink px-5 pb-6 text-paper md:px-8">
      <div className="grid gap-8 border-t border-paper/20 pt-10 text-sm text-paper/70 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="eyebrow text-paper">Kolofon</p>
          <p className="mt-3 max-w-sm leading-relaxed">
            Diset dengan Instrument Serif dan Geist. Dirancang dan dibangun
            sendiri dengan Next.js di {studio.city}.
          </p>
        </div>
        <ul className="space-y-2 md:col-span-3 md:col-start-7">
          <li className="eyebrow text-paper">Ikuti</li>
          {studio.socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} className="hover:text-accent">{s.label}</a>
            </li>
          ))}
        </ul>
        <ul className="space-y-2 md:col-span-3 md:col-start-10">
          <li className="eyebrow text-paper">Halaman</li>
          <li><a href="#isi" className="hover:text-accent">Layanan</a></li>
          <li><a href="#karya" className="hover:text-accent">Karya</a></li>
          <li><a href="#studio" className="hover:text-accent">Studio</a></li>
          <li><a href="#kontak" className="hover:text-accent">Kontak</a></li>
        </ul>
      </div>
      <p className="mt-16 select-none font-serif text-[27vw] leading-[0.75] tracking-[-0.03em]" aria-hidden>
        {studio.name}
      </p>
      <p className="eyebrow mt-6 flex justify-between text-paper/50">
        <span>© 2026 {studio.name}</span>
        <span>{studio.issue}</span>
      </p>
    </footer>
  );
}
