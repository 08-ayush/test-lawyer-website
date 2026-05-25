import { CalendarDays, Scale, ShieldCheck } from "lucide-react";

import { Component as CalendarDemo } from "@/components/ui/demo";

const practiceAreas = [
  {
    title: "Corporate Counsel",
    description:
      "Strategic structuring, governance, transactions, and outside general counsel support for ambitious businesses.",
  },
  {
    title: "Real Estate",
    description:
      "High-value acquisitions, leasing, development, financing, and negotiations across New York's most complex assets.",
  },
  {
    title: "Commercial Litigation",
    description:
      "Measured courtroom advocacy and dispute strategy for institutions, founders, and private clients.",
  },
];

const partners = [
  {
    name: "Julian Vanguard",
    role: "Managing Partner",
    focus: "Cross-border transactions, private capital, and board-level advisory.",
  },
  {
    name: "Eleanor Sterling",
    role: "Senior Partner",
    focus: "Commercial disputes, real estate conflicts, and negotiated resolution.",
  },
];

const results = [
  { value: "25+", label: "Years advising Manhattan clients" },
  { value: "$4.2B", label: "Aggregate transaction value supported" },
  { value: "98%", label: "Referral-driven client relationships" },
];

const insights = [
  "Board governance in periods of accelerated growth",
  "Commercial leasing strategy across Midtown and Downtown",
  "Reducing litigation exposure before conflict reaches court",
];

const consultationSteps = [
  {
    icon: ShieldCheck,
    title: "Private intake",
    description:
      "Share your matter confidentially and receive direct follow-up from our office.",
  },
  {
    icon: Scale,
    title: "Matter assessment",
    description:
      "We define legal exposure, business urgency, and the most efficient path forward.",
  },
  {
    icon: CalendarDays,
    title: "Reserved meeting",
    description:
      "Select a preferred time window for a focused consultation with the right attorney.",
  },
];

