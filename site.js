// Emberstones Games: mobile menu and the home hero's rising embers.
(function () {
  var btn = document.querySelector(".menu-btn");
  var nav = document.getElementById("site-nav");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  var box = document.querySelector(".embers");
  var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (box && !calm) {
    for (var i = 0; i < 18; i++) {
      var e = document.createElement("i");
      var size = 3 + Math.round(Math.random() * 2) * 2;
      e.style.left = (Math.random() * 100).toFixed(1) + "%";
      e.style.width = e.style.height = size + "px";
      e.style.animationDuration = (6 + Math.random() * 7).toFixed(1) + "s";
      e.style.animationDelay = (-Math.random() * 12).toFixed(1) + "s";
      box.appendChild(e);
    }
  }
  // Trailer: poster until clicked, then play with sound and native controls.
  var trailers = document.querySelectorAll(".trailer");
  for (var t = 0; t < trailers.length; t++) {
    (function (box) {
      var video = box.querySelector("video");
      var play = box.querySelector(".trailer-play");
      if (!video || !play) return;
      play.addEventListener("click", function () {
        box.classList.add("playing");
        video.controls = true;
        video.muted = false;
        var p = video.play();
        if (p && p.catch) p.catch(function () { video.muted = true; video.play(); });
        video.focus();
      });
    })(trailers[t]);
  }
})();
