import { IntakeForm } from "./components/IntakeForm";
import { PreviewClicker } from "./components/PreviewClicker";

const osFacts = [
  { title: "It tells each person the next step", text: "Every order shows the one thing that has to happen next, and whose job it is." },
  { title: "Roles see only their rows", text: "Access is enforced in the database. The warehouse never sees prices or payment details." },
  { title: "Safe to tap twice", text: "Every write carries a retry key, so a double tap does not make a double order." },
  { title: "History cannot be edited", text: "Stock and money records are append-only. A fix is a new line, not a rewrite." },
];

const assistantFacts = [
  { title: "Two front doors", text: "Telegram and Gmail. Only people on the guest list get an answer." },
  { title: "Drafts and proposals only", text: "It writes replies, looks things up and makes documents. Sending and approving are buttons a person presses." },
  { title: "Need-to-know by role", text: "The warehouse role never sees prices, amounts or terms, in chat as in the app." },
];

const steps = [
  { title: "Send one process", text: "A sample email thread, sheet or form, with the private parts blanked out. One process, not ten." },
  { title: "Get a straight answer", text: "I tell you if it fits a quick build, needs a trial first, or is better done without AI. Some jobs only need a better spreadsheet." },
  { title: "Try it on real cases", text: "We agree first how to judge it: time saved, and how often staff have to fix the output." },
  { title: "Roll out and hand over", text: "Access rules, a short guide for staff, and notes clear enough for someone else to maintain it." },
];

