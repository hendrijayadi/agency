// Wireframe sections. Grey boxes stand in for images; text is placeholder copy.
// Animations are applied by lib/animate.ts using the data-* hooks below.

import type { SectionState } from "@/lib/config";

function Ph({ label, className = "", speed }: { label: string; className?: string; speed?: number }) {
  return (
    <div className={`ph ${className}`} data-speed={speed} data-mask>
      <span>{label}</span>
    </div>
  );
}

const projects = [
  { name: "Project one", tag: "Brand identity, website", year: "2026" },
  { name: "Project two", tag: "Product design, mobile app", year: "2026" },
  { name: "Project three", tag: "Web app, engineering", year: "2025" },
  { name: "Project four", tag: "Website, motion", year: "2025" },
];

const services = [
  { name: "Brand identity", items: ["Strategy and naming", "Logo and visual system", "Guidelines and templates"] },
  { name: "Product design", items: ["Research and flows", "Interface design", "Prototypes and design systems"] },
  { name: "Web and app development", items: ["Marketing websites", "Web apps", "Mobile apps"] },
  { name: "Ongoing support", items: ["Monthly design and dev time", "Experiments and new features", "Maintenance"] },
];

const steps = [
  { name: "Discover", text: "A call, a look at what exists, and a fixed scope with a price." },
  { name: "Design", text: "Weekly reviews on real screens. No big reveal at the end." },
  { name: "Build", text: "The same team writes the code, so nothing gets lost in handover." },
  { name: "Launch", text: "We ship, watch the first weeks closely, and hand everything over." },
];

