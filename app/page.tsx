const kernels = [
  {
    number: "01",
    name: "Zygos",
    domain: "Value",
    greek: "ζυγός",
    description:
      "The double-entry core. Balanced postings, exact quantities, reversals, and bitemporal books derived from one append-only log.",
    signal: "Books balance. History remains.",
  },
  {
    number: "02",
    name: "Taxis",
    domain: "Labor",
    greek: "τάξις",
    description:
      "The workforce-time ledger. It records commitments and observations, then evaluates effective-dated rules into violation sets.",
    signal: "Time is evidence, not payroll.",
  },
  {
    number: "03",
    name: "Chreos",
    domain: "Commitment",
    greek: "χρέος",
    description:
      "The obligations ledger. Agreements, purchase orders, leases, and terms stay effective-dated, inspectable, and citable downstream.",
    signal: "What is owed has standing.",
  },
  {
    number: "04",
    name: "Misthos",
    domain: "Payroll",
    greek: "μισθός",
    description:
      "The gross-to-net kernel. Sealed inputs, exact rational arithmetic, superseding runs, and deterministic result hashes.",
    signal: "It computes pay. It never moves it.",
  },
  {
    number: "05",
    name: "Obolos",
    domain: "Movement",
    greek: "ὀβολός",
    description:
      "The money-movement ledger. Instructions, rail evidence, returns, repair lineage, and finality are recorded without touching a rail.",
    signal: "Sent is not settled.",
  },
  {
    number: "06",
    name: "Apotheke",
    domain: "Goods",
    greek: "ἀποθήκη",
    description:
      "The inventory ledger. Lots, holds, reservations, genealogy, expiry, physical truth, and cost evidence stay distinct from money.",
    signal: "Matter does not become accounting.",
  },
];

