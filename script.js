// FrameCast site config - edit these before you deploy.
var FRAMECAST_LINKS = {
  trial: "https://xentros.gumroad.com/l/FrameCast", // free Trial download page (Gumroad)
  pro: "https://kreato.co.in/xentro-studios/efddd079-90c5-444e-90ea-6029fd51022b", // PRO purchase page (Kreato)
  proPrice: "PRO",                         // shown on the PRO card, e.g. "$19" or "₹999"
  // Tutorial video - a Google Drive share link or a YouTube link. Leave "" to show "coming soon".
  tutorial: "https://drive.google.com/file/d/1gV4N8epmPU5DpkSsQ0LZbloYrgctmQaS/view",
  // The tutorial as an MP4 file uploaded next to index.html (720p, under GitHub's 25 MB
  // upload limit). It plays in the browser's own clean video player; if it is missing,
  // the "tutorial" link above is used instead. Google Drive links cannot go here: Google
  // blocks websites from playing Drive files in their own video player.
  tutorialFile: ""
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
  // A YouTube link (any form: watch?v=, youtu.be/, /shorts/, /embed/) plays in YouTube's
  // player, which starts on the first tap and stays clean on phones. A Google Drive link
  // plays in Drive's player.
  var url = FRAMECAST_LINKS.tutorial || "";
  var yt = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/);
  var drive = url.match(/drive\.google\.com\/file\/d\/([\w-]+)/);
  if (yt) url = "https://www.youtube-nocookie.com/embed/" + yt[1] + "?autoplay=1&playsinline=1&rel=0&modestbranding=1";
  else if (drive) url = "https://drive.google.com/file/d/" + drive[1] + "/preview";
  var poster = document.getElementById("videoPoster");
  var box = document.getElementById("videoBox");
  var scaler = null;
  function fitVideo() {
    if (!scaler || !box) return;
    var w = box.clientWidth, h = box.clientHeight;
    if (!w || !h) return;
    var tw = yt ? w : Math.max(w, 720), k = w / tw;
    scaler.style.width = tw + "px";
    scaler.style.height = Math.round(h / k) + "px";
    scaler.style.transform = "scale(" + k + ")";
  }
  // a direct MP4 link plays in the browser's own video player (Drive links are skipped)
  var fileSrc = FRAMECAST_LINKS.tutorialFile || "";
  if (/drive\.google\.com|drive\.usercontent/.test(fileSrc)) fileSrc = "";
  function playFile() {
    var v = document.createElement("video");
    v.className = "video-native";
    v.src = fileSrc;
    v.poster = "tutorial-thumb.webp";
    v.controls = true;
    v.preload = "auto";
    v.setAttribute("playsinline", "");
    v.setAttribute("controlsList", "nodownload");
    v.addEventListener("error", function () { fileSrc = ""; playEmbed(); });
    box.innerHTML = "";
    box.appendChild(v);
    var p = v.play();
    if (p && p.catch) p.catch(function () {});
  }
  if (!url && !fileSrc && poster) poster.classList.add("soon");
  if (poster) poster.addEventListener("click", function () {
    if (!box) return;
    if (fileSrc) playFile(); else if (url) playEmbed();
  });
  function playEmbed() {
    if (!url) return;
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
    if (isPhone()) goFullscreen();
  }

  // Phones: play full screen (landscape on Android). Drive's touch player is made for a
  // full screen, so its controls look normal there. iPhones cannot put a page element
  // full screen, so they keep the in-page player.
  function isPhone() {
    return !!(window.matchMedia && window.matchMedia("(pointer: coarse) and (max-width: 900px)").matches);
  }
  function goFullscreen() {
    var req = box.requestFullscreen || box.webkitRequestFullscreen;
    if (!req) return;
    try {
      var p = req.call(box);
      var lock = function () {
        try {
          if (screen.orientation && screen.orientation.lock) screen.orientation.lock("landscape").catch(function () {});
        } catch (e) {}
      };
      if (p && p.then) p.then(lock, function () {}); else lock();
    } catch (e) {}
  }
  function onFullscreenChange() {
    if (!(document.fullscreenElement || document.webkitFullscreenElement)) {
      try { if (screen.orientation && screen.orientation.unlock) screen.orientation.unlock(); } catch (e) {}
    }
    setTimeout(fitVideo, 60);
  }
  document.addEventListener("fullscreenchange", onFullscreenChange);
  document.addEventListener("webkitfullscreenchange", onFullscreenChange);
  window.addEventListener("resize", fitVideo);
})();
