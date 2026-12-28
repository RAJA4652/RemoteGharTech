import ContactForm from "../components/ContactForm";

export default function Contact() {
  return (
    <>
      <section className="page-hero contact-hero section-wrap">
        <p className="eyebrow reveal">LET’S START SOMETHING GOOD</p>
        <h1 className="reveal">Tell us what’s<br /><span className="text-gradient">on your mind.</span></h1>
        <p className="page-intro reveal">A new idea, a project that needs a fresh start, or just a question? We’re all ears.</p>
      </section>
      <section className="section-wrap contact-layout">
        <div className="contact-info reveal">
          <p className="eyebrow">SAY HELLO</p><h2>We’d love to hear from you.</h2>
          <p>Share a few details and we’ll get back to you. Prefer a quick chat? Call or message us directly.</p>
          <a className="contact-method" href="tel:+917250135815"><span className="method-icon">↗</span><span><small>CALL US</small><b>+91 72501 35815</b></span></a>
          <a className="contact-method" href="mailto:tech@team.remoteghar.com"><span className="method-icon">✉</span><span><small>EMAIL US</small><b>tech@team.remoteghar.com</b></span></a>
          <a className="contact-method" href="https://wa.me/917250135815" target="_blank" rel="noopener noreferrer"><span className="method-icon">◉</span><span><small>WHATSAPP</small><b>Message our team ↗</b></span></a>
        </div>
        <ContactForm className="reveal" />
      </section>
    </>
  );
}
