// Mobile menu: keep its visible state in sync with the accessible button state.
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Open menu" : "Close menu");
    navigation.classList.toggle("is-open", !isOpen);
    document.body.classList.toggle("menu-open", !isOpen);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open menu");
      navigation.classList.remove("is-open");
      document.body.classList.remove("menu-open");
    }
  });
}

// Highlight the current page in the shared navigation.
const currentPage = window.location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".main-nav a").forEach((link) => {
  if (link.getAttribute("href") === currentPage) {
    link.setAttribute("aria-current", "page");
  }
});

// Keep the copyright year current without editing each HTML page annually.
document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

// Reveal sections as visitors scroll; keep all content visible on older browsers.
const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

// EmailJS public configuration; the public key is intended for browser use.
const EMAILJS_SERVICE_ID = "service_5h8c1av";
const EMAILJS_TEMPLATE_ID = "template_jhqsiva";
const EMAILJS_PUBLIC_KEY = typeof window.EMAILJS_PUBLIC_KEY === "string"
  ? window.EMAILJS_PUBLIC_KEY.trim()
  : "";
const EMAILJS_PUBLIC_KEY_PLACEHOLDER = "PASTE_YOUR_EMAILJS_PUBLIC_KEY_HERE";
const EMAILJS_SEND_URL = "https://api.emailjs.com/api/v1.0/email/send";

document.querySelectorAll("[data-contact-form]").forEach((contactForm) => {
  const plan = new URLSearchParams(window.location.search).get("plan");
  const serviceSelect = contactForm.elements.namedItem("service");
  const submitButton = contactForm.querySelector('button[type="submit"]');
  const submitLabel = submitButton?.querySelector("[data-submit-label]");
  const defaultSubmitLabel = submitLabel?.textContent;
  const status = contactForm.querySelector(".form-status");

  const updateStatus = (message, state) => {
    if (!status) return;
    status.textContent = message;
    status.dataset.state = state;
  };

  const setSubmitting = (isSubmitting) => {
    if (submitButton) {
      submitButton.disabled = isSubmitting;
      submitButton.setAttribute("aria-busy", String(isSubmitting));
    }
    if (submitLabel) {
      submitLabel.textContent = isSubmitting ? "Sending…" : defaultSubmitLabel;
    }
  };

  if (plan && serviceSelect) {
    const message = contactForm.elements.namedItem("message");
    if (message) message.value = `I'm interested in the ${plan} package. `;
  }

  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    if (window.location.protocol === "file:") {
      updateStatus("Open this page from your website or a local web server before sending. EmailJS cannot send from a file:// page.", "error");
      return;
    }

    if (!EMAILJS_PUBLIC_KEY || EMAILJS_PUBLIC_KEY === EMAILJS_PUBLIC_KEY_PLACEHOLDER) {
      console.error("EmailJS Public Key is not configured. Add it in emailjs-config.js.");
      updateStatus("EmailJS is not configured yet. Add the Public Key in emailjs-config.js.", "error");
      return;
    }

    const formData = new FormData(contactForm);
    const email = String(formData.get("email") || "").trim();
    const templateParams = {
      name: String(formData.get("name") || "").trim(),
      email,
      title: String(formData.get("subject") || formData.get("service") || "Website enquiry").trim(),
      message: String(formData.get("message") || "").trim(),
      time: new Date().toISOString(),
    };

    setSubmitting(true);
    updateStatus("Sending your enquiry…", "sending");

    try {
      const response = await fetch(EMAILJS_SEND_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: EMAILJS_SERVICE_ID,
          template_id: EMAILJS_TEMPLATE_ID,
          user_id: EMAILJS_PUBLIC_KEY,
          template_params: templateParams,
        }),
      });

      if (!response.ok) {
        const errorDetails = await response.text();
        const valuesToRedact = [
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          EMAILJS_PUBLIC_KEY,
          ...Object.values(templateParams),
        ].filter(Boolean);
        const safeErrorDetails = valuesToRedact.reduce(
          (details, value) => details.split(value).join("[redacted]"),
          errorDetails,
        );
        console.error("EmailJS rejected the contact form submission.", {
          status: response.status,
          text: safeErrorDetails,
        });
        const message = response.status === 401 || response.status === 403
          ? "EmailJS blocked this request. Check the public key and allow this website’s domain in EmailJS."
          : response.status === 400 || response.status === 404
            ? "EmailJS rejected the request. Check the service ID, template ID, and required template fields."
            : response.status === 422
              ? "EmailJS could not deliver the message. Check the recipient address and connected email service in your template."
                : response.status === 429
                  ? "Too many enquiries were sent. Please wait a moment and try again."
                  : "We couldn’t send your enquiry. Please try again or email tech@team.remoteghar.com.";
        updateStatus(message, "error");
        return;
      }

      contactForm.reset();
      updateStatus("Thanks! Your enquiry was sent. We’ll be in touch.", "success");
    } catch (error) {
      console.error("Unable to submit the contact form to EmailJS.", error);
      updateStatus("We couldn’t reach the email service. Please try again or email tech@team.remoteghar.com.", "error");
    } finally {
      setSubmitting(false);
    }
  });
});
