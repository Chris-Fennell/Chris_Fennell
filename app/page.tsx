import CoachingApplicationForm from "./components/CoachingApplicationForm";
import SiteHeader from "./components/SiteHeader";

const coachingProof = [
  { value: "1:1", label: "Individual coaching built around the athlete" },
  { value: "Weekly", label: "Review, feedback and programme adaptation" },
  { value: "3", label: "Coaching routes for different support needs" },
  { value: "360°", label: "Training, recovery, strength and nutrition" },
  { value: "Remote", label: "Coaching delivered wherever you train" },
  { value: "Clear", label: "Practical decisions from meaningful data" },
];

const services = [
  {
    number: "01",
    title: "Individual coaching",
    text: "Endurance coaching that integrates training, recovery, strength, nutrition and the realities of a demanding life.",
    meta: "Cycling · Running · Triathlon",
  },
  {
    number: "02",
    title: "Performance testing",
    text: "Physiological profiling that turns lactate response, heart rate, power and pace into clear training decisions.",
    meta: "Measure what matters",
  },
  {
    number: "03",
    title: "Strength & conditioning",
    text: "Private sessions designed around the athlete’s sport, training history, technical needs and physical requirements.",
    meta: "Assessment · Technique · Progression",
  },
  {
    number: "04",
    title: "Performance psychology",
    text: "A structured performance profile with Dr Aaron Hudson-Tyreman, translating psychological insight into preparation, decision-making and execution under pressure.",
    meta: "Profile · Prepare · Perform",
    href: "/aaron-hudson-tyreman",
  },
];

const programmes = [
  {
    tag: "Flagship · weekly coaching",
    title: "Performance Partnership",
    price: "£220",
    unit: "per month",
    bestFor: "Best for ambitious athletes who want a scientist-coach actively involved in the process.",
    summary: "A high-touch coaching relationship for athletes who want every training decision connected to their physiology, response, schedule and competition goal.",
    cadence: "Weekly review · continuous direction · direct coach access",
    features: [
      "Deep-dive onboarding, goal mapping and performance needs analysis",
      "Fully individualised programme through TrainingPeaks Premium",
      "Weekly review of training response, execution and key data",
      "Programme adaptation around fatigue, progress, work and travel",
      "Personal power, pace and heart-rate zones",
      "Integrated endurance-specific strength and conditioning",
      "Event strategy covering taper, pacing, fuelling and execution",
      "One scheduled coaching call each week when it adds value",
    ],
    outcome: "Leave each week knowing what matters, why it matters and what changes next.",
    commitment: "One-month initial commitment · then monthly rolling",
  },
  {
    tag: "Focused · monthly coaching",
    title: "Event Build",
    price: "£120",
    unit: "per month",
    bestFor: "Best for self-directed athletes targeting one defined event who still want personal accountability and expert interpretation.",
    summary: "A structured, event-specific build with personal monthly oversight—more responsive than an off-the-shelf plan, without the contact level of weekly coaching.",
    cadence: "Monthly review · event-specific progression · scheduled consultation",
    features: [
      "Event demands, training history and constraint analysis",
      "Individualised swim, bike, run or single-sport progression",
      "TrainingPeaks delivery with personal training zones",
      "Monthly review of progress and completed training",
      "Updated training phase following each formal review",
      "Race-specific preparation, taper and execution framework",
      "One 45-minute coaching consultation each month",
    ],
    outcome: "Follow a clear route from current fitness to event day, with expert checkpoints built in.",
    commitment: "Minimum three months · or the agreed event-build period",
  },
  {
    tag: "Independent · one-off",
    title: "Bespoke Training Block",
    price: "From £125",
    unit: "one-off",
    bestFor: "Best for experienced athletes who can manage training independently but want expert structure.",
    summary: "A precise training block designed from your history, availability and goal—without ongoing coaching fees or generic template compromises.",
    cadence: "8, 12 or 16 weeks · built once · yours to execute",
    features: [
      "Detailed questionnaire and training-history review",
      "Individualised programme delivered through TrainingPeaks",
      "Personal power, pace and heart-rate guidance",
      "Clear phase objectives and session-level rationale",
      "Structured progression, recovery and key-session guidance",
      "Race-preparation recommendations where relevant",
      "One 30-minute plan handover and explanation",
    ],
    outcome: "Start with a complete block you understand and can execute confidently on your own.",
    commitment: "8 weeks £125 · 12 weeks £165 · 16 weeks £195",
  },
];

