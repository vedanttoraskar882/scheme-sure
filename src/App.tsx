import { useEffect, useRef, useState } from 'react';
import { PilotDialog } from './components/PilotDialog';
import { useReveal } from './hooks/useReveal';

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#platform', label: 'Platform' },
  { href: '#how-it-works', label: 'How It Works' },
  { href: '#market-pricing', label: 'Market & Pricing' },
  { href: '#faq', label: 'FAQ' },
] as const;

export function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [pilotDialogOpen, setPilotDialogOpen] = useState(false);
  const [dialogTrigger, setDialogTrigger] = useState<HTMLElement | null>(null);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);

  const aboutReveal = useReveal<HTMLDivElement>();
  const platformReveal = useReveal<HTMLDivElement>();
  const howReveal = useReveal<HTMLDivElement>();
  const marketReveal = useReveal<HTMLDivElement>();
  const faqReveal = useReveal<HTMLDivElement>();

  const currentYear = new Date().getFullYear();

  const openPilotDialog = (trigger: HTMLElement) => {
    setMobileMenuOpen(false);
    setDialogTrigger(trigger);
    setPilotDialogOpen(true);
  };

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        mobileToggleRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [mobileMenuOpen]);

  return (
    <>
      <a href="#home" className="skip-link">
        Skip to content
      </a>

      <header className={`site-header${scrolled ? ' site-header--scrolled' : ''}`}>
        <div className="container header-inner">
          <a href="#home" className="wordmark">
            SchemeSure
          </a>

          <nav className="desktop-nav" aria-label="Primary">
            {NAV_LINKS.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="btn btn-primary btn-sm header-cta-desktop"
              onClick={(e) => openPilotDialog(e.currentTarget)}
            >
              Request a Pilot
            </button>

            <button
              ref={mobileToggleRef}
              type="button"
              className="mobile-menu-toggle"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMobileMenuOpen((open) => !open)}
            >
              {mobileMenuOpen ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>

        <div className={`mobile-nav-wrapper${mobileMenuOpen ? ' is-open' : ''}`}>
          <div className="mobile-nav-inner">
            <nav
              id="mobile-navigation"
              className="mobile-nav-panel"
              aria-label="Mobile navigation"
              aria-hidden={!mobileMenuOpen}
            >
              <ul className="mobile-nav-list">
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="mobile-nav-link"
                      tabIndex={mobileMenuOpen ? 0 : -1}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className="btn btn-primary mobile-nav-cta"
                tabIndex={mobileMenuOpen ? 0 : -1}
                onClick={(e) => openPilotDialog(e.currentTarget)}
              >
                Request a Pilot
              </button>
            </nav>
          </div>
        </div>
      </header>

      <main>
        {/* 1. HOME */}
        <section id="home" className="hero-section" aria-labelledby="home-heading">
          <div className="container hero-grid">
            <div>
              <p className="section-kicker hero-stagger-1">
                Pressure System Examination Records
              </p>
              <h1 id="home-heading" className="hero-headline hero-stagger-1">
                Can you show whether a pressure system was lawful to operate on a given date?
              </h1>
              <p className="hero-copy hero-stagger-2">
                SchemeSure is being developed for teams managing pressure systems under Great
                Britain&rsquo;s Pressure Systems Safety Regulations 2000 (PSSR). It brings the
                written scheme of examination, examiner&rsquo;s findings and site repair evidence
                into one record, so teams can trace each recorded operating state back to the
                evidence and the person who confirmed it.
              </p>
              <div className="hero-actions hero-stagger-3">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={(e) => openPilotDialog(e.currentTarget)}
                >
                  Request a Pilot
                </button>
                <a href="#how-it-works" className="btn btn-secondary">
                  See How It Works
                </a>
              </div>
            </div>

            <div className="record-stage hero-stagger-4">
              <div className="record-backdrop-layer" aria-hidden="true" />
              <aside
                className="record-card"
                aria-label="Illustrative air-receiver examination record"
              >
                <div className="record-top-bar">
                  <span className="record-badge-illustrative">Illustrative record</span>
                  <span className="record-id">Example ID: SYS-AR-04</span>
                </div>

                <div className="record-header-row">
                  <h2 className="record-system-title">Main Workshop Air Receiver (AR-04)</h2>
                  <span className="state-pill state-lawful">Lawful to operate</span>
                </div>

                <div className="record-meta-grid">
                  <div>
                    <span className="record-meta-label">Written scheme version</span>
                    <span className="record-meta-value">WSE-2024-v2.1</span>
                  </div>
                  <div>
                    <span className="record-meta-label">Next examination due</span>
                    <span className="record-meta-value">14 Aug 2026</span>
                  </div>
                </div>

                <div className="reminder-banner" role="note">
                  <span>Examination reminder: 30-day window</span>
                  <span>Due 14 Aug 2026</span>
                </div>

                <p className="event-history-heading">
                  Event sequence: Report received &rarr; Findings confirmed &rarr; Record updated
                </p>
                <ol className="event-sequence">
                  <li className="event-step">
                    <div className="event-step-top">
                      <span className="event-step-title">1. Report received</span>
                      <span className="event-step-date">12 Aug 2025</span>
                    </div>
                    <span className="event-step-detail">
                      Thorough examination report uploaded (ref. EX-2025-118).
                    </span>
                  </li>
                  <li className="event-step">
                    <div className="event-step-top">
                      <span className="event-step-title">2. Findings confirmed</span>
                      <span className="event-step-date">13 Aug 2025</span>
                    </div>
                    <span className="event-step-detail">
                      Extracted dates and zero defects verified against source PDF by Maintenance
                      Planner.
                    </span>
                  </li>
                  <li className="event-step">
                    <div className="event-step-top">
                      <span className="event-step-title">3. Record updated</span>
                      <span className="event-step-date">13 Aug 2025</span>
                    </div>
                    <span className="event-step-detail">
                      State recalculated as Lawful to operate under WSE-2024-v2.1.
                    </span>
                  </li>
                </ol>

                <p className="record-footnote">
                  Static illustrative example only. This example does not read plant data or
                  assess a live pressure system.
                </p>
              </aside>
            </div>
          </div>
        </section>

        {/* 2. ABOUT */}
        <section id="about" className="section" aria-labelledby="about-heading">
          <div
            ref={aboutReveal.ref}
            className={`container reveal-block${aboutReveal.visible ? ' is-visible' : ''}`}
          >
            <div className="section-header">
              <p className="section-kicker">About</p>
              <h2 id="about-heading" className="section-title">
                Keeping scheme, examination and repair evidence together
              </h2>
            </div>

            <div className="about-layout">
              <div className="about-prose">
                <h3>The practical problem</h3>
                <p>
                  In many industrial plants, pressure-system records are split across separate
                  files and organisations. An examiner may hold the examination report, a
                  maintenance planner may hold the repair work order, and the site may track the
                  next due date in a spreadsheet.
                </p>
                <p>
                  When examination providers change or an auditor asks about a past date, the
                  engineering team must reconstruct which written scheme, report and repair
                  evidence applied at the time.
                </p>

                <h3>SchemeSure&rsquo;s approach</h3>
                <p>
                  SchemeSure organises evidence around the pressure system, preserves the exact
                  version of the written scheme of examination in force, and records confirmed
                  changes with their reasons and timestamps.
                </p>

                <div className="governance-note">
                  <strong>Clear responsibility:</strong> The duty-holder and competent person
                  retain their respective responsibilities under PSSR. Software status is a record
                  of confirmed evidence and must never be treated as legal certification,
                  permission to run equipment, or a substitute for competent-person judgement.
                </div>
              </div>

              <aside className="founder-panel" aria-labelledby="founder-heading">
                <div className="founder-header">
                  <p className="founder-role">Founder &amp; Chief Executive Officer</p>
                  <h3 id="founder-heading" className="founder-name">
                    Deva Nagappan
                  </h3>
                </div>

                <p className="founder-bio">
                  Deva worked in quality control in India, helping certify piping and boiler
                  systems for a nuclear power project, reviewing inspection and test plans and
                  investigating non-conformances. In the UK, his QA/QC work at Shotton Mill through
                  Anel Engineering has included supporting compressor and mechanical-system
                  inspection and maintenance, preparing inspection records for audits and following
                  up corrective actions.
                </p>

                <ul className="founder-credentials">
                  <li>
                    <strong>Qualifications:</strong> PCN Level 2 Magnetic Particle Testing for
                    pressure equipment, BTech in Mechanical Engineering, MSc in International
                    Business (Canterbury Christ Church University).
                  </li>
                  <li>
                    <strong>SchemeSure responsibilities:</strong> Operating-state model, rule
                    specifications and defect taxonomy. The plan provides for a chartered engineer
                    with competent-person experience to review rule releases.
                  </li>
                </ul>
              </aside>
            </div>
          </div>
        </section>

        {/* 3. PLATFORM */}
        <section id="platform" className="section section-surface" aria-labelledby="platform-heading">
          <div
            ref={platformReveal.ref}
            className={`container reveal-block${platformReveal.visible ? ' is-visible' : ''}`}
          >
            <div className="section-header">
              <p className="section-kicker">Platform</p>
              <h2 id="platform-heading" className="section-title">
                Planned capabilities and release roadmap
              </h2>
              <p className="section-lead">
                What an engineering team can find out and document at each stage of the planned
                commercial platform.
              </p>
            </div>

            <div className="roadmap-notice" role="note">
              <strong>Roadmap note:</strong> Month numbers below are relative to the business
              plan&rsquo;s development start. They are not calendar dates or evidence that a
              feature is live.
            </div>

            <div className="release-block">
              <div className="release-heading-row">
                <h3>First release</h3>
                <span className="month-tag">Planned Month 6</span>
              </div>

              <div className="bento-grid">
                <article className="feature-card feature-card--featured bento-span-5">
                  <h4>System register and versioned written schemes</h4>
                  <p>
                    Connect each pressure system with its applicable written scheme of examination,
                    examination history and recorded defects so historical states remain tied to
                    the scheme version in force.
                  </p>
                </article>

                <article className="feature-card feature-card--featured bento-span-7">
                  <h4>Lawful-to-Operate engine and tamper-evident ledger</h4>
                  <p>
                    Confirmed events trigger a rules-based recalculation. The ledger records the
                    time and reason for every change so the team can reconstruct an earlier state.
                  </p>
                  <div className="state-list" aria-label="Four operating state labels">
                    <span className="state-pill state-lawful">Lawful to operate</span>
                    <span className="state-pill state-conditions">Lawful with conditions</span>
                    <span className="state-pill state-postponed">Postponed and notified</span>
                    <span className="state-pill state-not-lawful">Not lawful to operate</span>
                  </div>
                </article>

                <article className="feature-card bento-span-7">
                  <h4>Report reader with human confirmation</h4>
                  <p>
                    Examiner reports enter by upload or email. The reader extracts examination
                    dates, defects and timescales, and a named person checks the extracted
                    information before it can change the recorded state.
                  </p>
                </article>

                <article className="feature-card bento-span-5">
                  <h4>Examination window guard and defect tracker</h4>
                  <p>
                    Track examination due dates and open corrective actions with scheduled
                    reminders ahead of each examination window.
                  </p>
                  <div className="reminder-pills" aria-label="Examination reminder intervals">
                    <span className="reminder-pill">60 days before due</span>
                    <span className="reminder-pill">30 days before due</span>
                    <span className="reminder-pill">7 days before due</span>
                  </div>
                </article>
              </div>
            </div>

            <div className="release-block">
              <div className="release-heading-row">
                <h3>Planned extensions</h3>
                <span className="month-tag month-tag-later">Months 9 to 24</span>
              </div>

              <div className="extensions-grid">
                <article className="extension-card">
                  <div className="extension-card-header">
                    <h4>Mobile capture, Postponement Guardrail &amp; Imminent-Danger Lockout</h4>
                    <span className="month-tag month-tag-later">Month 9</span>
                  </div>
                  <p>
                    Guides the duty-holder through postponement checks and retains a &ldquo;do not
                    operate&rdquo; record until repair verification.
                  </p>
                  <details className="extension-details">
                    <summary>Module details</summary>
                    <p>
                      The Postponement Guardrail prepares a draft postponement notice after
                      checking required conditions. Imminent-Danger Lockout holds a &ldquo;do not
                      operate&rdquo; software record until the repair is verified; this is a
                      software record, not a physical control.
                    </p>
                  </details>
                </article>

                <article className="extension-card">
                  <div className="extension-card-header">
                    <h4>Scheme Drift Detector</h4>
                    <span className="month-tag month-tag-later">Month 12</span>
                  </div>
                  <p>
                    Compares the versioned written scheme against the asset register, photographs,
                    work orders and purchase orders.
                  </p>
                  <details className="extension-details">
                    <summary>Module details</summary>
                    <p>
                      Flags plant missing from the scheme, listed items no longer present on site,
                      and repairs that need competent-person review.
                    </p>
                  </details>
                </article>

                <article className="extension-card">
                  <div className="extension-card-header">
                    <h4>Protective-Device Passport &amp; Swap Guard</h4>
                    <span className="month-tag month-tag-later">Month 12</span>
                  </div>
                  <p>
                    Links a relief valve&rsquo;s QR identity, set pressure, capacity and test
                    history to its pressure system.
                  </p>
                  <details className="extension-details">
                    <summary>Module details</summary>
                    <p>
                      Swap Guard checks replacement device details against the system specification;
                      a mismatch blocks the software&rsquo;s &ldquo;fit complete&rdquo; status.
                    </p>
                  </details>
                </article>

                <article className="extension-card">
                  <div className="extension-card-header">
                    <h4>Evidence-gated defect closure &amp; Compliance Passport</h4>
                    <span className="month-tag month-tag-later">Month 12</span>
                  </div>
                  <p>
                    Links defect closure to photographs, certificates or competent-person sign-off,
                    with a signed Compliance Passport for external verification.
                  </p>
                  <details className="extension-details">
                    <summary>Module details</summary>
                    <p>
                      A signed Compliance Passport gives an external recipient a way to verify the
                      shared record against the tamper-evident ledger.
                    </p>
                  </details>
                </article>

                <article className="extension-card">
                  <div className="extension-card-header">
                    <h4>CMMS connector &amp; insurer interface</h4>
                    <span className="month-tag month-tag-later">Months 14 &amp; 16</span>
                  </div>
                  <p>
                    Planned computerised maintenance management system (CMMS) connector from Month
                    14 and insurer interface from Month 16.
                  </p>
                </article>

                <article className="extension-card">
                  <div className="extension-card-header">
                    <h4>Group workspace &amp; inspection-firm partner portal</h4>
                    <span className="month-tag month-tag-later">Months 18 &amp; 21</span>
                  </div>
                  <p>
                    Group dashboard, single sign-on and contractor workspace for multi-site
                    customers planned for Month 18.
                  </p>
                  <details className="extension-details">
                    <summary>Module details</summary>
                    <p>
                      The inspection-firm partner portal is also planned for Month 18, allowing
                      inspection firms to push reports into client records, with the first paid
                      partner licence planned for Month 21.
                    </p>
                  </details>
                </article>

                <article className="extension-card">
                  <div className="extension-card-header">
                    <h4>SOL Sentinel</h4>
                    <span className="month-tag month-tag-later">Month 21</span>
                  </div>
                  <p>
                    Uses read-only plant data or manual logs to document excursions against safe
                    operating limits and count pressure cycles.
                  </p>
                  <details className="extension-details">
                    <summary>Module details</summary>
                    <p>
                      SOL Sentinel records evidence only; SchemeSure does not control plant or
                      actuate equipment.
                    </p>
                  </details>
                </article>

                <article className="extension-card">
                  <div className="extension-card-header">
                    <h4>PNA Predictor &amp; Grounded Copilot</h4>
                    <span className="month-tag month-tag-later">Month 24</span>
                  </div>
                  <p>
                    Flags plant-not-available risk with a 72-hour examination readiness checklist,
                    and answers questions from confirmed records.
                  </p>
                  <details className="extension-details">
                    <summary>Module details</summary>
                    <p>
                      The Grounded Copilot answers strictly from the customer&rsquo;s confirmed
                      records and cites the supporting evidence.
                    </p>
                  </details>
                </article>
              </div>

              <div className="passport-distinction">
                <strong>Two distinct passports:</strong> The{' '}
                <strong>Protective-Device Passport</strong> identifies a relief valve and links its
                specification and test history to its pressure system. The{' '}
                <strong>Compliance Passport</strong> shares verifiable examination and repair
                evidence with a recipient against the ledger.
              </div>
            </div>
          </div>
        </section>

        {/* 4. HOW IT WORKS */}
        <section id="how-it-works" className="section" aria-labelledby="how-heading">
          <div
            ref={howReveal.ref}
            className={`container reveal-block${howReveal.visible ? ' is-visible' : ''}`}
          >
            <div className="section-header">
              <p className="section-kicker">How It Works</p>
              <h2 id="how-heading" className="section-title">
                From an examiner&rsquo;s report to an auditable record
              </h2>
              <p className="section-lead">
                One continuous workflow showing how a site team records an air receiver examination
                and traces it later.
              </p>
            </div>

            <ol className="workflow-list">
              <li className="workflow-step">
                <span className="workflow-num" aria-hidden="true">
                  1
                </span>
                <div>
                  <h3>Register the system</h3>
                  <p>
                    A site team links an air receiver and its protective devices to the applicable
                    version of the written scheme of examination.
                  </p>
                </div>
              </li>

              <li className="workflow-step">
                <span className="workflow-num" aria-hidden="true">
                  2
                </span>
                <div>
                  <h3>Receive the report</h3>
                  <p>
                    The report reader extracts the examination date, next due date, defects and
                    timescales from the examiner&rsquo;s report.
                  </p>
                </div>
              </li>

              <li className="workflow-step">
                <span className="workflow-num" aria-hidden="true">
                  3
                </span>
                <div>
                  <h3>Confirm the findings</h3>
                  <p>
                    A named reviewer checks the extracted details against the original report and
                    corrects any errors before confirming.
                  </p>
                </div>
              </li>

              <li className="workflow-step">
                <span className="workflow-num" aria-hidden="true">
                  4
                </span>
                <div>
                  <h3>Update the recorded state</h3>
                  <p>
                    The rule engine recalculates the system&rsquo;s state from the confirmed
                    evidence and records the change, reason and timestamp.
                  </p>
                </div>
              </li>

              <li className="workflow-step">
                <span className="workflow-num" aria-hidden="true">
                  5
                </span>
                <div>
                  <h3>Follow up the work</h3>
                  <p>
                    The team tracks deadlines and examination reminders. In the planned
                    evidence-gated closure workflow, the supporting repair evidence or sign-off
                    stays attached to the defect.
                  </p>
                </div>
              </li>

              <li className="workflow-step">
                <span className="workflow-num" aria-hidden="true">
                  6
                </span>
                <div>
                  <h3>Answer the audit question</h3>
                  <p>
                    A reviewer can trace the state on a selected past date to the scheme, report
                    and confirmed events in force then. The later Compliance Passport supports
                    sharing verifiable evidence.
                  </p>
                </div>
              </li>
            </ol>
          </div>
        </section>

        {/* 5. MARKET & PRICING */}
        <section
          id="market-pricing"
          className="section section-surface"
          aria-labelledby="market-pricing-heading"
        >
          <div
            ref={marketReveal.ref}
            className={`container reveal-block${marketReveal.visible ? ' is-visible' : ''}`}
          >
            <div className="section-header">
              <p className="section-kicker">Market &amp; Pricing</p>
              <h2 id="market-pricing-heading" className="section-title">
                Built for Great Britain&rsquo;s industrial sites and inspection partners
              </h2>
            </div>

            <div className="market-intro">
              <h3>Who it is for</h3>
              <p>
                The initial target market is manufacturing sites in Great Britain, starting in
                North Wales and North West England. SchemeSure is intended for single-site
                engineering teams, larger plants working with multiple examination providers,
                multi-site industrial groups, and inspection firms supplying reports to clients. NHS
                and university estates are later target markets.
              </p>
              <div className="market-chips" aria-label="Intended buyer segments">
                <span className="market-chip">North Wales &amp; North West England</span>
                <span className="market-chip">Single-site engineering teams</span>
                <span className="market-chip">Multi-provider plants</span>
                <span className="market-chip">Multi-site industrial groups</span>
                <span className="market-chip">Inspection firms</span>
                <span className="market-chip">Later: NHS &amp; university estates</span>
              </div>
            </div>

            <div className="pricing-heading-block">
              <h3>Planned pricing</h3>
              <p className="pricing-note">
                Prices exclude VAT. Site subscriptions are billed monthly. Release months are
                measured from the start of the development plan.
              </p>
            </div>

            <div className="pricing-grid">
              <article className="pricing-card">
                <div className="pricing-tier">ESSENTIALS</div>
                <div className="pricing-amount-row">
                  <span className="pricing-figure">&pound;150</span>
                  <span className="pricing-unit">per site per month</span>
                </div>
                <div className="pricing-annual">&pound;1,800 per year (monthly equivalent)</div>
                <div className="pricing-onboarding">One-off onboarding: &pound;1,200</div>
                <p className="pricing-scope">Includes one site, up to 25 systems and 5 users.</p>
                <p className="pricing-release">Planned standard billing from Month 8.</p>
                <ul className="pricing-features">
                  <li>System register and versioned written schemes</li>
                  <li>Lawful-to-Operate engine and tamper-evident ledger</li>
                  <li>Examination window guard and defect tracker</li>
                  <li>Report reader with human confirmation</li>
                  <li>Month 9 additions: mobile capture, Postponement Guardrail and Lockout</li>
                  <li>Month 24 additions: Grounded Copilot and PNA Predictor</li>
                </ul>
              </article>

              <article className="pricing-card">
                <div className="pricing-tier">PROFESSIONAL</div>
                <div className="pricing-amount-row">
                  <span className="pricing-figure">&pound;500</span>
                  <span className="pricing-unit">per site per month</span>
                </div>
                <div className="pricing-annual">&pound;6,000 per year (monthly equivalent)</div>
                <div className="pricing-onboarding">One-off onboarding: &pound;2,100</div>
                <p className="pricing-scope">Includes one site, up to 60 systems and 15 users.</p>
                <p className="pricing-release">Planned from Month 12.</p>
                <ul className="pricing-features">
                  <li>Everything in Essentials</li>
                  <li>Scheme Drift Detector</li>
                  <li>Protective-Device Passport and Swap Guard</li>
                  <li>Evidence-gated defect closure</li>
                  <li>Compliance Passport</li>
                  <li>CMMS connector planned from Month 14; insurer interface from Month 16</li>
                </ul>
              </article>

              <article className="pricing-card">
                <div className="pricing-tier">GROUP</div>
                <div className="pricing-amount-row">
                  <span className="pricing-figure">&pound;400</span>
                  <span className="pricing-unit">per site per month</span>
                </div>
                <div className="pricing-annual">
                  &pound;4,800 per site per year (monthly equivalent)
                </div>
                <div className="pricing-onboarding">One-off onboarding: &pound;1,200 per site</div>
                <p className="pricing-scope">
                  For customers with five or more sites. Each site has its own subscription.
                </p>
                <p className="pricing-release">Planned from Month 18.</p>
                <ul className="pricing-features">
                  <li>Everything in Professional</li>
                  <li>Group dashboard</li>
                  <li>Single sign-on</li>
                  <li>Contractor workspace</li>
                </ul>
              </article>
            </div>

            <div className="commercial-terms-box">
              <h3 className="commercial-terms-title">Additional planned commercial terms</h3>
              <table className="terms-table">
                <tbody>
                  <tr>
                    <th scope="row">Design-partner licence</th>
                    <td className="terms-rate">&pound;75 per site per month</td>
                    <td>
                      For the planned eight-site cohort in Months 6 and 7. Includes Essentials
                      features, with half-price onboarding on conversion.
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">SOL Sentinel add-on</th>
                    <td className="terms-rate">&pound;37.50 per monitored system per month</td>
                    <td>
                      Planned from Month 21. Covers machine-readable safe operating limits and
                      excursion evidence from read-only plant data.
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Inspection-firm partner licence</th>
                    <td className="terms-rate">
                      &pound;500 per inspection firm per month + &pound;25 per client site per month
                    </td>
                    <td>
                      First paid licence planned for Month 21. The portal lets inspection firms push
                      reports into client records.
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Larger registers</th>
                    <td className="terms-rate">Two registers / two sites</td>
                    <td>
                      The plan specifies that sites with more than 60 systems hold two registers and
                      pay for two sites.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 6. FAQ */}
        <section id="faq" className="section" aria-labelledby="faq-heading">
          <div
            ref={faqReveal.ref}
            className={`container reveal-block${faqReveal.visible ? ' is-visible' : ''}`}
          >
            <div className="section-header">
              <p className="section-kicker">FAQ</p>
              <h2 id="faq-heading" className="section-title">
                Frequently asked questions
              </h2>
            </div>

            <div className="faq-layout">
              <aside className="faq-cta-box">
                <h3>Interested in a SchemeSure pilot?</h3>
                <p>
                  Share your contact details and organisation name to register interest in a
                  SchemeSure pilot for your site or inspection team.
                </p>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={(e) => openPilotDialog(e.currentTarget)}
                >
                  Request a Pilot
                </button>
              </aside>

              <div className="faq-list">
                <details className="faq-item">
                  <summary className="faq-summary">Who is SchemeSure designed for?</summary>
                  <div className="faq-answer">
                    <p>
                      SchemeSure is designed for engineering managers, maintenance planners, estates
                      managers, duty-holders and inspection firms managing pressure systems under
                      Great Britain&rsquo;s Pressure Systems Safety Regulations 2000 (PSSR).
                      Initially focused on manufacturing sites starting in North Wales and North
                      West England, it also fits larger multi-provider plants, multi-site industrial
                      groups, and later NHS and university estates.
                    </p>
                  </div>
                </details>

                <details className="faq-item">
                  <summary className="faq-summary">
                    What does a recorded operating state tell the site team?
                  </summary>
                  <div className="faq-answer">
                    <p>
                      It records the system&rsquo;s calculated state—<em>Lawful to operate</em>,{' '}
                      <em>Lawful with conditions</em>, <em>Postponed and notified</em>, or{' '}
                      <em>Not lawful to operate</em>—based strictly on the written scheme version,
                      examiner&rsquo;s report findings and repair evidence confirmed in the ledger.
                      It is an auditable record of confirmed evidence, not legal certification,
                      permission to run equipment, or a substitute for competent-person judgement.
                    </p>
                  </div>
                </details>

                <details className="faq-item">
                  <summary className="faq-summary">
                    Who confirms dates and defects extracted from an examiner&rsquo;s report?
                  </summary>
                  <div className="faq-answer">
                    <p>
                      A named human reviewer checks the examination date, next due date, defects and
                      timescales extracted by the report reader against the original report and
                      corrects any errors before confirming. Extracted information cannot change the
                      recorded operating state until a person confirms it.
                    </p>
                  </div>
                </details>

                <details className="faq-item">
                  <summary className="faq-summary">
                    Can an engineering manager trace the evidence for a past date?
                  </summary>
                  <div className="faq-answer">
                    <p>
                      Yes. Confirmed events trigger a rules-based recalculation and are stored in a
                      tamper-evident ledger with their time and reason. A reviewer can select a past
                      date and trace the recorded state back to the written scheme version, report
                      and confirmed events that applied at that time.
                    </p>
                  </div>
                </details>

                <details className="faq-item">
                  <summary className="faq-summary">
                    What is the difference between the Protective-Device Passport and the Compliance
                    Passport?
                  </summary>
                  <div className="faq-answer">
                    <p>
                      The Protective-Device Passport identifies a relief valve—linking its QR
                      identity, set pressure, capacity and test history to its pressure system. The
                      Compliance Passport shares verifiable examination and repair evidence with an
                      external recipient so they can check the record against the ledger.
                    </p>
                  </div>
                </details>

                <details className="faq-item">
                  <summary className="faq-summary">Does SOL Sentinel control equipment?</summary>
                  <div className="faq-answer">
                    <p>
                      No. Its feed is read-only. SOL Sentinel uses read-only plant data or manual
                      logs to document excursions against safe operating limits and count pressure
                      cycles; SchemeSure does not control plant.
                    </p>
                  </div>
                </details>

                <details className="faq-item">
                  <summary className="faq-summary">
                    How do site subscriptions, onboarding and the design-partner licence work?
                  </summary>
                  <div className="faq-answer">
                    <p>
                      Site subscriptions are billed monthly (excluding VAT), with a one-off
                      onboarding fee per site—see{' '}
                      <a href="#market-pricing">Market &amp; Pricing</a> for full tiers and release
                      months. Standard Essentials billing is planned from Month 8 at &pound;150 per
                      site per month (&pound;1,200 onboarding). Separate from that standard rate,
                      the design-partner licence is &pound;75 per site per month for the planned
                      eight-site cohort in Months 6 and 7, including Essentials features with
                      half-price onboarding on conversion.
                    </p>
                  </div>
                </details>

                <details className="faq-item">
                  <summary className="faq-summary">
                    What happens when I select &ldquo;Request a Pilot&rdquo;?
                  </summary>
                  <div className="faq-answer">
                    <p>
                      Selecting &ldquo;Request a Pilot&rdquo; opens the pilot request form where you
                      can enter your full name, phone number, email address and organisation name
                      to register your interest.
                    </p>
                  </div>
                </details>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 7. FOOTER */}
      <footer id="footer" className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="footer-wordmark">SchemeSure</div>
              <p className="footer-desc">
                Pressure system examination records bringing written schemes, examiner findings and
                site repair evidence into one auditable record under PSSR 2000.
              </p>
            </div>

            <nav aria-label="Footer navigation">
              <ul className="footer-nav-list">
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className="footer-link">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <button
                type="button"
                className="btn btn-primary"
                onClick={(e) => openPilotDialog(e.currentTarget)}
              >
                Request a Pilot
              </button>
            </div>
          </div>

          <div className="footer-bottom">
            <span>
              &copy; {currentYear} SchemeSure. All figures and roadmap months reflect the planned
              commercial platform.
            </span>
          </div>
        </div>
      </footer>

      <PilotDialog
        isOpen={pilotDialogOpen}
        onClose={() => setPilotDialogOpen(false)}
        returnFocusTo={dialogTrigger}
      />
    </>
  );
}

export default App;
