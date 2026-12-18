/* Contact form -> Formspree (replaces Adobe Portfolio's built-in form backend).
   1. Create a form at https://formspree.io and copy its ID (the part after /f/).
   2. Paste it below. */
(function () {
  var FORMSPREE_ID = "YOUR_FORM_ID";
  var ENDPOINT = "https://formspree.io/f/" + FORMSPREE_ID;

  document.addEventListener("click", function (e) {
    var btn = e.target.closest && e.target.closest(".js-project-module-form .js-submit");
    if (!btn) return;
    // Stop Adobe's original handler from posting to /site/forms/...
    e.stopImmediatePropagation();
    e.preventDefault();

    var wrap = btn.closest(".js-project-module-form");
    var form = wrap.querySelector("form");
    var text = btn.querySelector(".js-submit-text");
    if (btn.dataset.busy) return;

    // validation (same rules as the original: all required, email must look valid)
    var ok = true;
    form.querySelectorAll(".form-input").forEach(function (row) {
      var field = row.querySelector("input,textarea");
      var v = field.value.trim();
      var msg = "";
      if (!v) msg = "This field is required";
      else if (field.name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) msg = "This field must be a valid email address";
      var old = row.querySelector(".form-error");
      if (old) old.remove();
      row.classList.toggle("error", !!msg);
      if (msg) {
        ok = false;
        var d = document.createElement("div");
        d.className = "js-form-error form-error";
        d.textContent = msg;
        field.after(d);
      }
    });
    if (!ok) return;

    btn.dataset.busy = "1";
    var label = text.textContent;
    text.textContent = "Sending...";
    var body = {
      name: form.elements.field1.value.trim(),
      email: form.elements.email.value.trim(),
      message: form.elements.field2.value.trim()
    };
    fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body)
    }).then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      wrap.classList.add("sent");
    }).catch(function () {
      var rows = form.querySelectorAll(".form-input"); var row = rows[rows.length - 1];
      var d = document.createElement("div");
      d.className = "js-form-error form-error";
      d.textContent = "Sorry, something went wrong. Please email me directly.";
      row.appendChild(d);
    }).then(function () {
      delete btn.dataset.busy;
      text.textContent = label;
    });
  }, true);
})();