const differentiators = [
  ["01", "A scientist-coach in your corner", "Training decisions are interpreted through physiology, evidence and the lived reality of the athlete—not generated from a generic template."],
  ["02", "One connected performance system", "Endurance training, strength, recovery, nutrition behaviours and race execution are planned together rather than treated as competing extras."],
  ["03", "Designed around real life", "Work, family, travel, illness and changing availability are programme inputs. Adaptation is part of the system, not evidence that the plan has failed."],
  ["04", "Clarity over data overload", "Power, pace, heart rate, lactate and athlete feedback are used only when they improve a decision. Every metric must earn its place."],
  ["05", "Coaching that builds independence", "You are taught the purpose behind the work so you develop better judgement, greater confidence and a repeatable approach beyond one event."],
];

const comparisonRows = [
  ["Personal needs analysis", "Included", "Included", "Included"],
  ["Individual TrainingPeaks programme", "Ongoing", "Event build", "8–16 weeks"],
  ["Formal programme review", "Weekly", "Monthly", "At handover"],
  ["Programme adaptation", "Weekly / as required", "At monthly review", "Not included"],
  ["Scheduled coaching contact", "Up to weekly", "45 min monthly", "30 min handover"],
  ["Strength integration", "Included", "Where required", "Where required"],
  ["Race execution framework", "Included", "Included", "Guidance included"],
  ["Minimum term", "1 month", "3 months", "One-off"],
];

const serviceStandards = [
  ["01", "Limited individual intake", "New coaching places are deliberately limited so reviews, communication and programme decisions remain personal. Current availability is confirmed after the fit call."],
  ["02", "Messages within one working day", "Normal coaching messages are answered within one working day, Monday to Friday. This is direct access to Chris through the agreed coaching channel."],
  ["03", "Plan changes with a clear window", "Time-sensitive schedule changes are handled within one working day where practical. Routine programme updates follow the weekly or monthly review cadence of your programme."],
  ["04", "Direct access, clearly defined", "Direct coach access means personal coaching communication with Chris. It is not a 24/7 emergency, medical or injury-diagnosis service."],
];

const method = [
  ["01", "Assess", "Establish the athlete, event, environment, history and current capacity."],
  ["02", "Analyse", "Identify the few variables most likely to change the performance outcome."],
  ["03", "Plan", "Build a precise and progressive programme around the individual."],
  ["04", "Refine", "Use response data and honest feedback to keep improving the plan."],
];

const process = [
  ["01", "Application", "A short screening enquiry establishes the goal, sport and preferred service."],
  ["02", "Initial consultation", "Objectives, background, availability and mutual suitability are discussed."],
  ["03", "Full onboarding", "The comprehensive athlete questionnaire follows only after proceeding."],
  ["04", "Data review", "Previous training, testing and competition data are reviewed in context."],
  ["05", "Performance assessment", "Goals, event demands, strengths and constraints are established."],
  ["06", "Programme development", "The first training phase and decision framework are designed."],
  ["07", "Coaching delivery", "Feedback and adaptation follow the selected service level."],
  ["08", "Formal review", "Progress is evaluated against agreed performance indicators."],
];

const audiences = [
  "Competitive cyclists, runners and triathletes",
  "Athletes preparing for major endurance events",
  "Motorsport and tactical performers",
  "Executives and high-responsibility professionals",
  "Individuals seeking measurable health and performance gains",
];

