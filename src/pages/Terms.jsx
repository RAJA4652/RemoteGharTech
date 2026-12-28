const sections = [
  ["introduction", "Introduction and acceptance", "These Terms & Conditions describe general rules for using this website and making an initial enquiry with RemotegharTech. By accessing or using the website, you agree to follow these terms."],
  ["services", "Services and scope", "RemotegharTech offers website design, e-commerce, branding, digital growth and custom digital solutions. The services and deliverables for a project must be set out in a written agreement."],
  ["inquiries", "Project inquiries", "Enquiries sent through the website, email, phone or WhatsApp are requests to discuss a possible project. They do not create a project agreement or guarantee availability."],
  ["pricing", "Pricing, payments and refunds", "Project fees, taxes, payment milestones and other charges must be stated in the applicable written proposal or agreement."],
  ["timelines", "Timelines and delivery", "Timelines are estimates until agreed in writing. Schedule changes may occur when scope changes or required materials and approvals are delayed."],
  ["responsibilities", "Client responsibilities", "Clients are responsible for accurate information, content, approvals and materials, and must have the rights needed to provide those materials."],
  ["property", "Intellectual property", "Ownership and permitted use of deliverables and third-party assets must be set out in the applicable written project agreement."],
  ["website-use", "Website use", "Use this website lawfully. Do not disrupt its operation, gain unauthorised access, introduce malicious code or misuse contact channels."],
  ["third-parties", "Third-party services", "External providers and linked websites are governed by their own terms and privacy practices. We do not control or guarantee them."],
  ["liability", "Limitation of liability", "Any liability limits or exclusions must be confirmed in a project agreement and applicable law. Nothing here excludes rights that cannot legally be excluded."],
  ["privacy", "Privacy", "Information entered in an enquiry form is sent through EmailJS. Do not submit sensitive information through a general enquiry form."],
  ["changes", "Changes to these terms", "The website terms may be revised and will show a clearly identified effective date. Project changes should be handled in writing."],
  ["contact", "Contact information", "Email: tech@team.remoteghar.com · Phone: +91 72501 35815 · WhatsApp: +91 72501 35815"],
];

export default function Terms() {
  return (
    <>
      <section className="page-hero terms-page-hero section-wrap">
        <p className="eyebrow reveal">INFORMATION</p>
        <h1 className="reveal">Terms &amp;<br /><span className="text-gradient">Conditions</span></h1>
        <p className="page-intro reveal">The terms for using this website and getting started with RemotegharTech.</p>
      </section>
      <section className="terms-layout section-wrap" aria-label="Terms and Conditions">
        <aside className="terms-review-note reveal" role="note"><p className="eyebrow">COMPANY REVIEW REQUIRED</p><p><strong>Draft for review.</strong> Confirm legal details and publishable terms before final use.</p></aside>
        <p className="terms-meta">Last updated: <strong>December 2026</strong></p>
        <nav className="terms-index reveal" aria-label="Terms sections"><h2>On this page</h2><ol>{sections.map(([id, title], index) => <li key={id}><a href={`#${id}`}><span>{String(index + 1).padStart(2, "0")}</span> {title}</a></li>)}</ol></nav>
        <div className="terms-document">
          {sections.map(([id, title], index) => <article className="terms-section reveal" id={id} key={id}><h2><span className="terms-number">{String(index + 1).padStart(2, "0")}</span> {title}</h2><p>{id === "contact" ? "" : ""}{title === "Privacy" ? "Information entered into a website enquiry form is sent through EmailJS so the enquiry can be delivered. The website does not maintain a database of form submissions." : sections[index][2]}</p>{id === "contact" && <ul><li>Email: <a href="mailto:tech@team.remoteghar.com">tech@team.remoteghar.com</a></li><li>Phone: <a href="tel:+917250135815">+91 72501 35815</a></li><li>WhatsApp: <a href="https://wa.me/917250135815" target="_blank" rel="noopener noreferrer">Message our team</a></li></ul>}</article>)}
        </div>
      </section>
    </>
  );
}
