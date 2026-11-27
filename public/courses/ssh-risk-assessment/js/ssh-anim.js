/* =====================================================================
   Sela Skills Hub — Risk Assessment course: narration-synced animation.
   Each part of a slide carries data-cue="<seconds>" (worked out from the
   voice-over at build time). While the narration plays, each part fades
   in as the narrator reaches it; pictures drift slowly; a thin bar shows
   how far through the narration you are.
   Safe by default: if the audio can't play (autoplay blocked, file
   missing) or the learner prefers reduced motion, everything is shown.
   Nothing here touches progress or the Next-button gate.
   ===================================================================== */
(function () {
  "use strict";
  var slide = document.querySelector(".ssh-slide.ssh-anim");
  if (!slide) return;
  var audio = document.getElementById("narrationAudio");
  var els = Array.prototype.slice.call(slide.querySelectorAll("[data-cue]"));
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var bar = document.createElement("div");
  bar.className = "ssh-progress";
  bar.innerHTML = "<span></span>";
  slide.appendChild(bar);
  var fill = bar.firstChild;

  function cue(e) { return parseFloat(e.getAttribute("data-cue")) || 0; }
  function showAll() {
    els.forEach(function (e) { e.style.transitionDelay = "0s"; e.classList.add("ssh-in"); });
  }
  if (!audio || reduce) { showAll(); slide.classList.add("ssh-anim-off"); return; }

  var started = false;
  function sync(t, animate) {
    var seen = {};
    els.forEach(function (e) {
      var c = cue(e), on = c <= t + 0.15;
      if (on && !e.classList.contains("ssh-in")) {
        var k = c.toFixed(1), i = seen[k] = (seen[k] || 0); seen[k]++;
        e.style.transitionDelay = animate ? (i * 0.12) + "s" : "0s";
        e.classList.add("ssh-in");
        if (animate && c > 0) {
          e.classList.add("ssh-just");
          setTimeout(function () { e.classList.remove("ssh-just"); }, 1800 + i * 120);
        }
      } else if (!on && e.classList.contains("ssh-in")) {
        e.style.transitionDelay = "0s";
        e.classList.remove("ssh-in");
      }
    });
    if (audio.duration && isFinite(audio.duration)) fill.style.width = Math.min(100, (t / audio.duration) * 100) + "%";
  }

  audio.addEventListener("playing", function () {
    started = true;
    slide.classList.add("ssh-anim-playing");
    sync(audio.currentTime, true);
  });
  audio.addEventListener("timeupdate", function () { if (started) sync(audio.currentTime, !audio.paused); });
  audio.addEventListener("seeked", function () { if (started) sync(audio.currentTime, false); });
  audio.addEventListener("pause", function () { slide.classList.remove("ssh-anim-playing"); });
  audio.addEventListener("ended", function () {
    slide.classList.remove("ssh-anim-playing");
    fill.style.width = "100%";
    showAll();
  });
  audio.addEventListener("error", showAll);

  // First paint: only the opening part shows. If the narration hasn't
  // started shortly (browser blocked autoplay), show the whole slide; the
  // animation runs from the start when the learner presses Play.
  sync(0, false);
  setTimeout(function () { if (!started) showAll(); }, 1500);
})();
