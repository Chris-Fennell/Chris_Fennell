import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "../components/SiteHeader";

export const metadata: Metadata = {
  title: "Dr Aaron Hudson-Tyreman | Performance Psychology | Science In Performance",
  description: "A structured performance-psychology profile for athletes and high performers with Dr Aaron Hudson-Tyreman.",
};

const supportAreas = [
  ["01", "Performance profile", "Identify the characteristic patterns, strengths and friction points shaping how you prepare, decide and respond under pressure."],
  ["02", "Pressure & focus", "Build practical routines for attentional control, uncertainty, emotional intensity and the moments where execution can unravel."],
  ["03", "Confidence & self-trust", "Separate evidence from noise, strengthen useful internal dialogue and create repeatable sources of confidence."],
  ["04", "Decision-making", "Improve clarity at performance pinch points so that pre-agreed priorities survive fatigue, stakes and changing conditions."],
  ["05", "Preparation & routines", "Design pre-performance, in-performance and post-performance routines that are specific enough to practise."],
  ["06", "Review & learning", "Debrief without judgement, distinguish controllable actions from outcomes and turn experience into the next useful intervention."],
];

const profileProcess = [
  ["01", "Context", "Clarify the performance environment, role, goals, demands and current challenges."],
  ["02", "Profile", "Map characteristic strengths, pressure responses, decision patterns and development priorities."],
  ["03", "Prioritise", "Select the small number of psychological variables most likely to change performance."],
  ["04", "Practise", "Create routines, language and scenario-based exercises that can be rehearsed in training."],
  ["05", "Transfer", "Integrate the work into coaching, competition and the wider performance system."],
  ["06", "Review", "Evaluate what changed, refine the profile and agree the next practical focus."],
];

const suitedTo = [
  "Athletes preparing for selection, qualification or championship competition",
  "Performers whose training level is not consistently transferring to competition",
  "Individuals returning from a setback or entering a more demanding environment",
  "Coaches seeking a clearer psychological profile of the athlete in front of them",
  "Leaders and professionals operating in high-stakes, high-accountability settings",
];

