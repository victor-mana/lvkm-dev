import { sheets } from "./data/sheets";
import { SpecSheet } from "./components/SpecSheet";
import { IntakeForm } from "./components/IntakeForm";

const steps = [
  { title: "Send one process", text: "A sample email thread, sheet or form, with the private parts blanked out. One process, not ten." },
  { title: "Get a straight answer", text: "I tell you if it fits a quick build, needs a pilot, or is better done without AI. Some jobs just need a better spreadsheet." },
  { title: "Pilot on real cases", text: "We agree how to judge it first: time saved, and how often staff fix the output. A paid pilot that turns into a full build is credited toward it." },
  { title: "Ship it, keep it running", text: "Rollout, access rules and handover notes. If you want, I stay on to keep it working and improve one thing at a time." },
];

const titleBlock = [
  { label: "Built by", value: "Victor Manalang" },
  { label: "Day job", value: "Runs a packaging supply business" },
  { label: "Builds for", value: "Founders and small ops teams" },
  { label: "House rule", value: "No send without a human" },
];

function HeroMachine() {
  return (
    <div className="machine" role="group" aria-label="Example: a quote request email becomes a structured record and waits for approval">
      <div className="card">
        <div className="mail-meta">
          <span>From: buyer@example.com</span>
          <span>09:12</span>
        </div>
        <div className="strong">Quote request</div>
        <p className="mail-body">
          Hi, can you quote <span className="hl d1">5,000 pcs</span> of <span className="hl d2">330 ml amber glass bottles</span>, crown
          finish? We need them by <span className="hl d3">15 January</span>, delivered to <span className="hl d4">our Laguna plant</span>.
        </p>
      </div>
      <div className="pipe">
        <svg width="40" height="34" viewBox="0 0 40 34" aria-hidden="true">
          <path className="flow" d="M8 0 V18 Q8 30 20 30 H40" />
        </svg>
        <span>Fields pulled into the order sheet</span>
      </div>
      <div className="card">
        <div className="label">New quote · draft</div>
        <div className="rec">
          <div className="field d1"><span className="label xs">Quantity</span><span className="v num">5,000 pcs</span></div>
          <div className="field d2"><span className="label xs">Item</span><span className="v">Amber glass, 330 ml</span></div>
          <div className="field d3"><span className="label xs">Needed by</span><span className="v num">15 Jan</span></div>
          <div className="field d4"><span className="label xs">Deliver to</span><span className="v">Laguna plant</span></div>
        </div>
        <div className="approve-row">
          <span className="small muted">Reply drafted. Prices need a person.</span>
          <span className="approve-wrap">
            <span className="stamp">Approved</span>
            <span className="approve">Approve and send</span>
          </span>
        </div>
      </div>
      <p className="example">Example data. Nothing here is a real customer.</p>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <header className="site-header">
        <div className="wrap header-row">
          <a href="#top" className="display wordmark">
            lvkm<span className="accent">.</span>dev
          </a>
          <nav aria-label="Main" className="nav">
            <a href="#how">How it works</a>
            <a href="#work">Work</a>
            <a href="#contact">Contact</a>
            <a href="https://github.com/victor-mana">GitHub</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="wrap">
            <div className="hero-grid">
              <div className="hero-copy">
                <p className="label">Victor Manalang · AI workflows and internal tools</p>
                <h1 className="display h1">Automate the copy-paste. Keep the sign-off.</h1>
                <p className="lede">
                  I turn one repetitive email or spreadsheet process into a working AI prototype your team can try on its own cases. The
                  machine does the copying. A person still presses Send.
                </p>
                <div className="cta-row">
                  <a className="btn primary" href="#contact">
                    Send me a workflow <span className="arr" aria-hidden="true">→</span>
                  </a>
                  <a className="btn" href="#work">
                    See the spec sheets
                  </a>
                </div>
              </div>
              <HeroMachine />
            </div>
            <dl className="titleblock">
              {titleBlock.map((t) => (
                <div key={t.label}>
                  <dt className="label">{t.label}</dt>
                  <dd>{t.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="how" className="section">
          <div className="wrap">
            <div className="section-head reveal">
              <h2 className="display h2">How a job runs</h2>
              <p className="muted">
                Most teams do not need an AI strategy. They need the Tuesday spreadsheet to stop eating Tuesday. So we start small, with one
                process and your real cases.
              </p>
            </div>
            <ol className="steps">
              {steps.map((s, i) => (
                <li className="step reveal" key={s.title}>
                  <div className="n num" aria-hidden="true">{i + 1}</div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="work" className="section">
          <div className="wrap">
            <div className="section-head reveal">
              <h2 className="display h2">Spec sheets</h2>
              <p className="muted">
                Systems I built and use. The numbered parts point at the screens. Where a screen holds company data, you get a labelled
                schematic until the cleaned-up demo is public.
              </p>
            </div>
            <div className="sheets">
              {sheets.map((s) => (
                <SpecSheet key={s.id} sheet={s} />
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="wrap more">
            <figure className="reveal shot">
              <div className="thumb">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/screens/manbrella-packaging-home.webp"
                  alt="Manbrella Packaging homepage: glass bottles behind a headline about sustainable packaging"
                  width={1600}
                  height={1000}
                  loading="lazy"
                />
              </div>
              <figcaption className="example">manbrellapackaging.com, captured from the public site.</figcaption>
            </figure>
            <div className="rows reveal">
              <article>
                <span className="chip">Public website</span>
                <h3>Manbrella Packaging</h3>
                <p>The company site. Product lines and a straight path for B2B buyers to ask for a quote.</p>
                <a className="strong" href="https://manbrellapackaging.com">Visit manbrellapackaging.com</a>
              </article>
              <article>
                <span className="chip">Planned</span>
                <h3>BetterManda.org</h3>
                <p>A plain-language guide to Mandaluyong city services: what to bring, where to go, what it costs. Inspired by BetterGov.ph.</p>
                <a className="strong" href="https://github.com/bettergovph/bettergov">See the inspiration</a>
              </article>
              <article>
                <span className="chip">In progress</span>
                <h3>Public code</h3>
                <p>Cleaned-up versions of these systems, with made-up data, are being prepared. Each repo goes public after a leak check.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="wrap about reveal">
            <h2 className="display h2 about-title">I build for a business I work in every day.</h2>
            <div className="about-copy muted">
              <p>
                I run a packaging supply business in the Philippines, and I built the systems it runs on: orders, approvals, an assistant for
                email and chat, and the pipeline that builds and checks all of it.
              </p>
              <p>
                So my tools get tested by people with a truck to load, not a demo to watch. I am one person. I build carefully, I keep a human
                on every send, and I tell you when I do not know something.
              </p>
            </div>
          </div>
        </section>

        <section id="contact" className="contact-band">
          <div className="wrap contact">
            <div className="contact-copy">
              <h2 className="display h2">Start with one workflow.</h2>
              <p className="muted">Tell me what your team copies, checks or chases every week. Send a sample with the private parts removed.</p>
              <p className="muted">I will reply with what I would build, what it would not do, and whether it is worth doing at all.</p>
            </div>
            <IntakeForm />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-row">
          <span>lvkm.dev · Victor Manalang</span>
          <span>
            Built with Next.js, hosted on Vercel. <a href="https://github.com/victor-mana/lvkm-dev">Source</a>
          </span>
        </div>
      </footer>
    </>
  );
}
