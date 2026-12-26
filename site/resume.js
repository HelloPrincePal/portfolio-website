// Resume page: shows the PDF, plus Copy link, Print and Download.
// Tag links you send as /resume?src=linkedin to see in Analytics and Clarity where visitors came from.
(function () {
  var PDF = "/resume/prince-pal-resume.pdf";
  var TAG = /^[a-z0-9_-]{1,32}$/i;
  var query = new URLSearchParams(location.search);
  var tidy = function (v) { return v && TAG.test(v) ? v.toLowerCase() : undefined; };
  var saved = sessionStorage.getItem("resume_tags");
  var tags = saved ? JSON.parse(saved) : { src: tidy(query.get("src")), from: tidy(query.get("from")) };
  sessionStorage.setItem("resume_tags", JSON.stringify(tags));

  function track(name) {
    if (window.gtag) window.gtag("event", name, tags);
    if (window.clarity) window.clarity("event", name);
  }
  Object.keys(tags).forEach(function (k) { if (tags[k] && window.clarity) window.clarity("set", k, tags[k]); });
  if (!saved) track("resume_view");
  // Keep the address bar clean so a copied address isn't mislabelled
  if (query.has("src") || query.has("from")) history.replaceState(null, "", location.pathname);

  var frame = document.getElementById("pdf");
  if (matchMedia("(min-width: 768px) and (hover: hover)").matches) {
    frame.src = PDF + "#toolbar=0&navpanes=0&view=FitH";
    frame.hidden = false;
  } else {
    document.getElementById("phone").hidden = false;
  }

  document.getElementById("open").addEventListener("click", function () { track("resume_open_pdf"); });
  document.getElementById("download").addEventListener("click", function () { track("resume_download"); });

  document.getElementById("print").addEventListener("click", function () {
    track("resume_print");
    if (frame.hidden) { window.open(PDF, "_blank", "noopener"); return; }
    try { frame.contentWindow.focus(); frame.contentWindow.print(); }
    catch (e) { window.open(PDF, "_blank", "noopener"); }
  });

  var copy = document.getElementById("copy");
  var label = copy.innerHTML;
  copy.addEventListener("click", function () {
    var p = new URLSearchParams({ src: "share" });
    var origin = tags.src && tags.src !== "share" ? tags.src : tags.from;
    if (origin) p.set("from", origin);
    var url = location.origin + "/resume?" + p;
    var done = function () {
      copy.textContent = "Copied ✓";
      setTimeout(function () { copy.innerHTML = label; }, 2000);
    };
    navigator.clipboard.writeText(url).then(done, function () { window.prompt("Copy this link", url); });
    track("resume_copy_link");
  });
})();
