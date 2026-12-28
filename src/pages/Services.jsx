import { Link } from "react-router-dom";

const services = [
  { id: "web", number: "01", label: "OUR CORE SPECIALTY", title: "Website Design & Development", tagline: "Website design & development that works hard for your business.", text: "We create responsive, accessible websites that tell your story clearly and make it easy for customers to take the next step.", items: ["Custom design and development", "Responsive, mobile-first layouts", "Search-friendly foundations", "Content management and handover"], featured: true },
  { id: "commerce", number: "02", label: "E-COMMERCE", title: "Make buying from you a pleasure.", text: "Thoughtful online shopping experiences that help customers discover your products, trust your brand and check out with ease.", items: ["Store design and setup", "Product and collection structure", "Secure payment integration", "Mobile-friendly shopping journeys"] },
  { id: "brand", number: "03", label: "BRANDING & DIGITAL GROWTH", title: "Be seen. Be remembered.", text: "Build a consistent brand presence and reach the right people with clear creative and considered digital marketing support.", items: ["Logo and visual identity", "Social media creative", "Digital marketing campaigns", "Content and brand direction"] },
  { id: "systems", number: "04", label: "CUSTOM DIGITAL SOLUTIONS", title: "Make the complicated feel simple.", text: "When off-the-shelf doesn’t fit, we can help shape tools and digital experiences around the way your team actually works.", items: ["Business websites and portals", "CRM and workflow planning", "Application development", "Integration and ongoing support"] },
];

export default function Services() {
  return (
    <>
      <section className="page-hero section-wrap">
        <p className="eyebrow reveal">WHAT WE DO</p>
        <h1 className="reveal">Digital solutions<br />for <span className="text-gradient">real momentum.</span></h1>
        <p className="page-intro reveal">The right mix of creativity, technology and thoughtful detail to help your business move forward.</p>
      </section>
      <section className="section-wrap service-detail-list">
        {services.map((service) => (
          <article id={service.id} className={`service-detail reveal ${service.featured ? "service-detail-featured" : ""}`} key={service.id}>
            <div className="detail-index">{service.number}</div>
            <div className="detail-copy">
              <p className="eyebrow">{service.featured && <span className="specialty-label">OUR CORE SPECIALTY</span>}{!service.featured && service.label}</p>
              <h2>{service.title}</h2>
              {service.tagline && <p className="service-tagline">{service.tagline}</p>}
              <p>{service.text}</p>
              <ul className="check-list">{service.items.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
            <div className={`detail-visual visual-${service.id}`}>
              <div className="mini-window"><div className="mini-window-top"><i></i><i></i><i></i></div><div className="mini-window-body"><span></span><b></b><small></small><div></div></div></div>
              <span className="visual-caption">BUILT AROUND YOU</span>
            </div>
          </article>
        ))}
      </section>
      <section className="cta-band section-wrap reveal"><div><p className="eyebrow">NOT SURE WHAT YOU NEED?</p><h2>Let’s figure it out together.</h2><p>Share your goals and we’ll help you find a smart starting point.</p></div><Link className="button button-dark" to="/contact">Start a conversation <span>↗</span></Link></section>
    </>
  );
}