export function Section({ s }: { s: SectionState }) {
  const common = { "data-anim": s.anim, "data-section": s.id, id: s.id } as const;

  switch (`${s.id}:${s.variant}`) {
    case "hero:arch":
      return (
        <section {...common} className="sec hero hero-arch">
          <div className="wrap">
            <h1 className="display" data-lines>Design and code<br />for products that matter</h1>
            <p className="sub" data-fade>Studio name. Brand, product design and development for teams worldwide.</p>
          </div>
          <div className="arch-stage" data-arch-stage>
            <div className="arch" data-arch><span>Showreel / video hero</span></div>
          </div>
        </section>
      );
    case "hero:float":
      return (
        <section {...common} className="sec hero hero-float">
          <Ph label="Foto 1" className="float f1" speed={1.6} />
          <Ph label="Foto 2" className="float f2" speed={0.6} />
          <Ph label="Foto 3" className="float f3" speed={1.3} />
          <div className="wrap center">
            <h1 className="display xl" data-lines>We design and<br />build products</h1>
            <p className="sub" data-fade>Studio name, a design and development studio.</p>
          </div>
        </section>
      );
    case "hero:wordmark":
      return (
        <section {...common} className="sec hero hero-wordmark">
          <div className="wrap">
            <div className="giant" data-letters aria-label="Studio">Studio</div>
            <div className="hero-row">
              <h1 className="display md" data-lines>Design and engineering<br />in one practice.</h1>
              <span className="hint" data-fade>Scroll</span>
            </div>
          </div>
        </section>
      );

    case "intro:statement":
      return (
        <section {...common} className="sec intro">
          <div className="wrap">
            <p className="statement" data-words data-lines>
              We are a small studio that designs brands and digital products, then builds them. One team from the first sketch to the last line of code, working with founders across time zones.
            </p>
          </div>
        </section>
      );
    case "intro:collage":
      return (
        <section {...common} className="sec intro intro-collage">
          <div className="wrap grid-2">
            <div data-fade>
              <p className="label-s">Studio</p>
              <p className="statement sm">One team from the first sketch to the last line of code.</p>
              <p className="body">Short paragraph about how the studio works, who it works with and why that matters to the client.</p>
            </div>
            <div className="collage">
              <Ph label="Foto tim" className="c1" speed={0.7} />
              <Ph label="Detail kerja" className="c2" speed={1.4} />
              <Ph label="Studio" className="c3" speed={1.1} />
            </div>
          </div>
        </section>
      );

    case "work:spread":
      return (
        <section {...common} className="sec work">
          <div className="wrap">
            <Head title="Selected work" link="All projects" />
            <div className="spread">
              {projects.map((p, i) => (
                <article key={p.name} className={`spread-item s${i}`} data-fade>
                  <Ph label={`Gambar ${p.name}`} speed={i % 2 ? 1.25 : 0.85} />
                  <Meta p={p} />
                </article>
              ))}
            </div>
          </div>
        </section>
      );
    case "work:horizontal":
      return (
        <section {...common} className="sec work work-h">
          <div className="h-pin" data-hpin>
            <div className="wrap"><Head title="Selected work" link="All projects" /></div>
            <div className="h-track" data-htrack>
              {projects.map((p) => (
                <article key={p.name} className="h-card">
                  <Ph label={`Gambar ${p.name}`} />
                  <Meta p={p} />
                </article>
              ))}
            </div>
          </div>
        </section>
      );
    case "work:stack":
      return (
        <section {...common} className="sec work">
          <div className="wrap">
            <Head title="Selected work" link="All projects" />
            <div className="stack" data-stack>
              {projects.map((p, i) => (
                <article key={p.name} className="stack-card" style={{ top: `${88 + i * 16}px` }}>
                  <div className="stack-meta"><Meta p={p} /></div>
                  <Ph label={`Gambar ${p.name}`} />
                </article>
              ))}
            </div>
          </div>
        </section>
      );
    case "work:list":
      return (
        <section {...common} className="sec work">
          <div className="wrap">
            <Head title="Selected work" link="All projects" />
            <ul className="wlist" data-hover data-fade>
              {projects.map((p) => (
                <li key={p.name}>
                  <span className="wl-name">{p.name}</span>
                  <span className="wl-tag">{p.tag}</span>
                  <span className="wl-year">{p.year}</span>
                </li>
              ))}
            </ul>
            <div className="hover-ph" data-hover-ph><span>Preview proyek</span></div>
          </div>
        </section>
      );

    case "services:accordion":
      return (
        <section {...common} className="sec services">
          <div className="wrap">
            <Head title="What we do" />
            <div className="acc" data-fade>
              {services.map((sv, i) => (
                <details key={sv.name} open={i === 0}>
                  <summary><span className="acc-n">{sv.name}</span></summary>
                  <div className="acc-body">
                    <ul>{sv.items.map((it) => <li key={it}>{it}</li>)}</ul>
                    <Ph label="Contoh visual" />
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
      );
    case "services:sticky":
      return (
        <section {...common} className="sec services">
          <div className="wrap grid-2 sticky-grid">
            <div className="sticky-col" data-pin>
              <h2 className="h2">What we do</h2>
              <p className="body">Take one service or all of them. Each has a fixed scope and a clear handover.</p>
            </div>
            <div className="svc-cards" data-fade>
              {services.map((sv) => (
                <article key={sv.name} className="svc-card">
                  <h3>{sv.name}</h3>
                  <ul>{sv.items.map((it) => <li key={it}>{it}</li>)}</ul>
                  <Ph label="Ilustrasi" />
                </article>
              ))}
            </div>
          </div>
        </section>
      );

    case "process:panels":
      return (
        <section {...common} className="sec process">
          <div className="wrap"><Head title="How we work" /></div>
          <div className="panels" data-stack>
            {steps.map((st, i) => (
              <article key={st.name} className={`panel p${i}`}>
                <div className="wrap panel-in">
                  <span className="step-n">Step {i + 1} of {steps.length}</span>
                  <h3 className="h2">{st.name}</h3>
                  <p className="body">{st.text}</p>
                  <Ph label={`Visual ${st.name}`} />
                </div>
              </article>
            ))}
          </div>
        </section>
      );
    case "process:chapters":
      return (
        <section {...common} className="sec process chapters">
          <div className="ch-media" data-pin><Ph label="Gambar besar (diam)" /></div>
          <div className="ch-text">
            {steps.map((st, i) => (
              <div key={st.name} className="chapter">
                <span className="step-n">Step {i + 1}</span>
                <h3 className="h2">{st.name}</h3>
                <p className="body">{st.text}</p>
              </div>
            ))}
          </div>
        </section>
      );
    case "process:grid":
      return (
        <section {...common} className="sec process">
          <div className="wrap">
            <Head title="How we work" />
            <ol className="pgrid" data-fade>
              {steps.map((st, i) => (
                <li key={st.name}>
                  <span className="step-n">Step {i + 1}</span>
                  <h3>{st.name}</h3>
                  <p className="body">{st.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      );

    case "proof:quote":
      return (
        <section {...common} className="sec proof">
          <div className="wrap">
            <blockquote className="quote" data-lines data-words>
              Real client quote goes here. One or two sentences about what changed for them after working with the studio.
            </blockquote>
            <p className="cite" data-fade>Name, role, company</p>
          </div>
        </section>
      );
    case "proof:marquee":
      return (
        <section {...common} className="sec proof">
          <div className="wrap"><Head title="Clients say" /></div>
          <div className="marquee" data-marquee>
            <div className="mq-track">
              {[0, 1].map((k) => (
                <div className="mq-set" key={k} aria-hidden={k === 1}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <figure key={n} className="mq-card">
                      <p>Short client quote number {n}. One sentence.</p>
                      <figcaption>Name, company</figcaption>
                    </figure>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>
      );

    case "footer:giant":
      return (
        <footer {...common} className="sec foot-giant">
          <div className="wrap">
            <div className="cta-row">
              <h2 className="h2">Have a project in mind?</h2>
              <a className="btn" href="#">Book an intro call</a>
            </div>
            <div className="foot-links">
              <span>hello@studio.com</span><span>Instagram</span><span>LinkedIn</span><span>Dribbble</span>
            </div>
            <div className="giant foot-word" data-letters>Studio</div>
          </div>
        </footer>
      );
    case "footer:band":
      return (
        <footer {...common} className="sec foot-band">
          <div className="band-cta" data-fade>
            <div className="wrap">
              <h2 className="display">Tell us what you&apos;re building.</h2>
              <a className="btn btn-light" href="#">Book an intro call</a>
            </div>
          </div>
          <div className="wrap foot-cols">
            <span className="logo">Studio</span>
            <span>Work<br />Services<br />Process</span>
            <span>Instagram<br />LinkedIn<br />Dribbble</span>
            <span>hello@studio.com</span>
          </div>
        </footer>
      );
  }
  return null;
}

function Head({ title, link }: { title: string; link?: string }) {
  return (
    <div className="head">
      <h2 className="h2" data-lines>{title}</h2>
      {link && <a className="more" href="#">{link}</a>}
    </div>
  );
}

function Meta({ p }: { p: (typeof projects)[number] }) {
  return (
    <div className="meta">
      <strong>{p.name}</strong>
      <span>{p.tag}</span>
    </div>
  );
}
