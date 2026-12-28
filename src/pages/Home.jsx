import { Link } from "react-router-dom";
import ContactForm from "../components/ContactForm";

export default function Home() {
  return (
    <>
      <section className="hero section-wrap">
        <div className="hero-copy reveal">
          <p className="eyebrow"><span className="eyebrow-dot"></span> Your digital growth partner</p>
          <h1>Make your next move <span className="text-gradient">digital.</span></h1>
          <p className="hero-intro">We turn ambitious ideas into clear, confident digital experiences—built to help your business grow.</p>
          <div className="button-row">
            <Link className="button button-primary" to="/contact">Start a project <span>↗</span></Link>
            <Link className="text-link" to="/services">Explore what we do <span>→</span></Link>
          </div>
          <div className="hero-proof"><div className="avatar-stack" aria-hidden="true"><i>R</i><i>G</i><i>T</i></div><p><strong>Good ideas deserve great execution.</strong><br />Let’s build something that works.</p></div>
        </div>
        <div className="hero-art reveal" role="img" aria-label="Illustration of a website being designed">
          <div className="art-orbit orbit-one"></div><div className="art-orbit orbit-two"></div>
          <div className="float-tag tag-top"><span className="tag-icon">✳</span> Thoughtful by design</div>
          <div className="browser-card">
            <div className="browser-bar"><div className="browser-dots"><i></i><i></i><i></i></div><span>yourbrand.in</span><b>↗</b></div>
            <div className="browser-content">
              <div className="browser-copy"><span className="browser-kicker">A NEW KIND OF GOOD</span><strong>Built for<br /><em>what’s next.</em></strong><div className="browser-line"></div><div className="browser-cta">Explore more&nbsp; →</div></div>
              <div className="browser-shape"><div className="shape-sun"></div><div className="shape-leaf leaf-a"></div><div className="shape-leaf leaf-b"></div><div className="shape-stem"></div></div>
            </div>
            <div className="browser-foot"><span>01 — 04</span><div></div><span>SCROLL TO EXPLORE ↓</span></div>
          </div>
          <div className="float-tag tag-bottom"><span className="checkmark">✓</span> Made for your goals</div>
          <span className="art-spark spark-one">✳</span><span className="art-spark spark-two">✦</span>
        </div>
      </section>

      <section className="trust-strip section-wrap reveal">
        <div className="trust-viewport"><div className="trust-track">
          {[0, 1].map((group) => (
            <div className="trust-group" key={group} aria-hidden={group === 1 ? "true" : undefined}>
              <span>Small team. Big-picture thinking.</span><span>Designed around your business.</span><span>Built to grow with you.</span>
            </div>
          ))}
        </div></div>
      </section>

      <section className="section-wrap section-block">
        <div className="section-heading reveal"><div><p className="eyebrow">WHAT WE MAKE</p><h2>Everything your next<br />chapter needs.</h2></div><p className="section-aside">From your first website to a complete digital ecosystem, we bring strategy, design and technology together.</p></div>
        <div className="service-grid">
          <Link className="service-card service-card-featured reveal" to="/services#web"><span className="card-number">01 / OUR CORE SPECIALTY</span><span className="service-icon icon-blue">↗</span><h3>Website Design &amp; Development</h3><p>Custom, responsive websites designed to tell your story and turn visitors into customers.</p><span className="card-arrow">Explore service&nbsp; ↗</span></Link>
          <Link className="service-card reveal" to="/services#commerce"><span className="card-number">02 / COMMERCE</span><span className="service-icon icon-peach">◈</span><h3>E-commerce, made easy</h3><p>Online stores designed to make browsing simple and buying feel effortless.</p><span className="card-arrow">Explore service&nbsp; ↗</span></Link>
          <Link className="service-card reveal" to="/services#brand"><span className="card-number">03 / BRAND &amp; GROWTH</span><span className="service-icon icon-lime">✳</span><h3>A brand people remember</h3><p>Distinctive identity and digital marketing that help you stand out and stay top of mind.</p><span className="card-arrow">Explore service&nbsp; ↗</span></Link>
        </div>
      </section>

      <section className="feature-band">
        <div className="section-wrap feature-inner">
          <div className="feature-copy reveal"><p className="eyebrow">THE REMOTEGHARTECH DIFFERENCE</p><h2>Good work starts<br />with listening.</h2><p>We get to know your goals, your customers and what makes your business yours. Then we make a plan that fits—no jargon, no one-size-fits-all templates.</p><Link className="button button-dark" to="/about">Get to know us <span>↗</span></Link></div>
          <div className="feature-visual reveal"><div className="feature-note note-one"><span>01</span><div><b>Understand</b><small>Start with your why</small></div></div><div className="feature-note note-two"><span>02</span><div><b>Design</b><small>Make it feel like you</small></div></div><div className="feature-note note-three"><span>03</span><div><b>Build &amp; grow</b><small>Launch with confidence</small></div></div><div className="feature-path"></div><div className="feature-star">✳</div></div>
        </div>
      </section>

      <section className="why-section">
        <div className="why-inner">
          <div className="why-heading reveal"><p className="eyebrow">WHY CHOOSE US?</p><h2>Thoughtful digital work<br />for your next big step.</h2><p>Good design, clear communication and practical technology—brought together around your business.</p></div>
          <div className="why-grid">
            {[
              ["↗", "why-icon-blue", "Made for your goals", "Every project starts with your business, your audience and what success means to you."],
              ["▣", "why-icon-mint", "Responsive by design", "Easy-to-use experiences that work smoothly on phones, tablets and desktops."],
              ["✳", "why-icon-peach", "Creative, not cookie-cutter", "A considered visual style that feels like your business—not another template."],
              ["✓", "why-icon-lime", "Clear scope & costs", "We agree on deliverables, pricing and milestones before work begins."],
              ["◈", "why-icon-lime", "Built with care", "Thoughtful structure and search-friendly foundations give your website a strong start."],
              ["◔", "why-icon-blue", "A real team to talk to", "Get clear updates and speak directly with our team throughout your project."],
            ].map(([icon, iconClass, title, text]) => (
              <article className="why-card reveal" key={title}><span className={`why-icon ${iconClass}`} aria-hidden="true">{icon}</span><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-wrap section-block pricing-preview">
        <div className="section-heading reveal"><div><p className="eyebrow">A GOOD PLACE TO START</p><h2>Thoughtful work.<br />Clear investment.</h2></div><p className="section-aside">Every business is different. Explore starting points, then talk to us about a plan that fits your goals.</p></div>
        <div className="price-cards">
          <article className="price-card reveal"><span className="plan-label">STARTER</span><h3>Launch</h3><p>For a business ready to make its first impression online.</p><Link className="text-link" to="/pricing">Explore packages <span>→</span></Link></article>
          <article className="price-card price-card-featured reveal"><span className="plan-label">MOST FLEXIBLE</span><h3>Grow</h3><p>For teams looking to reach more customers and do more online.</p><Link className="text-link" to="/pricing">Explore packages <span>→</span></Link></article>
          <article className="price-card reveal"><span className="plan-label">MADE FOR YOU</span><h3>Custom</h3><p>For a more ambitious brief, platform or business challenge.</p><Link className="text-link" to="/pricing">Explore packages <span>→</span></Link></article>
        </div>
      </section>

      <section className="home-enquiry" id="project-enquiry">
        <div className="section-wrap enquiry-layout">
          <ContactForm className="enquiry-form reveal" />
          <div className="enquiry-contact reveal">
            <p className="eyebrow"><span className="eyebrow-dot"></span> WE’RE HERE TO HELP</p>
            <h2>Have a question?<br /><span className="text-gradient">Let’s talk.</span></h2>
            <p>Tell us what you’re planning and we’ll help you find a clear next step. Prefer a quick chat? Reach us directly.</p>
            <a className="enquiry-contact-link" href="tel:+917250135815"><span>↗</span><span><small>CALL US</small><b>+91 72501 35815</b></span></a>
            <a className="enquiry-contact-link" href="mailto:tech@team.remoteghar.com"><span>✉</span><span><small>EMAIL US</small><b>tech@team.remoteghar.com</b></span></a>
            <a className="enquiry-contact-link" href="https://wa.me/917250135815" target="_blank" rel="noopener noreferrer"><span>◉</span><span><small>WHATSAPP</small><b>Message our team ↗</b></span></a>
          </div>
        </div>
      </section>
    </>
  );
}