export default function Home() {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>

      <SiteHeader
        ctaHref="#contact"
        navigation={[
          { href: "#services", label: "Coaching" },
          { href: "#programmes", label: "Programmes" },
          { href: "#method", label: "Method" },
          { href: "/performance", label: "About Chris" },
          { href: "/aaron-hudson-tyreman", label: "Psychology" },
        ]}
      />

      <main id="main-content">
        <section className="hero" id="top">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" aria-hidden="true" />Science In Performance · Coaching</p>
            <h1>A scientist in your corner. A plan built for<span> your life.</span></h1>
            <p className="hero-lead">Individual endurance coaching for ambitious cyclists, runners and triathletes who want clear decisions, honest feedback and a programme that keeps adapting when real life does.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contact">Apply for coaching<span aria-hidden="true">↗</span></a>
              <a className="button button-secondary" href="#programmes">Explore programmes</a>
            </div>
            <div className="hero-proof" aria-label="Coaching delivery">
              <div><strong>Individual</strong><span>Every plan starts with the athlete</span></div>
              <div><strong>Adaptive</strong><span>Training changes as your response changes</span></div>
              <div><strong>Applied</strong><span>Science translated into daily decisions</span></div>
            </div>
          </div>
          <figure className="hero-media coaching-hero-media">
            <img src="/images/coaching-review.webp" alt="Dr Christopher Fennell reviewing athlete performance data" loading="eager" />
            <div className="hero-media-shade" aria-hidden="true" />
            <div className="hero-media-index" aria-hidden="true">SIP / COACHING</div>
            <figcaption><span>Individual performance coaching</span><strong>Clear decisions. Personal support. Better performance.</strong><small>Science translated into daily practice</small></figcaption>
          </figure>
        </section>

        <section className="credibility-strip" aria-label="Coaching principles">
          {coachingProof.map((point) => <div key={point.label}><strong>{point.value}</strong><span>{point.label}</span></div>)}
        </section>

        <section className="positioning-section section-pad">
          <p className="section-kicker">Coaching built around the whole athlete</p>
          <div className="positioning-grid">
            <h2>Complex physiology. Clear training. Sustainable progress.</h2>
            <div>
              <p>High performance does not come from collecting more data or following a generic plan. It comes from understanding which signals matter and translating them into the right action at the right time.</p>
              <p>Your training is designed around the demands of your event, your experience, your available time, your recovery and the realities of life outside sport.</p>
            </div>
          </div>
        </section>

        <section className="story-gallery" aria-label="Assessment, coaching and performance">
          <figure className="story-card story-card-wide"><img src="/images/lab-testing.webp" alt="Cyclist undertaking laboratory-based performance testing" loading="lazy" /><figcaption><span>01</span><strong>Assess</strong><small>Understand the athlete</small></figcaption></figure>
          <figure className="story-card"><img src="/images/coaching-review.webp" alt="Reviewing training and performance data" loading="lazy" /><figcaption><span>02</span><strong>Coach</strong><small>Analysis into action</small></figcaption></figure>
          <figure className="story-card"><img src="/images/triathlon-cycling.webp" alt="Endurance athlete applying a performance plan in competition" loading="lazy" /><figcaption><span>03</span><strong>Perform</strong><small>Execute when it matters</small></figcaption></figure>
        </section>

        <section className="services-section section-pad" id="services">
          <div className="section-heading"><div><p className="section-kicker">Coaching services</p><h2>A connected performance system.</h2></div><p>Assessment is valuable only when it changes what happens next. Services can stand alone or work together as one integrated programme.</p></div>
          <div className="services-grid">
            {services.map((service) => <article className="service-card" key={service.number}><div className="card-topline"><span>{service.number}</span><span aria-hidden="true">↗</span></div><h3>{service.title}</h3><p>{service.text}</p>{service.href ? <a className="service-link" href={service.href}>View the profile <span aria-hidden="true">↗</span></a> : null}<small>{service.meta}</small></article>)}
          </div>
        </section>

        <section className="programmes-section section-pad" id="programmes">
          <div className="section-heading programmes-heading"><div><p className="section-kicker">Coaching programmes</p><h2>Three routes. One standard: genuinely individual.</h2></div><p>Choose by the level of ongoing interpretation and support you need—not by how many generic features can be placed in a package.</p></div>
          <aside className="capacity-notice" aria-label="Current coaching capacity">
            <span>Capacity / deliberately limited</span>
            <strong>Individual attention is protected by a limited intake.</strong>
            <p>Availability changes through the season. Apply for a fit call to confirm whether the support level and start window you need are currently available.</p>
          </aside>
          <div className="programme-grid">
            {programmes.map((programme, index) => (
              <article className={`programme-card ${index === 0 ? "featured" : ""}`} key={programme.title}>
                <p className="programme-tag">{programme.tag}</p><h3>{programme.title}</h3>
                <div className="programme-price"><strong>{programme.price}</strong><span>{programme.unit}</span></div>
                <p className="programme-best-for">{programme.bestFor}</p>
                <p className="programme-summary">{programme.summary}</p><p className="programme-cadence">{programme.cadence}</p>
                <ul>{programme.features.map((feature) => <li key={feature}><span aria-hidden="true">+</span>{feature}</li>)}</ul>
                <p className="programme-outcome"><span>What you gain</span>{programme.outcome}</p>
                <a className="programme-cta" href="#contact">Discuss this programme <span aria-hidden="true">↗</span></a>
                <small>{programme.commitment}</small>
              </article>
            ))}
          </div>
          <div className="programme-comparison" aria-labelledby="comparison-title">
            <div className="comparison-intro"><p className="section-kicker" id="comparison-title">Compare programmes</p><h3>See exactly where the support changes.</h3><p>Every option is individual. The difference is how often your coach reviews, interprets and adapts the work.</p></div>
            <div className="comparison-table-wrap">
              <table>
                <thead><tr><th scope="col">What is included</th><th scope="col">Performance Partnership</th><th scope="col">Event Build</th><th scope="col">Bespoke Block</th></tr></thead>
                <tbody>{comparisonRows.map(([label, weekly, monthly, block]) => <tr key={label}><th scope="row">{label}</th><td>{weekly}</td><td>{monthly}</td><td>{block}</td></tr>)}</tbody>
              </table>
            </div>
          </div>
          <div className="service-standards" aria-labelledby="service-standards-title">
            <div className="service-standards-intro"><p className="section-kicker" id="service-standards-title">What support means in practice</p><h3>Clear access. Clear response windows. No vague promises.</h3></div>
            <div className="service-standard-grid">{serviceStandards.map(([number, title, text]) => <article key={number}><span>{number}</span><h4>{title}</h4><p>{text}</p></article>)}</div>
          </div>
          <div className="add-on-grid">
            <article><span>Performance testing</span><h3>Lactate Threshold Assessment</h3><p>Incremental testing, blood lactate measurement, heart rate and power or pace analysis, training-zone recommendations and a concise written summary.</p><strong>£80</strong></article>
            <article><span>Private S&amp;C</span><h3>Strength &amp; Conditioning</h3><p>Individual assessment, technical coaching and training designed around the athlete’s sport, history and physical requirements.</p><strong>£75 <small>/ 60 min</small> · £100 <small>/ 90 min</small></strong></article>
          </div>
        </section>

        <section className="difference-section section-pad" aria-labelledby="difference-title">
          <div className="difference-intro"><p className="section-kicker light">Why Science In Performance</p><h2 id="difference-title">More than a calendar of sessions.</h2><p>The value of coaching is not the plan written on Monday. It is the quality of the decisions made when your body, schedule or goal changes on Wednesday.</p></div>
          <div className="difference-list">{differentiators.map(([number, title, text]) => <article key={number}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div>
        </section>

        <section className="method-section section-pad" id="method">
          <div className="method-intro"><p className="section-kicker light">The coaching method</p><h2>Rigour without unnecessary complexity.</h2><p>A repeatable decision process combines physiological precision with the context that can never be captured in a single number.</p><div className="method-signal" aria-hidden="true"><span /><span /><span /><span /><span /><span /><span /></div></div>
          <div className="method-list">{method.map(([number, title, text]) => <article key={number}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div>
        </section>

        <section className="process-section section-pad" id="process">
          <div className="section-heading"><div><p className="section-kicker">The client journey</p><h2>Clear from first contact to formal review.</h2></div><p>The public application stays deliberately short. Detailed training, health and performance information is collected securely only when the coaching relationship proceeds.</p></div>
          <div className="process-grid">{process.map(([number, title, text]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
        </section>

        <section className="audience-section section-pad">
          <div><p className="section-kicker">Built for</p><h2>People with ambitious goals and no interest in guesswork.</h2></div>
          <ul>{audiences.map((audience, index) => <li key={audience}><span>{String(index + 1).padStart(2, "0")}</span>{audience}</li>)}</ul>
        </section>

        <section className="psychology-preview section-pad" aria-labelledby="psychology-preview-title">
          <div>
            <p className="section-kicker light">Performance psychology</p>
            <h2 id="psychology-preview-title">Know the performer behind the performance.</h2>
          </div>
          <div>
            <p>Dr Aaron Hudson-Tyreman brings doctoral research in psychology and psychometric profiling to the practical demands of preparation, focus, confidence and decision-making under pressure.</p>
            <p>The process produces a clear performance profile and a small number of trainable priorities that can be integrated with your wider coaching programme.</p>
            <a className="button button-outline-gold" href="/aaron-hudson-tyreman">Explore performance psychology <span aria-hidden="true">↗</span></a>
          </div>
        </section>

        <section className="faq-section section-pad" id="faq">
          <div className="faq-intro"><p className="section-kicker">Frequently asked</p><h2>Useful answers before you apply.</h2></div>
          <div className="faq-list">
            <details><summary>Do I need to be an elite athlete?<span>+</span></summary><p>No. Coaching is designed for committed individuals with a meaningful goal, from developing athletes to national and international competitors.</p></details>
            <details><summary>Which sports do you coach?<span>+</span></summary><p>Primary areas are cycling, running, triathlon and endurance performance, with consultancy also available for motorsport and high-performing professionals.</p></details>
            <details><summary>How are programmes delivered?<span>+</span></summary><p>Programmes are delivered through TrainingPeaks. Review, feedback and adaptation occur weekly, monthly or at the initial handover depending on the selected service.</p></details>
            <details><summary>Can you work around a demanding career or travel?<span>+</span></summary><p>Yes. Availability, work, family commitments, travel, recovery and life stress are treated as programme-design inputs rather than afterthoughts.</p></details>
            <details><summary>Can you diagnose or rehabilitate an injury?<span>+</span></summary><p>No. Medical diagnosis, injury rehabilitation and clinical nutrition are referred to appropriately qualified professionals, with collaboration possible after client consent.</p></details>
            <details><summary>Do you coach internationally?<span>+</span></summary><p>Yes. Coaching and consultancy can be delivered remotely, with testing and in-person services arranged separately where appropriate.</p></details>
            <details><summary>How quickly will Chris respond or update my plan?<span>+</span></summary><p>Normal coaching messages are answered within one working day, Monday to Friday. Time-sensitive schedule changes are handled within one working day where practical; routine programme updates follow the weekly or monthly review cadence of your selected programme.</p></details>
            <details><summary>What does direct coach access mean?<span>+</span></summary><p>It means personal communication with Chris through the agreed coaching channel—not a shared coaching inbox. It does not mean 24/7 availability, emergency support, medical diagnosis or injury rehabilitation.</p></details>
            <details><summary>Are coaching places limited?<span>+</span></summary><p>Yes. Individual coaching intake is deliberately limited to protect review quality, responsiveness and personal programme adaptation. Current availability and an appropriate start window are confirmed after the fit call.</p></details>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-intro"><p className="section-kicker light">No-obligation coaching fit call</p><h2>Start with the outcome you are pursuing.</h2><p>Share your sport, current level, main goal, target event, available training time and preferred programme. The first conversation is simply to establish whether the approach, support level and current capacity are right for you.</p></div>
          <CoachingApplicationForm />
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#top"><span className="brand-mark">SIP</span><span className="brand-text"><strong>Science In Performance</strong><span>Dr Christopher Fennell</span></span></a>
        <p>Evidence-led coaching is not medical care. Where symptoms or clinical concerns fall outside coaching scope, appropriate healthcare referral is recommended.</p>
        <nav aria-label="Footer navigation"><a href="#programmes">Programmes</a><a href="#method">Method</a><a href="/performance">About Chris</a><a href="/aaron-hudson-tyreman">Performance psychology</a><a href="#faq">FAQs</a></nav>
        <div className="social-links" aria-label="Social media"><a href="https://www.instagram.com/drchrisfennell95/" target="_blank" rel="noreferrer">Instagram ↗</a><a href="https://uk.linkedin.com/in/chris-fennell-671527328" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://linktr.ee/Chris_Fennell" target="_blank" rel="noreferrer">Linktree ↗</a></div>
        <span>© 2026 Science In Performance</span>
      </footer>
    </div>
  );
}
