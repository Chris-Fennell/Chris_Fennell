import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "../components/SiteHeader";

export const metadata: Metadata = {
  title: "Performance Profile | Science In Performance",
  description: "The full career timeline, competition record and research archive of Dr Christopher Fennell.",
};

type TimelineItem = {
  period: string;
  title: string;
  text: string;
  image?: string;
  alt?: string;
  label?: string;
};

const profileProof = [
  { value: "11+", label: "Years in human physiology and performance" },
  { value: "9", label: "Research articles and preprints" },
  { value: "2", label: "WADA-funded research programmes led" },
  { value: "2,500+", label: "Laboratory sessions performed" },
  { value: "11", label: "National Time Trial Championship titles" },
  { value: "200+", label: "Regional time-trial victories" },
  { value: "1st", label: "2025 T100 Age Group World Championship" },
];

const timeline: TimelineItem[] = [
  { period: "2012", title: "The endurance journey begins", text: "At 16, Chris completed a solo 1,000-mile ride from Land’s End to John O’Groats, raising funds for Help for Heroes." },
  { period: "2013–2022", title: "A decade of national time-trial success", text: "Eleven national championship titles, four consecutive UK Champion of Champions awards, 22 national podiums and more than 200 regional victories. Physiology, aerodynamics, pacing, equipment and data were treated as one performance system.", image: "/images/time-trial-close-up.webp", alt: "Dr Christopher Fennell racing a cycling time trial in a focused aerodynamic position", label: "National time-trial competition" },
  { period: "2015–2018", title: "BSc Sport and Exercise Science", text: "Graduated with First Class Honours after investigating how an aerodynamic time-trial position affects gross efficiency and self-paced cycling performance." },
  { period: "2018–2019", title: "MRes Applied Human Physiology", text: "Studied the duration and intensity of recovery intervals in cycling-based high-intensity interval training, producing two peer-reviewed papers." },
  { period: "2018–2022", title: "Team management and athlete development", text: "Chris helped coach The Independent Pedaler women’s cycling team as it achieved 17 national titles and 39 national-championship podiums.", image: "/images/coaching-review.webp", alt: "Dr Christopher Fennell reviewing performance data with a cycling colleague", label: "Coaching and performance analysis" },
  { period: "2019–Present", title: "Performance coaching and consultancy", text: "Individual support for cyclists, triathletes, endurance athletes, motorsport competitors and ambitious professionals pursuing national and international goals." },
  { period: "2020–2021", title: "Lead laboratory researcher — WADA tramadol study", text: "Led the operational delivery of a randomised controlled trial demonstrating tramadol’s performance-enhancing effect in highly trained cyclists. The evidence contributed to the case for its prohibition in competition.", image: "/images/lab-testing.webp", alt: "Cyclist completing laboratory performance testing at the University of Kent", label: "Human performance laboratory" },
  { period: "2021–2024", title: "PhD in neuromuscular physiology and motor behaviour", text: "Doctoral research examined age-related differences in neuromuscular complexity and the regulation of force, fatigue and adaptation across the lifespan.", image: "/images/phd-graduation-2023.webp", alt: "Dr Christopher Fennell receiving his doctoral degree at the University of Kent", label: "Doctoral achievement" },
  { period: "2022", title: "Pho3nix Sub7/Sub8 world-record project", text: "Selected as a bike pacer for Olympic and world champion Kristian Blummenfelt, gaining direct experience of multidisciplinary preparation for a world-record endurance performance.", image: "/images/sub7-team-2022.webp", alt: "Pho3nix Sub7 and Sub8 athletes and pacers assembled at the event", label: "Pho3nix Foundation Sub7/Sub8" },
  { period: "2023–Present", title: "Transition to long-course triathlon", text: "The analytical approach developed in time trialling was extended across three disciplines, culminating in the 2025 T100 Age Group World Championship title.", image: "/images/triathlon-run-action-2026.webp", alt: "Dr Christopher Fennell running during long-course triathlon competition", label: "Long-course triathlon" },
  { period: "2024", title: "European College of Sport Science presentation", text: "Presented doctoral findings in Glasgow on alpha-band common synaptic input, fatigue and the complexity of knee-extensor torque control.", image: "/images/ecss-presentation.webp", alt: "Dr Christopher Fennell presenting research at the European College of Sport Science congress", label: "European College of Sport Science" },
  { period: "2024", title: "Cycling-aerodynamics validation", text: "Investigated the sensitivity, validity and reliability of the Body Rocket on-bike aerodynamic drag system, supporting evidence-led technology selection.", image: "/images/triathlon-bike-action-2026.webp", alt: "Dr Christopher Fennell applying aerodynamic performance principles on the bike", label: "Applied cycling aerodynamics" },
  { period: "2024–Present", title: "University teaching and research mentoring", text: "Teaching physiology, biomechanics, statistics and research methods at the University of Kent while supporting the next generation of applied sport scientists." },
  { period: "2025–2026", title: "Second WADA-funded research programme", text: "Leading laboratory research into the performance effects and health risks of tapentadol and dihydrocodeine in trained athletes." },
  { period: "2026", title: "Alveos wearable respiratory validation", text: "Validated respiratory rate, heart rate, heart-rate variability, airway mode and motion robustness across controlled breathing, posture and exercise conditions." },
];

