// TFA Solutions — mother site scripts: mobile nav + contact form.
// The contact form follows the same Apps Script pattern as the TFA
// Performance assessment form (see contact-form/Code.gs and SETUP.md).

// ── Contact form endpoint ──────────────────────────────────────────────────
// TODO (launch step): after deploying contact-form/Code.gs as a web app,
// paste the deployment URL here in place of the placeholder below.
// Until then the form deliberately shows its error panel rather than
// pretending to send.
const CONTACT_FORM_ENDPOINT = "https://script.google.com/macros/s/AKfycbx0yyZovVybcBmotaOQAxxB3mUCMjaE1oKUYxPpmzpy59nLUYqbaKaShBp1XJRDNFcEsQ/exec";

(function () {
  // Mobile nav toggle
  var menuBtn = document.getElementById("menu-btn");
  var navList = document.getElementById("nav-list");
  if (menuBtn && navList) {
    menuBtn.addEventListener("click", function () {
      navList.classList.toggle("open");
    });
    navList.addEventListener("click", function (event) {
      if (event.target.tagName === "A") navList.classList.remove("open");
    });
  }

  // Contact form
  var form = document.getElementById("contact-form");
  if (!form) return;
  var btn = document.getElementById("submit-btn");
  var okPanel = document.getElementById("panel-success");
  var errPanel = document.getElementById("panel-error");

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    okPanel.classList.remove("show");
    errPanel.classList.remove("show");

    if (!CONTACT_FORM_ENDPOINT || CONTACT_FORM_ENDPOINT.indexOf("http") !== 0) {
      // Endpoint not wired yet — fail clearly rather than pretend to send.
      console.warn("Contact form: CONTACT_FORM_ENDPOINT is not set. See contact-form/SETUP.md.");
      errPanel.classList.add("show");
      errPanel.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    btn.disabled = true;
    btn.textContent = "Sending…";

    // Apps Script web apps don't return readable CORS responses to a static
    // page, so this uses no-cors: a resolved promise means the request was
    // sent; the sheet row + notification email are the confirmation of record.
    fetch(CONTACT_FORM_ENDPOINT, {
      method: "POST",
      mode: "no-cors",
      body: new URLSearchParams(new FormData(form))
    }).then(function () {
      form.reset();
      form.style.display = "none";
      okPanel.classList.add("show");
      okPanel.scrollIntoView({ behavior: "smooth", block: "center" });
    }).catch(function () {
      errPanel.classList.add("show");
      errPanel.scrollIntoView({ behavior: "smooth", block: "center" });
    }).finally(function () {
      btn.disabled = false;
      btn.textContent = "Send message";
    });
  });
})();