function Shot({ src, alt, w, h, eager }: { src: string; alt: string; w: number; h: number; eager?: boolean }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} width={w} height={h} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} decoding="async" />;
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
            <a href="#work">Work</a>
            <a href="#process">Process</a>
            <a href="#contact" className="nav-cta">
              Send a process
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* 1. Hero: one claim, then the real product. */}
        <section className="hero">
          <div className="wrap">
            <p className="label">Victor Manalang · internal tools and AI workflows</p>
            <h1 className="display h1">One repetitive process, turned into software your team will use.</h1>
            <div className="hero-foot">
              <p className="lede">
                I build small operations systems: orders, approvals, stock, and assistants that draft but never send. The screens below
                are from the one my own company runs on.
              </p>
              <div className="cta-row">
                <a className="btn primary" href="#contact">
                  Send me a process <span className="arr" aria-hidden="true">→</span>
                </a>
                <a className="btn" href="#work">
                  Step through the work
                </a>
              </div>
            </div>
          </div>
          <div className="wrap">
            <figure className="hero-stage">
              <div className="frame browser hero-browser">
                <div className="frame-bar" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <span>Manbrella OS</span>
                </div>
                <Shot
                  src="/screens/os-today.webp"
                  alt="Manbrella OS Today page: an order desk user's six next steps, each tied to an order and a due time"
                  w={1600}
                  h={1000}
                  eager
                />
              </div>
              <div className="frame phone hero-phone">
                <Shot
                  src="/screens/os-warehouse.webp"
                  alt="The warehouse view of the same system on a phone: one release of 100 boxes to load"
                  w={780}
                  h={1480}
                  eager
                />
              </div>
              <figcaption className="fine">Manbrella OS, office and warehouse views. Captured from a local run with made-up data.</figcaption>
            </figure>
          </div>
        </section>

        {/* 2. The click-through: the one interactive moment on the page. */}
        <section id="work" className="band">
          <div className="wrap">
            <div className="section-head">
              <h2 className="display h2">Step through the work</h2>
              <p className="muted">
                Real screens from five systems, running on made-up data. Click the marked spot or use the arrow keys. On a phone, swipe.
              </p>
            </div>
            <PreviewClicker />
          </div>
        </section>

        {/* 3. What is behind the screens. Each project gets a different shape. */}
        <section className="section">
          <div className="wrap os-notes reveal">
            <div className="os-head">
              <p className="label">Internal platform · packaging distribution</p>
              <h2 className="display h2">Manbrella OS</h2>
              <p className="muted">
                The operating system for a packaging business: inquiries, quotes, stock, approvals, releases. Staff sign in; there is no
                public demo.
              </p>
              <p className="stack">Next.js · TypeScript · Supabase · Vercel</p>
            </div>
            <dl className="facts">
              {osFacts.map((f) => (
                <div key={f.title}>
                  <dt>{f.title}</dt>
                  <dd>{f.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="section tight">
          <div className="wrap quote-block reveal">
            <p className="label">Manbrella Assistant · internal project</p>
            <div className="quote-top">
              <p className="display pull">The model has no send button. A person does.</p>
              <figure className="frame browser crop">
                <Shot
                  src="/screens/assistant-proposals.webp"
                  alt="A Manbrella Assistant proposal waiting in the approvals list: an expense a staff member asked for on Telegram"
                  w={1600}
                  h={1044}
                />
              </figure>
            </div>
            <div className="quote-grid">
              <p className="muted quote-lede">
                Staff ask it for drafts, lookups and documents on Telegram and Gmail. It does the legwork inside a locked-down container.
                A separate gateway with no AI in it owns every channel, every button and every send.
              </p>
              <dl className="facts three">
                {assistantFacts.map((f) => (
                  <div key={f.title}>
                    <dt>{f.title}</dt>
                    <dd>{f.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <p className="stack">Bun · TypeScript · Python · Docker · Claude Code</p>
          </div>
        </section>

        <section className="night">
          <div className="wrap night-grid">
            <div className="night-copy reveal">
              <p className="label">Software delivery pipeline · in daily use</p>
              <h2 className="display h2">Sentinel</h2>
              <p>
                The factory that builds and checks everything on this page. Every job takes the same road, and every gate answers in one
                word or says why not.
              </p>
              <ol className="gates" aria-label="The four stages">
                <li>Intake</li>
                <li>Spec</li>
                <li>Build</li>
                <li>Ship</li>
              </ol>
              <p className="stack">Python · Git worktrees · Claude Code, Codex, Antigravity</p>
            </div>
            <figure className="night-shot reveal">
              <Shot src="/screens/sentinel-board.webp" alt="The Sentinel board: job cards in Spec, Build, Ship and Needs you columns, with review verdicts on each card" w={1600} h={1000} />
              <figcaption className="fine">The real board page, shown with made-up jobs.</figcaption>
            </figure>
          </div>
        </section>

        <section className="section">
          <div className="wrap pair">
            <article className="pair-wide reveal">
              <div className="frame browser">
                <div className="frame-bar" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <span>Comparator PDF</span>
                </div>
                <Shot
                  src="/screens/comparator-evidence.webp"
                  alt="Comparator PDF: a suggested form value beside the line in the source document it was taken from"
                  w={1600}
                  h={1000}
                />
              </div>
              <p className="label">Local tool for paperwork · working prototype</p>
              <h3 className="display h3">Comparator PDF</h3>
              <p className="muted">
                Fills PDF forms from your own files and shows where every answer came from. Supplier questionnaires, spec declarations,
                account-opening forms. It runs on your own computer, and only short snippets go to the model.
              </p>
              <p className="stack">Python · Next.js · SQLite</p>
            </article>
            <article className="pair-narrow reveal">
              <div className="phones">
                <div className="frame phone">
                  <Shot src="/screens/scratchpad-interview.webp" alt="ScratchPad interviewing the user about a note, with the note so far above the questions" w={720} h={1600} />
                </div>
                <div className="frame phone">
                  <Shot src="/screens/scratchpad-today.webp" alt="ScratchPad's Today list holding the saved note" w={720} h={1600} />
                </div>
              </div>
              <p className="label">Android app · in development</p>
              <h3 className="display h3">ScratchPad</h3>
              <p className="muted">
                Voice scratch paper for ideas that show up while you drive. It keeps your exact words, then a model running on the phone
                asks the follow-up questions.
              </p>
              <p className="stack">Kotlin · Jetpack Compose · LiteRT-LM</p>
            </article>
          </div>

          <div className="wrap also reveal">
            <article className="with-thumb">
              <div className="frame browser thumb">
                <Shot src="/screens/manbrella-packaging-home.webp" alt="Manbrella Packaging homepage: glass bottles behind a headline about sustainable packaging" w={1600} h={1000} />
              </div>
              <div>
                <span className="chip">Public website</span>
                <h3>Manbrella Packaging</h3>
                <p>The company site: product lines and a straight path for business buyers to ask for a quote.</p>
                <a href="https://manbrellapackaging.com">manbrellapackaging.com</a>
              </div>
            </article>
            <article>
              <span className="chip">Planned</span>
              <h3>BetterManda.org</h3>
              <p>A plain-language guide to Mandaluyong city services: what to bring and where to go. Not built yet.</p>
            </article>
          </div>
        </section>

        {/* 4. Process: a short list, not four equal cards. */}
        <section id="process" className="section">
          <div className="wrap process">
            <div className="process-head reveal">
              <h2 className="display h2">How a job runs</h2>
              <p className="muted">We start with one process and your real cases. If it does not need AI, I will say so.</p>
            </div>
            <ol className="steps">
              {steps.map((s, i) => (
                <li className="step reveal" key={s.title}>
                  <span className="n num" aria-hidden="true">
                    {i + 1}
                  </span>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 5. About: one statement at full size. */}
        <section className="section about">
          <div className="wrap">
            <p className="display statement reveal">I run a packaging supply business in the Philippines, and I built the systems it runs on.</p>
            <div className="about-copy muted reveal">
              <p>Orders, approvals, an assistant for email and chat, and the pipeline that builds and checks all of it.</p>
              <p>
                My tools are used by people who have a truck to load, and they tell me quickly when something is wrong. I am one person. I
                build carefully, I keep a person on every send, and I say so when I do not know something.
              </p>
            </div>
          </div>
        </section>

        <section id="contact" className="contact-band">
          <div className="wrap contact">
            <div className="contact-copy">
              <h2 className="display h2">Start with one process.</h2>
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
          <span>Every screen on this page shows made-up demo data.</span>
        </div>
      </footer>
    </>
  );
}