const triathlonResults = [
  { year: "2026", event: "British Full Distance Championship · Outlaw Nottingham", overall: "5th", ageGroup: "4th", time: "8:28:35" },
  { year: "2026", event: "Ironman 70.3 Swansea", overall: "3rd", ageGroup: "1st", time: "4:17:13", note: "Qualified for the 2027 Ironman 70.3 World Championship" },
  { year: "2026", event: "Outlaw Holkham 70.3", overall: "4th", ageGroup: "1st", time: "4:04:20" },
  { year: "2026", event: "British Middle Distance Championship · Northumbrian", overall: "6th", ageGroup: "2nd", time: "4:17:24" },
  { year: "2026", event: "Outlaw Nottingham 70.3", overall: "9th", ageGroup: "3rd", time: "3:57:03" },
  { year: "2025", event: "T100 Age Group World Championship", overall: "1st", ageGroup: "1st", time: "3:39:31", note: "Age Group World Champion" },
  { year: "2025", event: "Dorney Lake Olympic", overall: "1st", ageGroup: "—", time: "1:52:05" },
  { year: "2025", event: "T100 London", overall: "7th", ageGroup: "2nd", time: "3:42:21" },
  { year: "2025", event: "Manx Olympic", overall: "2nd", ageGroup: "—", time: "1:57:39" },
  { year: "2023", event: "Manx Middle Distance", overall: "2nd", ageGroup: "—", time: "4:22:35" },
];

const cyclingRecord = [
  ["11", "National time-trial titles", "2019–2022"],
  ["4", "UK Champion of Champions awards", "2019–2022"],
  ["22", "National championship podiums", "2018–2022"],
  ["200+", "Regional victories", "2013–2022"],
];

const personalBests = [
  ["10-mile cycling", "17:33"], ["25-mile cycling", "44:10"], ["50-mile cycling", "1:37:38"], ["100-mile cycling", "3:18:18"],
  ["5 km running", "16:10"], ["10 km running", "33:45"], ["Half marathon", "1:13:09"],
];

const publications = [
  { year: "2026", title: "A reusable non-adhesive chest-wall acoustic wearable estimates respiratory rate during rest and exercise", journal: "bioRxiv preprint", href: "https://www.biorxiv.org/content/10.64898/2026.06.15.732303v1" },
  { year: "2025", title: "Validity and reliability of an on-bike sensor system for the determination of aerodynamic drag in cycling", journal: "European Journal of Sport Science", href: "https://doi.org/10.1002/ejsc.70098" },
  { year: "2024", title: "Alpha band oscillations in common synaptic input are explanatory of the complexity of isometric knee extensor torque signals", journal: "Experimental Physiology", href: "https://doi.org/10.1113/EP092031" },
  { year: "2024", title: "Inter-day reliability of heart rate complexity and variability metrics at rest and during exercise", journal: "European Journal of Applied Physiology · Volume 124, 1409–1424", href: "https://doi.org/10.1007/s00421-023-05373-3" },
  { year: "2023", title: "Tramadol is a performance-enhancing drug in highly trained cyclists: a randomized controlled trial", journal: "Journal of Applied Physiology", href: "https://doi.org/10.1152/japplphysiol.00338.2023" },
  { year: "2023", title: "Reproducibility of near-infrared spectroscopy-derived mitochondrial oxidative capacity in older adults", journal: "Experimental Gerontology · Volume 175, 112156", href: "https://doi.org/10.1016/j.exger.2023.112156" },
  { year: "2021", title: "The acute physiological and perceptual effects of recovery interval intensity during cycling-based high-intensity interval training", journal: "European Journal of Applied Physiology", href: "https://doi.org/10.1007/s00421-020-04535-x" },
  { year: "2021", title: "The acute physiological and perceptual effects of individualising recovery interval duration during cycling-based high-intensity interval training", journal: "International Journal of Sports Physiology and Performance", href: "https://doi.org/10.1123/ijspp.2020-0295" },
  { year: "2020", title: "The effect of an aerodynamic time-trial position on gross efficiency and self-paced time-trial performance", journal: "Journal of Science and Cycling · Volume 9(3), 3–45", href: "https://doi.org/10.28985/1220.jsc.07" },
];