export default function Home() {
  return (
    <main className="page-shell">
      <section className="hero-shell">
        <div className="hero-grid" />
        <header className="topbar">
          <div className="brand-block">
            <span className="brand-mark">V</span>
            <div>
              <p className="brand-name">Vanguard Legal NYC</p>
              <p className="eyebrow">Counsel for enduring institutions</p>
            </div>
          </div>
          <nav className="nav-links" aria-label="Primary">
            <a href="#practice">Practice Areas</a>
            <a href="#partners">Attorneys</a>
            <a href="#insights">Insights</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="button button-primary" href="#contact">
            Request Consultation
          </a>
        </header>

        <div className="hero-content">
          <div className="hero-copy">
            <p className="eyebrow eyebrow-accent">Established in New York City</p>
            <h1>Precision, integrity, and decisive legal counsel.</h1>
            <p className="hero-body">
              A boutique legal practice designed for founders, boards, family
              offices, and real estate principals who expect discretion,
              strategic clarity, and exacting execution.
            </p>
            <div className="hero-actions">
              <a className="button button-accent" href="#contact">
                Start a Confidential Review
              </a>
              <a className="button button-ghost" href="#practice">
                Explore Services
              </a>
            </div>
          </div>

          <div className="hero-panel">
            <div className="hero-panel-frame">
              <p className="eyebrow">New York / Advisory Snapshot</p>
              <div className="skyline-card">
                <div className="skyline-bars" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
                <p>
                  Counsel shaped by the discipline of classic New York:
                  editorial restraint, institutional confidence, and a strict
                  architectural grid.
                </p>
              </div>
              <div className="metric-stack">
                {results.map((result) => (
                  <div key={result.label} className="metric-card">
                    <strong>{result.value}</strong>
                    <span>{result.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="trust-bar">
        <p className="eyebrow">Trusted by leadership teams and private clients</p>
        <div className="trust-items" aria-label="Representative client categories">
          <span>METROCORP</span>
          <span>HUDSON CAPITAL</span>
          <span>LIBERTY HOLDINGS</span>
          <span>SKYLINE VENTURES</span>
        </div>
      </section>

      <section className="section" id="practice">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Practice Areas</p>
            <h2>Legal expertise built for consequential decisions.</h2>
          </div>
          <p className="section-copy">
            We structure engagements around business priorities, legal risk, and
            the pace at which your organization needs to move.
          </p>
        </div>

        <div className="practice-grid">
          {practiceAreas.map((area, index) => (
            <article key={area.title} className={`practice-card tone-${index + 1}`}>
              <div className="card-index">0{index + 1}</div>
              <h3>{area.title}</h3>
              <p>{area.description}</p>
              <a href="#contact">Discuss this matter</a>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-alt" id="partners">
        <div className="editorial-layout">
          <div className="editorial-copy">
            <p className="eyebrow">Senior Team</p>
            <h2>Experienced counsel with a boardroom temperament.</h2>
            <p>
              Our partners bring a calm, analytical posture to sensitive legal
              matters. Every engagement is led with discretion, written
              precision, and direct access to senior attorneys.
            </p>
            <blockquote>
              “In a city defined by velocity, our role is to give clients the
              structure to move with confidence.”
            </blockquote>
          </div>

          <div className="partner-grid">
            {partners.map((partner, index) => (
              <article key={partner.name} className={`partner-card offset-${index + 1}`}>
                <div className="portrait-surface">
                  <div className="portrait-lines" aria-hidden="true" />
                  <div className="portrait-plaque">
                    <span className="eyebrow">Partner Profile</span>
                    <h3>{partner.name}</h3>
                    <p className="partner-role">{partner.role}</p>
                    <p>{partner.focus}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-columns" id="insights">
        <div className="columns-copy">
          <p className="eyebrow">Client Approach</p>
          <h2>Structured advice, delivered without noise.</h2>
          <p>
            We combine legal craftsmanship with crisp communication so clients
            can act decisively. Matters are staffed leanly, escalated quickly,
            and documented with exacting clarity.
          </p>
        </div>
        <div className="columns-list">
          <div className="insight-card">
            <p className="eyebrow">Current Focus</p>
            <ul>
              {insights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="contact-card" id="contact">
            <p className="eyebrow">Manhattan Office</p>
            <h3>Begin with a confidential consultation.</h3>
            <p>
              Share your matter and we will coordinate a prompt review with the
              right attorney.
            </p>
            <div className="contact-lines">
              <span>contact@vanguardlegalnyc.com</span>
              <span>(212) 555-0188</span>
              <span>Midtown Manhattan, New York</span>
            </div>
            <a className="button button-primary" href="mailto:contact@vanguardlegalnyc.com">
              Contact the Firm
            </a>
          </div>
        </div>
      </section>

      <section className="section section-alt calendar-panel" id="consultation-calendar">
        <div className="calendar-shell">
          <div className="calendar-copy">
            <p className="eyebrow">Schedule with the firm</p>
            <h2>Reserve a confidential consultation window.</h2>
            <p className="calendar-lead">
              Select a preferred review window and share your availability with
              our Manhattan office. The experience is designed to feel direct,
              discreet, and structured from the first interaction.
            </p>
            <div className="consultation-steps">
              {consultationSteps.map((step) => {
                const Icon = step.icon;

                return (
                  <article key={step.title} className="consultation-step-card">
                    <div className="consultation-step-icon">
                      <Icon size={18} />
                    </div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="calendar-frame">
            <CalendarDemo />
          </div>
        </div>
      </section>

      <footer className="footer">
        <div>
          <p className="brand-name">Vanguard Legal NYC</p>
          <p className="footer-copy">
            Professional legal counsel presented through a classic New York
            editorial lens.
          </p>
        </div>
        <div className="footer-links">
          <a href="#practice">Practice Areas</a>
          <a href="#partners">Attorneys</a>
          <a href="#contact">Consultation</a>
        </div>
      </footer>
    </main>
  );
}