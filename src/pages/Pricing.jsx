import { Link } from "react-router-dom";

const packages = [
  { name: "Launch", index: "01 / GET ONLINE", label: "A focused digital home for your business.", symbol: "symbol-blue", button: "button-outline", items: ["Custom-designed responsive website", "Core pages and contact form layout", "Search-ready page structure", "Launch guidance and handover"] },
  { name: "Grow", index: "02 / READY TO GROW", label: "More ways to reach and serve customers.", symbol: "symbol-lime", button: "button-primary", featured: true, items: ["Everything in Launch", "Expanded page and content structure", "Extra integrations and functionality", "Analytics and growth foundations"] },
  { name: "Custom", index: "03 / BUILT AROUND YOU", label: "For distinct goals and bigger challenges.", symbol: "symbol-peach", button: "button-outline", items: ["Tailored project discovery", "Custom platform or e-commerce scope", "Integrations and specialist features", "Ongoing support options"] },
];

export default function Pricing() {
  return (
    <>
      <section className="page-hero section-wrap">
        <p className="eyebrow reveal">PRICING &amp; PACKAGES</p>
        <h1 className="reveal">A clear start.<br /><span className="text-gradient">A plan that fits.</span></h1>
        <p className="page-intro reveal">Every project has its own goals. Choose a starting point and we’ll shape the details around your business, scope and budget.</p>
      </section>
      <section className="section-wrap pricing-page-grid">
        {packages.map((item) => (
          <article className={`package-card reveal ${item.featured ? "package-featured" : ""}`} key={item.name}>
            <span className="package-index">{item.index}</span>
            <div className="package-title"><div><h2>{item.name}</h2><p>{item.label}</p></div><span className={`package-symbol ${item.symbol}`}>✳</span></div>
            <ul className="check-list">{item.items.map((feature) => <li key={feature}>{feature}</li>)}</ul>
            <Link className={`button ${item.button}`} to={`/contact?plan=${item.name}`}>Ask about {item.name} <span>↗</span></Link>
          </article>
        ))}
      </section>
      <p className="section-wrap package-disclaimer">Package features are starting points, not a fixed checklist. We’ll confirm your project scope, timeline and written estimate before work begins.</p>
      <section className="faq-section"><div className="section-wrap"><div className="section-heading reveal"><div><p className="eyebrow">GOOD QUESTIONS</p><h2>A few things you<br />might be wondering.</h2></div></div><div className="faq-list">
        {[
          ["How much will my project cost?", "It depends on the scope, features and content. Tell us what you need and we’ll provide a clear estimate before starting—no surprise charges."],
          ["How long does a project take?", "Timelines vary by project. After an initial conversation, we’ll share a proposed schedule and agree on milestones together."],
          ["Can you help after launch?", "Yes. We can discuss ongoing updates, maintenance and growth support based on what works best for your team."],
          ["What if I’m not sure what I need?", "That’s completely fine. A first conversation helps us understand your goals and recommend a practical place to begin."],
        ].map(([question, answer]) => <details className="faq-item reveal" key={question}><summary>{question}</summary><p>{answer}</p></details>)}
      </div></div></section>
      <section className="cta-band section-wrap reveal"><div><p className="eyebrow">LET’S FIND YOUR FIT</p><h2>Start with a conversation.</h2><p>We’ll talk through your goals and make the next step clear.</p></div><Link className="button button-dark" to="/contact">Get a project estimate <span>↗</span></Link></section>
    </>
  );
}
