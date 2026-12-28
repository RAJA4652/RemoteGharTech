import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

const serviceId = "service_5h8c1av";
const templateId = "template_jhqsiva";

export default function ContactForm({ className = "" }) {
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState("");
  const [statusState, setStatusState] = useState("");
  const [sending, setSending] = useState(false);
  const plan = searchParams.get("plan");

  useEffect(() => {
    if (plan) {
      const message = document.querySelector("[data-project-message]");
      if (message) message.value = `I'm interested in the ${plan} package. `;
    }
  }, [plan]);

  async function submitForm(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
    if (!publicKey) {
      setStatus("EmailJS is not configured yet. Add the public key to your environment.");
      setStatusState("error");
      return;
    }

    const formData = new FormData(form);
    const params = {
      name: String(formData.get("name") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      title: String(formData.get("subject") || formData.get("service") || "Website enquiry").trim(),
      message: String(formData.get("message") || "").trim(),
      time: new Date().toISOString(),
    };

    setSending(true);
    setStatus("Sending your enquiry…");
    setStatusState("sending");

    try {
      const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: serviceId,
          template_id: templateId,
          user_id: publicKey,
          template_params: params,
        }),
      });

      if (!response.ok) throw new Error(`EmailJS returned ${response.status}`);
      form.reset();
      setStatus("Thanks! Your enquiry was sent. We’ll be in touch.");
      setStatusState("success");
    } catch (error) {
      console.error("Contact form failed", error);
      setStatus("We couldn’t send your enquiry. Please try again or email tech@team.remoteghar.com.");
      setStatusState("error");
    } finally {
      setSending(false);
    }
  }

  return (
    <form className={`contact-form ${className}`} onSubmit={submitForm}>
      <div className="form-intro">
        <span>LET’S BUILD SOMETHING GOOD</span>
        <b>Submit your enquiry</b>
      </div>
      <div className="enquiry-fields">
        <label>Name *<input name="name" autoComplete="name" required placeholder="Your name" /></label>
        <label>Email *<input name="email" type="email" autoComplete="email" required placeholder="you@company.com" /></label>
        <label>Phone<input name="phone" type="tel" autoComplete="tel" placeholder="+91" /></label>
        <label>Subject<input name="subject" placeholder="How can we help?" /></label>
        <label className="enquiry-message">Message *<textarea data-project-message name="message" rows="4" required placeholder="Tell us a little about your project"></textarea></label>
      </div>
      <button className="button button-dark form-submit" type="submit" disabled={sending}>
        <span>{sending ? "Sending…" : "Send your message"}</span><span aria-hidden="true">↗</span>
      </button>
      <p className="form-note">Your enquiry is sent through EmailJS. This website does not store your form data.</p>
      <p className="form-status" role="status" data-state={statusState}>{status}</p>
    </form>
  );
}