export default function AaronHudsonTyremanPage() {
  return (
    <div className="site-shell psychology-page">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader
        brandSubtitle="Performance Psychology"
        ctaHref="#contact"
        ctaLabel="Enquire"
        navLabel="Performance psychology navigation"
        navigation={[
          { href: "/", label: "Coaching" },
          { href: "/performance", label: "About Chris" },
          { href: "#profile", label: "Profile" },
          { href: "#approach", label: "Approach" },
          { href: "#fit", label: "Who it is for" },
        ]}
      />

      <main id="main-content">
        <section className="psychology-hero" id="top">
          <div className="psychology-hero-copy">
            <p className="eyebrow"><span className="status-dot" aria-hidden="true" />Performance psychology</p>
            <h1>Perform with greater clarity when the pressure is <span>real.</span></h1>
            <p>A structured performance profile with Dr Aaron Hudson-Tyreman, designed to turn psychological insight into practical preparation, better decisions and repeatable execution.</p>
            <div className="hero-actions"><a className="button button-primary" href="#contact">Discuss a performance profile <span aria-hidden="true">↗</span></a><a className="button button-secondary" href="#profile">Explore the structure</a></div>
          </div>
          <aside className="psychology-hero-panel" aria-label="Profile focus">
            <span>Profile / 01</span>
            <strong>Understand the person performing—not only the performance produced.</strong>
            <div><p>Personal patterns</p><p>Pressure response</p><p>Decision quality</p><p>Practical routines</p></div>
          </aside>
        </section>

        <section className="credibility-strip psychology-proof" aria-label="Professional foundations">
          <div><strong>PhD</strong><span>Doctoral research spanning law, psychology and personality</span></div>
          <div><strong>BPS</strong><span>Level A and Level B psychometrics training</span></div>
          <div><strong>Applied</strong><span>Experience across elite, academic, judicial and sporting settings</span></div>
          <div><strong>1:1</strong><span>Individual profiling and practical development</span></div>
          <div><strong>Integrated</strong><span>Can work alongside the wider coaching programme</span></div>
          <div><strong>Clear</strong><span>A small number of priorities you can actually practise</span></div>
        </section>

        <section className="psychology-intro section-pad" id="profile">
          <div><p className="section-kicker">The performance profile</p><h2>A working model of how you perform.</h2></div>
          <div><p>The purpose is not to apply a generic label. It is to develop a useful working model of the performer: what you tend to notice, how you interpret pressure, where confidence comes from, how decisions change under load and which routines support your best execution.</p><p>The output is translated into specific behaviours and language that can be rehearsed in training, used in competition and reviewed with the same discipline as physical preparation.</p></div>
        </section>

        <section className="psychology-services section-pad" aria-labelledby="psychology-support-title">
          <div className="section-heading"><div><p className="section-kicker light">Areas of support</p><h2 id="psychology-support-title">Insight that ends in action.</h2></div><p>Each profile is individual. These are the performance questions the process is designed to make clearer.</p></div>
          <div className="psychology-service-grid">{supportAreas.map(([number, title, text]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
        </section>

        <section className="psychology-process section-pad" id="approach">
          <div className="section-heading"><div><p className="section-kicker">The approach</p><h2>Profile. Prioritise. Practise. Transfer.</h2></div><p>A clear six-stage structure keeps the work connected to the environment where performance must actually happen.</p></div>
          <div className="profile-process-list">{profileProcess.map(([number, title, text]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
        </section>

        <section className="psychology-fit section-pad" id="fit">
          <div><p className="section-kicker light">Who it is for</p><h2>For performers whose challenge is more than fitness.</h2><p>The work is particularly useful when physical preparation is strong but pressure, decision-making, confidence or consistency is limiting what appears on the day.</p></div>
          <ul>{suitedTo.map((item, index) => <li key={item}><span>{String(index + 1).padStart(2, "0")}</span>{item}</li>)}</ul>
        </section>

        <section className="profile-boundary section-pad">
          <p className="section-kicker">Scope of practice</p>
          <div><h2>Performance development, with clear boundaries.</h2><p>This is educational and developmental performance work. It is not clinical psychology, mental-health diagnosis or treatment. Where a need falls outside performance support, an appropriate regulated healthcare professional should be involved.</p></div>
        </section>

        <section className="contact-section" id="contact">
          <div><p className="section-kicker light">Start with a focused conversation</p><h2>Build a profile you can use.</h2><p>Share the performance context, current challenge and the outcome you want to change. We will establish whether an individual profile, integrated coaching support or another route is the right fit.</p></div>
          <a className="button button-light" href="mailto:chrisfennell28@hotmail.co.uk?subject=Dr%20Aaron%20Hudson-Tyreman%20performance%20psychology%20enquiry&body=Name%3A%0APerformance%20environment%20or%20sport%3A%0ACurrent%20challenge%3A%0ATarget%20outcome%3A%0ATiming%3A">Enquire about a profile <span aria-hidden="true">↗</span></a>
        </section>
      </main>

      <footer className="site-footer">
        <Link className="brand footer-brand" href="/"><span className="brand-mark">SIP</span><span className="brand-text"><strong>Science In Performance</strong><span>Dr Aaron Hudson-Tyreman</span></span></Link>
        <p>Performance psychology and psychometric insight translated into preparation, decisions and execution.</p>
        <nav aria-label="Footer navigation"><Link href="/">Coaching</Link><a href="/performance">About Chris</a><a href="#profile">Performance profile</a><a href="#approach">Approach</a></nav>
        <div className="social-links" aria-label="Social media"><a href="https://www.instagram.com/drchrisfennell95/" target="_blank" rel="noreferrer">Instagram ↗</a><a href="https://uk.linkedin.com/in/dr-aaron-hudson-tyreman-35b35932" target="_blank" rel="noreferrer">Aaron on LinkedIn ↗</a></div>
        <span>© 2026 Science In Performance</span>
      </footer>
    </div>
  );
}