const principles = [
  {
    title: "One narrow write path",
    text: "After an organization is created, change arrives as an atomic append. No side doors, hidden mutations, or ambient authority.",
  },
  {
    title: "Facts remain facts",
    text: "Events are immutable. Corrections, erasure acts, reversals, and supersessions become explicit new evidence.",
  },
  {
    title: "Dry-run before commit",
    text: "Proposals cross the same validation, fold, assertion, and rule path as a commit—without persisting anything.",
  },
  {
    title: "No autonomous egress",
    text: "Kernels hold no vendor credentials, run no model, and originate no external action. Governed boundaries do that work.",
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Krepis home">
          <span className="wordmark-mark" aria-hidden="true">
            K
          </span>
          <span>KREPIS</span>
        </a>
        <nav className="site-nav" aria-label="Primary navigation">
          <a href="#kernels">Kernels</a>
          <a href="#morphe">Morphe</a>
          <a href="#open-source">Open source</a>
        </nav>
        <a
          className="header-link"
          href="https://github.com/RationallyPrime"
          target="_blank"
          rel="noreferrer"
        >
          GitHub <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="hero" id="top">
        <div className="hero-status">
          <span className="status-dot" aria-hidden="true" />
          Private preview · public release in preparation
        </div>
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">An operational kernel family</p>
            <h1>
              Six ledgers.
              <br />
              <em>One honest</em>
              <br />
              back office.
            </h1>
            <p className="hero-deck">
              Krepis splits operational truth into small, event-sourced kernels.
              Each one owns a narrow class of fact. Together, they give agents a
              safe substrate to work with—and people a record they can question.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#kernels">
                Explore the family
                <span aria-hidden="true">↓</span>
              </a>
              <a className="text-link" href="#architecture">
                See how it fits together <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          <div className="hero-ledger" aria-label="The six Krepis domains">
            <div className="ledger-heading">
              <span>THE FAMILY</span>
              <span>06 / 06</span>
            </div>
            {kernels.map((kernel) => (
              <a
                className="ledger-row"
                href={`#${kernel.name.toLowerCase()}`}
                key={kernel.name}
              >
                <span className="ledger-number">{kernel.number}</span>
                <span className="ledger-name">{kernel.name}</span>
                <span className="ledger-domain">{kernel.domain}</span>
                <span className="ledger-arrow" aria-hidden="true">
                  ↘
                </span>
              </a>
            ))}
            <div className="ledger-note">
              <span className="seal" aria-hidden="true">
                RP
              </span>
              <p>
                Built as independent proofs.
                <br />
                Unified by contract.
              </p>
            </div>
          </div>
        </div>
        <div className="hero-foot">
          <span>Agent-first</span>
          <span>Append-only</span>
          <span>Effective-dated</span>
          <span>Evidence-led</span>
        </div>
      </section>

      <section className="manifesto section-shell" id="architecture">
        <p className="section-index">00 / PREMISE</p>
        <div className="manifesto-content">
          <h2>
            The back office is not one system. It is a set of claims that must
            remain <em>independently true.</em>
          </h2>
          <div className="manifesto-aside">
            <p>
              Money does not prove goods arrived. A submitted payment is not a
              settled payment. Hours recorded are not wages computed. Krepis
              keeps those boundaries explicit.
            </p>
            <p>
              Agents can propose and record. Humans retain authority. Every
              decision leaves a line of evidence.
            </p>
          </div>
        </div>
      </section>

      <section className="kernel-section" id="kernels">
        <div className="section-heading section-shell">
          <p className="section-index">01 / THE KERNELS</p>
          <div>
            <h2>Boundaries with names.</h2>
            <p>
              Each kernel has one job, one aggregate boundary, and no excuse to
              quietly become the others.
            </p>
          </div>
        </div>
        <div className="kernel-grid section-shell">
          {kernels.map((kernel) => (
            <article
              className="kernel-card"
              id={kernel.name.toLowerCase()}
              key={kernel.name}
            >
              <div className="kernel-card-top">
                <span className="kernel-number">{kernel.number}</span>
                <span className="kernel-greek">{kernel.greek}</span>
              </div>
              <p className="kernel-domain">{kernel.domain} kernel</p>
              <h3>{kernel.name}</h3>
              <p className="kernel-description">{kernel.description}</p>
              <p className="kernel-signal">{kernel.signal}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="contract-section">
        <div className="section-heading section-shell">
          <p className="section-index">02 / THE CONTRACT</p>
          <div>
            <h2>Different truths. Same discipline.</h2>
            <p>
              The domain changes. The operating posture does not.
            </p>
          </div>
        </div>
        <div className="principles section-shell">
          {principles.map((principle, index) => (
            <article className="principle" key={principle.title}>
              <span>0{index + 1}</span>
              <h3>{principle.title}</h3>
              <p>{principle.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="flow-section section-shell" aria-label="System flow">
        <p className="section-index">03 / THE SYSTEM</p>
        <div className="flow">
          <div className="flow-node flow-kernels">
            <span className="flow-label">RECORD</span>
            <strong>Krepis</strong>
            <p>Six bounded sources of operational truth</p>
            <div className="flow-mini-grid" aria-hidden="true">
              {kernels.map((kernel) => (
                <span key={kernel.name}>{kernel.name.slice(0, 2)}</span>
              ))}
            </div>
          </div>
          <div className="flow-connector" aria-hidden="true">
            <span>typed evidence</span>
            <b>→</b>
          </div>
          <div className="flow-node flow-morphe">
            <span className="flow-label">RENDER</span>
            <strong>Morphe</strong>
            <p>One grammar for readable, trustworthy surfaces</p>
            <div className="morphe-glyph" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
            </div>
          </div>
          <div className="flow-connector" aria-hidden="true">
            <span>operational meaning</span>
            <b>→</b>
          </div>
          <div className="flow-node flow-people">
            <span className="flow-label">DECIDE</span>
            <strong>People</strong>
            <p>See state, consequence, lineage, and next action</p>
            <div className="decision-lines" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
          </div>
        </div>
      </section>

      <section className="morphe-section" id="morphe">
        <div className="morphe-inner section-shell">
          <div className="morphe-copy">
            <p className="section-index">04 / MORPHE</p>
            <p className="eyebrow">Meaning, rendered</p>
            <h2>
              Operational truth
              <br />
              should <em>look like truth.</em>
            </h2>
            <p className="morphe-deck">
              Morphe is a typed adaptive-UI substrate. Kernels describe role,
              priority, intent, and links—not pixels. A fixed grammar turns that
              meaning into interfaces that stay legible across hosts, density,
              and visual dialect.
            </p>
            <a
              className="button button-light"
              href="https://github.com/RationallyPrime/morphe"
              target="_blank"
              rel="noreferrer"
            >
              Explore Morphe <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="surface-demo" aria-label="Abstract Morphe surface">
            <div className="surface-toolbar">
              <span>BUSINESS / TODAY</span>
              <span>AS OF 25 JUL 2026</span>
            </div>
            <div className="surface-title">
              <div>
                <span>OPERATING POSITION</span>
                <strong>Needs attention</strong>
              </div>
              <span className="surface-status">3 open loops</span>
            </div>
            <div className="surface-stats">
              <div>
                <span>AVAILABLE</span>
                <strong>14.2m</strong>
                <small>ISK · Zygos</small>
              </div>
              <div>
                <span>DUE THIS WEEK</span>
                <strong>4</strong>
                <small>Commitments · Chreos</small>
              </div>
              <div>
                <span>AT RISK</span>
                <strong>2</strong>
                <small>Reservations · Apotheke</small>
              </div>
            </div>
            <div className="surface-table">
              <div className="surface-row surface-row-head">
                <span>OPEN LOOP</span>
                <span>SOURCE</span>
                <span>STATE</span>
              </div>
              <div className="surface-row">
                <span>Payroll run 07/26</span>
                <span>Misthos</span>
                <span className="row-state warning">Seal incomplete</span>
              </div>
              <div className="surface-row">
                <span>Supplier instruction</span>
                <span>Obolos</span>
                <span className="row-state">Awaiting settlement</span>
              </div>
              <div className="surface-row">
                <span>Shift evidence</span>
                <span>Taxis</span>
                <span className="row-state warning">1 violation</span>
              </div>
            </div>
            <p className="surface-receipt">
              COMPOSED FROM 6 SIGNED SOURCE TESTIMONIES
            </p>
          </div>
        </div>
      </section>

      <section className="oss-section section-shell" id="open-source">
        <p className="section-index">05 / OPEN SOURCE</p>
        <div className="oss-grid">
          <div className="oss-copy">
            <h2>
              Public when the
              <br />
              <em>proof is public.</em>
            </h2>
            <p>
              The Krepis kernels are being prepared for an Apache 2.0 release.
              Publication stays gated on the work that makes “open” meaningful:
              adversarial review, privacy boundaries, reproducible packages,
              clean history, governance, and family-wide conformance.
            </p>
          </div>
          <div className="release-card">
            <div className="release-card-head">
              <span>RELEASE POSTURE</span>
              <span>PREPARING</span>
            </div>
            <div className="release-row">
              <span>Krepis kernel family</span>
              <strong>Apache 2.0 planned</strong>
            </div>
            <div className="release-row">
              <span>Morphe packages</span>
              <strong>MIT licensed</strong>
            </div>
            <div className="release-row">
              <span>Current website access</span>
              <strong>Private preview</strong>
            </div>
            <p>
              No kernel source is presented here as licensed before its
              repository carries the license.
            </p>
          </div>
        </div>
        <div className="readiness-line">
          <span>REVIEWED</span>
          <span>REPRODUCIBLE</span>
          <span>DOCUMENTED</span>
          <span>CONFORMANCE-GATED</span>
          <span>THEN PUBLIC</span>
        </div>
      </section>

      <section className="closing">
        <div className="closing-inner section-shell">
          <p className="eyebrow">Rationally Prime</p>
          <h2>
            Build agents on records
            <br />
            worth <em>believing.</em>
          </h2>
          <p>
            Krepis and Morphe are in active development. The public repositories
            will open when the release gates are complete.
          </p>
          <a
            className="button button-primary"
            href="https://github.com/RationallyPrime"
            target="_blank"
            rel="noreferrer"
          >
            Follow on GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <footer className="site-footer">
        <a className="wordmark footer-wordmark" href="#top">
          <span className="wordmark-mark" aria-hidden="true">
            K
          </span>
          <span>KREPIS</span>
        </a>
        <p>Operational kernels for governed agents.</p>
        <p>© 2026 Rationally Prime</p>
      </footer>
    </main>
  );
}