const researchResources = [
  {
    label: "Research profile",
    title: "Google Scholar",
    text: "View Dr Christopher Fennell’s complete research profile, publications and citation record.",
    href: "https://scholar.google.com/citations?user=nRmRzVIAAAAJ&hl=en",
  },
  {
    label: "Doctoral research",
    title: "PhD thesis",
    text: "Read the full doctoral thesis in the University of Kent Academic Repository.",
    href: "https://kar.kent.ac.uk/111781/",
  },
];

export default function PerformancePage() {
  return (
    <div className="site-shell performance-profile-page">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader
        navLabel="Profile navigation"
        navigation={[
          { href: "/", label: "Coaching" },
          { href: "#timeline", label: "Timeline" },
          { href: "#results", label: "Results" },
          { href: "#research", label: "Research" },
          { href: "/aaron-hudson-tyreman", label: "Psychology" },
        ]}
      />

      <main id="main-content">
        <section className="profile-page-hero" id="top">
          <div className="profile-page-copy">
            <p className="eyebrow"><span className="status-dot" aria-hidden="true" />Performance profile</p>
            <h1>Science, research and competition—<span>one continuous practice.</span></h1>
            <p>Dr Christopher Fennell is a human performance scientist, physiologist, coach and endurance athlete. This page brings together the complete timeline, competition record and published research behind Science In Performance.</p>
            <div className="hero-actions"><a className="button button-primary" href="#timeline">Explore the timeline</a><Link className="button button-secondary" href="/">View coaching programmes</Link></div>
          </div>
          <figure className="profile-page-media"><img src="/images/profile-interview.webp" alt="Dr Christopher Fennell discussing human performance science" loading="eager" /><figcaption><span>Human Performance Scientist</span><small>Research · Coaching · Competition</small></figcaption></figure>
        </section>

        <section className="credibility-strip" aria-label="Experience and performance highlights">{profileProof.map((point) => <div key={point.label}><strong>{point.value}</strong><span>{point.label}</span></div>)}</section>

        <section className="timeline-section section-pad" id="timeline">
          <div className="timeline-intro"><p className="section-kicker light">Career &amp; performance timeline</p><h2>Built across science, coaching and competition.</h2><p>A career shaped by asking the same question in the laboratory and on the start line: what will meaningfully improve performance?</p></div>
          <div className="timeline-list">
            {timeline.map((item) => (
              <article className="timeline-item" key={`${item.period}-${item.title}`}>
                <div className="timeline-copy"><span>{item.period}</span><h3>{item.title}</h3><p>{item.text}</p></div>
                {item.image ? <figure><img src={item.image} alt={item.alt ?? ""} loading="lazy" /><figcaption>{item.label}</figcaption></figure> : null}
              </article>
            ))}
          </div>
          <div className="timeline-feature-grid" aria-label="Pho3nix Sub7 pacemaker project gallery">
            <figure><img src="/images/sub7-pacemaker-profile.webp" alt="Chris Fennell named as pacemaker for Kristian Blummenfelt" loading="lazy" /><figcaption>Selected pacemaker · Team Kristian</figcaption></figure>
            <figure><img src="/images/sub7-pacemaker-squad.webp" alt="Pho3nix Sub7 cycling pacemaker squad riding together" loading="lazy" /><figcaption>World-record project · Pacemaker squad</figcaption></figure>
            <figure><img src="/images/sub7-team-time-trial.webp" alt="Pho3nix Sub7 cycling pacemakers in team time-trial formation" loading="lazy" /><figcaption>Team execution · Sub7</figcaption></figure>
          </div>
        </section>

        <section className="results-section section-pad" id="results">
          <div className="section-heading"><div><p className="section-kicker">Performance record</p><h2>Experience earned under pressure.</h2></div><p>Competition does not replace scientific expertise. It adds context, empathy and a practical understanding of execution when outcomes matter.</p></div>
          <div className="results-gallery">
            <figure className="result-image"><img src="/images/northumbrian-finish.webp" alt="Dr Christopher Fennell crossing the Northumbrian middle-distance finish line" loading="lazy" /><figcaption>British Middle Distance Championship · Northumbrian</figcaption></figure>
            <figure className="result-image"><img src="/images/outlaw-holkham-finish.webp" alt="Dr Christopher Fennell finishing Outlaw Holkham 70.3" loading="lazy" /><figcaption>Outlaw Holkham 70.3 · 1st age group</figcaption></figure>
            <figure className="result-image"><img src="/images/triathlon-bike-action-2026.webp" alt="Dr Christopher Fennell cycling during long-course triathlon competition" loading="lazy" /><figcaption>Long-course triathlon · Bike</figcaption></figure>
            <figure className="result-image"><img src="/images/triathlon-run-action-2026.webp" alt="Dr Christopher Fennell running during long-course triathlon competition" loading="lazy" /><figcaption>Long-course triathlon · Run</figcaption></figure>
            <figure className="result-image"><img src="/images/swansea-award.webp" alt="Dr Christopher Fennell holding his Ironman 70.3 Swansea award" loading="lazy" /><figcaption>Ironman 70.3 Swansea · 3rd overall · 1st age group</figcaption></figure>
          </div>
          <div className="record-section">
            <div className="record-title"><p className="section-kicker">Triathlon race record</p><h3>Complete results</h3></div>
            <div className="race-table" role="table" aria-label="Triathlon results">
              <div className="race-row race-header" role="row"><span role="columnheader">Year</span><span role="columnheader">Event</span><span role="columnheader">Overall</span><span role="columnheader">Age group</span><span role="columnheader">Time</span></div>
              {triathlonResults.map((result) => <div className="race-row" role="row" key={`${result.year}-${result.event}`}><span role="cell">{result.year}</span><span role="cell"><strong>{result.event}</strong>{result.note ? <small>{result.note}</small> : null}</span><span role="cell" data-label="Overall">{result.overall}</span><span role="cell" data-label="Age group">{result.ageGroup}</span><span role="cell" data-label="Time">{result.time}</span></div>)}
            </div>
          </div>
          <div className="results-columns">
            <section className="record-section" aria-labelledby="cycling-record-heading"><div className="record-title"><p className="section-kicker">Cycling</p><h3 id="cycling-record-heading">Championship record</h3></div><div className="cycling-record">{cyclingRecord.map(([value, label, period]) => <article key={label}><strong>{value}</strong><div><span>{label}</span><small>{period}</small></div></article>)}</div></section>
            <section className="record-section" aria-labelledby="personal-bests-heading"><div className="record-title"><p className="section-kicker">Benchmarks</p><h3 id="personal-bests-heading">Personal bests</h3></div><div className="personal-bests" aria-label="Personal best performances">{personalBests.map(([event, time]) => <div key={event}><span>{event}</span><strong>{time}</strong></div>)}</div></section>
          </div>
          <aside className="upcoming-events" aria-label="Upcoming events"><div><span>Next</span><strong>Ironman Wales</strong><small>13 September 2026</small></div><div><span>World Championship</span><strong>T100 Qatar</strong><small>12 December 2026</small></div></aside>
        </section>

        <section className="research-section section-pad" id="research">
          <div className="research-intro"><p className="section-kicker light">Complete research archive</p><h2>All publications, available in one place.</h2><p>Nine research articles and preprints across neuromuscular physiology, anti-doping, exercise prescription, ageing, cycling aerodynamics and wearable respiratory monitoring. Select any title to open the paper.</p></div>
          <div className="research-resources" aria-label="Research profiles and doctoral thesis">
            {researchResources.map((resource) => (
              <a href={resource.href} target="_blank" rel="noreferrer" key={resource.href}>
                <span>{resource.label}</span>
                <h3>{resource.title}</h3>
                <p>{resource.text}</p>
                <i aria-hidden="true">↗</i>
              </a>
            ))}
          </div>
          <div className="publication-list">{publications.map((publication) => <a href={publication.href} target="_blank" rel="noreferrer" key={publication.href}><span>{publication.year}</span><div><h3>{publication.title}</h3><p>{publication.journal}</p></div><i aria-hidden="true">↗</i></a>)}</div>
        </section>

        <section className="contact-section profile-contact"><div><p className="section-kicker light">Science into practice</p><h2>Apply this experience to your own performance.</h2><p>Return to the coaching page to compare programmes or start a short coaching application.</p></div><Link className="button button-light" href="/#programmes">View coaching programmes<span aria-hidden="true">↗</span></Link></section>
      </main>

      <footer className="site-footer">
        <Link className="brand footer-brand" href="/"><span className="brand-mark">SIP</span><span className="brand-text"><strong>Science In Performance</strong><span>Dr Christopher Fennell</span></span></Link>
        <p>Research, competition and coaching experience brought together to improve real-world performance decisions.</p>
        <nav aria-label="Footer navigation"><Link href="/">Coaching</Link><a href="#timeline">Timeline</a><a href="#results">Results</a><a href="#research">Research</a><a href="/aaron-hudson-tyreman">Performance psychology</a></nav>
        <div className="social-links" aria-label="Social media"><a href="https://www.instagram.com/drchrisfennell95/" target="_blank" rel="noreferrer">Instagram ↗</a><a href="https://uk.linkedin.com/in/chris-fennell-671527328" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://linktr.ee/Chris_Fennell" target="_blank" rel="noreferrer">Linktree ↗</a></div>
        <span>© 2026 Science In Performance</span>
      </footer>
    </div>
  );
}
