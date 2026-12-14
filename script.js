// FrameCast site config - edit these before you deploy.
var FRAMECAST_LINKS = {
  trial: "https://xentros.gumroad.com/l/FrameCast", // free Trial download page (Gumroad)
  pro: "https://kreato.co.in/xentro-studios/efddd079-90c5-444e-90ea-6029fd51022b", // PRO purchase page (Kreato)
  proPrice: "PRO",                         // shown on the PRO card, e.g. "$19" or "₹999"
  // Tutorial video: paste a Google Drive "preview" link (https://drive.google.com/file/d/ID/preview)
  // or a YouTube embed link (https://www.youtube.com/embed/ID). Leave "" to show "coming soon".
  tutorial: "https://drive.google.com/file/d/1gV4N8epmPU5DpkSsQ0LZbloYrgctmQaS/preview"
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
  // Drive switches to a cramped mobile player in small frames, so the player is drawn
  // at least 720px wide and scaled down to fit the box.
  var url = FRAMECAST_LINKS.tutorial;
  var poster = document.getElementById("videoPoster");
  var box = document.getElementById("videoBox");
  var scaler = null;
  function fitVideo() {
    if (!scaler || !box) return;
    var w = box.clientWidth, h = box.clientHeight;
    if (!w || !h) return;
    var tw = Math.max(w, 720), k = w / tw;
    scaler.style.width = tw + "px";
    scaler.style.height = Math.round(h / k) + "px";
    scaler.style.transform = "scale(" + k + ")";
  }
  if (!url && poster) poster.classList.add("soon");
  if (poster) poster.addEventListener("click", function () {
    if (!url || !box) return;
    // phones: inside a page, Drive only offers its touch player (big buttons over a dimmed
    // picture), so open the video in Drive's own full-screen player instead
    if (window.matchMedia && window.matchMedia("(max-width: 760px)").matches) {
      window.open(url.replace("/preview", "/view"), "_blank", "noopener");
      return;
    }
    scaler = document.createElement("div");
    scaler.className = "video-scaler";
    var f = document.createElement("iframe");
    f.src = url;
    f.title = "FrameCast setup & workflow tutorial";
    f.allow = "autoplay; fullscreen; encrypted-media; picture-in-picture";
    f.setAttribute("allowfullscreen", "");
    scaler.appendChild(f);
    box.innerHTML = "";
    box.appendChild(scaler);
    fitVideo();
  });
  window.addEventListener("resize", fitVideo);
})();
