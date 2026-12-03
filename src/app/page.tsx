import { studio, nav, hero, services, work, timeline, faq, closing } from "@/content/site";
import { BrowserFrame, PhoneFrame, MarkFrame } from "@/components/Frames";

const frames = { browser: BrowserFrame, phone: PhoneFrame, mark: MarkFrame };
const pct = (w: number) => `${(w / timeline.weeks) * 100}%`;

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>

      <header className="top wrap">
        <a className="wordmark" href="#">{studio.name}</a>
        <nav aria-label="Main">
          <ul>
            {nav.map((n) => (
              <li key={n.href}><a href={n.href}>{n.label}</a></li>
            ))}
          </ul>
        </nav>
        <a className="btn btn-small" href={studio.bookingUrl}>Book a call</a>
      </header>

      <main id="main">
        <section className="hero wrap" aria-labelledby="hero-title">
          <h1 id="hero-title" className="headline">
            <span className="line drawn">
              <span className="guides" aria-hidden="true">
                
              </span>
              <span className="ink">{hero.drawn}</span>
            </span>
            <span className="line built">{hero.built}</span>
          </h1>
          <div className="hero-foot">
            <p className="lede">{hero.intro}</p>
            <div className="actions">
              <a className="btn" href={studio.bookingUrl}>{hero.primary}</a>
              <a className="link" href="#process">{hero.secondary}</a>
            </div>
          </div>
        </section>

        <section id="services" className="band wrap" aria-labelledby="services-title">
          <div className="head">
            <h2 id="services-title">What we do</h2>
            <p>Take one piece or all four. Each one has a fixed scope and a clear handover.</p>
          </div>
          <div className="spec" role="table" aria-label="Services">
            <div className="spec-row spec-headrow" role="row">
              <span role="columnheader">Service</span>
              <span role="columnheader">What it covers</span>
              <span role="columnheader">Typical length</span>
              <span role="columnheader">You leave with</span>
            </div>
            {services.map((s) => (
              <div className="spec-row" role="row" key={s.name}>
                <span role="cell" className="spec-name">{s.name}</span>
                <span role="cell" data-l="Covers">{s.what}</span>
                <span role="cell" data-l="Length" className="nowrap">{s.length}</span>
                <span role="cell" data-l="You leave with">{s.leave}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="work" className="band wrap" aria-labelledby="work-title">
          <div className="head">
            <h2 id="work-title">Selected work</h2>
            <p>Case studies are on the way. Until then, these drawings show the kind of work we take on.</p>
          </div>
          <div className="work">
            {work.map((w, i) => {
              const Frame = frames[w.kind];
              return (
                <figure key={w.title} className={i === 0 ? "piece piece-lead" : "piece"}>
                  <div className="canvas"><Frame /></div>
                  <figcaption>
                    <strong>{w.title}</strong>
                    <span>{w.scope}. Sample project.</span>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </section>

        <section id="process" className="band process" aria-labelledby="process-title">
          <div className="wrap">
            <div className="head">
              <h2 id="process-title">How a project runs</h2>
              <p>A typical twelve-week product build. Design and engineering overlap because one team holds both, which is where most of the time is saved.</p>
            </div>
            <div className="chart" aria-hidden="true">
              <div className="scale">
                {Array.from({ length: timeline.weeks + 1 }, (_, w) => (
                  <span key={w} style={{ left: pct(w) }}>{w % 2 === 0 ? `Week ${w}` : ""}</span>
                ))}
              </div>
              {timeline.steps.map((s) => (
                <div className="track" key={s.name}>
                  <div className={`bar ${s.end - s.start >= 3 ? "" : s.end >= timeline.weeks ? "out-left" : "out-right"}`} style={{ left: pct(s.start), width: pct(s.end - s.start) }}>
                    <span>{s.name}</span>
                  </div>
                </div>
              ))}
            </div>
            <ol className="steps">
              {timeline.steps.map((s) => (
                <li key={s.name}>
                  <h3>{s.name}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="faq" className="band wrap" aria-labelledby="faq-title">
          <div className="head">
            <h2 id="faq-title">Questions from teams abroad</h2>
            <p>If yours isn&apos;t here, ask it on the call.</p>
          </div>
          <div className="faq">
            {faq.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="contact" className="closing" aria-labelledby="closing-title">
          <div className="wrap">
            <h2 id="closing-title">{closing.title}</h2>
            <p>{closing.text}</p>
            <div className="actions">
              <a className="btn btn-invert" href={studio.bookingUrl}>{hero.primary}</a>
              <a className="link link-invert" href={`mailto:${studio.email}`}>{studio.email}</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="foot wrap">
        <span className="wordmark">{studio.name}</span>
        <ul>
          {nav.map((n) => (
            <li key={n.href}><a href={n.href}>{n.label}</a></li>
          ))}
        </ul>
        <small>Draft site. Studio name, projects and contact details are placeholders.</small>
      </footer>
    </>
  );
}
