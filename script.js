(() => {
  "use strict";
  const $ = (s, root = document) => root.querySelector(s);
  const menu = $(".menu-toggle"), nav = $("#nav-links");
  if (menu && nav) {
    menu.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menu.setAttribute("aria-expanded", String(open));
      menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
      nav.classList.remove("open"); menu.setAttribute("aria-expanded", "false");
    }));
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open"); menu.setAttribute("aria-expanded", "false"); menu.focus();
      }
    });
  }
  const year = $("#year"); if (year) year.textContent = new Date().getFullYear();

  const reveal = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const io = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("visible"); io.unobserve(entry.target); }
    }), {threshold:.12, rootMargin:"0px 0px -30px 0px"});
    reveal.forEach(el => io.observe(el));
  } else reveal.forEach(el => el.classList.add("visible"));

  const back = $(".back-top");
  if (back) {
    const update = () => back.classList.toggle("show", scrollY > 500);
    addEventListener("scroll", update, {passive:true}); update();
    back.addEventListener("click", () => scrollTo({top:0,behavior:"smooth"}));
  }

  const form = $("#contact-form");
  if (!form) return;
  const fields = {
    firstName: v => v.trim() ? "" : "Please enter your first name.",
    lastName: v => v.trim() ? "" : "Please enter your last name.",
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "" : "Enter a valid business email address.",
    company: v => v.trim().length >= 2 ? "" : "Please enter your company name.",
    phone: v => /^[0-9\s().-]{7,20}$/.test(v.trim()) ? "" : "Enter a valid mobile number.",
    subject: v => v.trim().length >= 2 ? "" : "Please enter a subject.",
    message: v => v.trim().length >= 10 ? "" : "Please provide at least 10 characters."
  };
  const message = $("#message"), count = $("#char-count");
  if (message && count) message.addEventListener("input", () => count.textContent = `${message.value.length.toLocaleString()} / 5,000`);
  function showError(input, text) {
    const field = input.closest(".field"); field.classList.toggle("invalid", !!text);
    $(".error", field).textContent = text; input.setAttribute("aria-invalid", String(!!text));
  }
  Object.entries(fields).forEach(([name, validate]) => {
    const input = form.elements[name];
    input.addEventListener("blur", () => showError(input, validate(input.value)));
    input.addEventListener("input", () => { if (input.closest(".field").classList.contains("invalid")) showError(input, validate(input.value)); });
  });
  form.addEventListener("submit", async event => {
    event.preventDefault();
    let firstBad = null;
    Object.entries(fields).forEach(([name, validate]) => {
      const input = form.elements[name], error = validate(input.value); showError(input, error);
      if (error && !firstBad) firstBad = input;
    });
    const consent = $("#privacyConsent"), consentError = $("#consent-error");
    consentError.textContent = consent.checked ? "" : "Please acknowledge the Privacy Policy before submitting.";
    if (!consent.checked && !firstBad) firstBad = consent;
    if (firstBad) { firstBad.focus(); $("#form-status").textContent = "Please review the highlighted fields."; return; }

    // Demo only: connect a secure backend/API before publishing. This does not transmit or store form data.
    const button = $(".submit-button"), label = $(".button-text", button);
    button.disabled = true; label.textContent = "Checking...";
    await new Promise(resolve => setTimeout(resolve, 400));
    $("#reference-number").textContent = "TR-" + new Date().toISOString().slice(0,10).replaceAll("-","") + "-" + Math.random().toString(36).slice(2,7).toUpperCase();
    $("#success-copy").textContent = "Your form passed browser validation. This is a local demonstration only: no message has been sent to Transparencyy because a secure backend has not yet been connected.";
    form.hidden = true; $("#success-panel").hidden = false;
    button.disabled = false; label.textContent = "Send Message";
  });
})();