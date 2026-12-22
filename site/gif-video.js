/* Plays the former GIFs as silent looping videos with no controls.
   Videos load only when near the screen and pause when off screen.
   If the browser refuses autoplay (e.g. iPhone Low Power Mode), the original GIF is shown instead. */
(function () {
  function fallback(v) {
    if (!v.parentNode) return;
    var img = document.createElement("img");
    img.src = v.getAttribute("data-gif");
    img.alt = "";
    img.style.cssText = v.style.cssText;
    v.parentNode.replaceChild(img, v);
  }
  function play(v) {
    if (!v.dataset.loaded) {
      v.dataset.loaded = "1";
      v.muted = true;
      v.querySelectorAll("source").forEach(function (s) { s.src = s.getAttribute("data-src"); });
      v.querySelector("source:last-of-type").addEventListener("error", function () { fallback(v); });
      v.load();
    }
    var p = v.play();
    if (p) p.catch(function (e) { if (e.name === "NotAllowedError") fallback(v); });
  }
  var videos = document.querySelectorAll("video.gif-video");
  if (!("IntersectionObserver" in window)) { videos.forEach(play); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) play(e.target);
      else if (e.target.dataset.loaded) e.target.pause();
    });
  }, { rootMargin: "300px 0px" });
  videos.forEach(function (v) { io.observe(v); });
})();
