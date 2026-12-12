// FrameCast site config - edit these before you deploy.
var FRAMECAST_LINKS = {
  trial: "https://xentros.gumroad.com/l/FrameCast", // free Trial download page (Gumroad)
  pro: "https://kreato.co.in/xentro-studios/efddd079-90c5-444e-90ea-6029fd51022b", // PRO purchase page (Kreato)
  proPrice: "PRO",                         // shown on the PRO card, e.g. "$19" or "₹999"
  // Tutorial video: paste a Google Drive "preview" link (https://drive.google.com/file/d/ID/preview)
  // or a YouTube embed link (https://www.youtube.com/embed/ID). Leave "" to show "coming soon".
  tutorial: ""
};

(function () {
  var t = document.getElementById("trialLink");
  var p = document.getElementById("proLink");
  var price = document.getElementById("proPrice");
  if (t) t.href = FRAMECAST_LINKS.trial;
  if (p) p.href = FRAMECAST_LINKS.pro;
  if (price) price.textContent = FRAMECAST_LINKS.proPrice;

  // every link to another site opens in a new tab
  var links = document.querySelectorAll("a[href^=\"http\"]");
  for (var i = 0; i < links.length; i++) { links[i].target = "_blank"; links[i].rel = "noopener noreferrer"; }

  // ---------- light / dark theme (remembered on this device)
  var root = document.documentElement;
  var toggle = document.getElementById("themeToggle");
  var meta = document.querySelector('meta[name="theme-color"]');
  function syncMeta() { if (meta) meta.setAttribute("content", root.classList.contains("light") ? "#f6f5fb" : "#0b0914"); }
  syncMeta();
  // (the toggle button itself is handled by xsToggleTheme() in index.html)

  // ---------- tutorial video (click to play)
  var url = FRAMECAST_LINKS.tutorial;
  var poster = document.getElementById("videoPoster");
  var box = document.getElementById("videoBox");
  var note = document.getElementById("videoNote");
  var link = document.getElementById("videoLink");
  if (url) {
    if (note) note.textContent = "Watch the setup & workflow walkthrough";
    if (link) { link.href = url.replace("/preview", "/view").replace("/embed/", "/watch?v="); link.hidden = false; }
  } else if (poster) {
    poster.classList.add("soon");
  }
  if (poster) poster.addEventListener("click", function () {
    if (!url || !box) return;
    var f = document.createElement("iframe");
    f.src = url + (url.indexOf("youtube") >= 0 ? (url.indexOf("?") >= 0 ? "&" : "?") + "autoplay=1" : "");
    f.title = "FrameCast setup & workflow tutorial";
    f.allow = "autoplay; fullscreen; encrypted-media; picture-in-picture";
    f.setAttribute("allowfullscreen", "");
    box.innerHTML = "";
    box.appendChild(f);
  });
})();
