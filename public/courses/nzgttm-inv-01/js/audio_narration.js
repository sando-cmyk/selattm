var Narration = (function () {
  function init(opts) {
    var audio = opts.audio;
    if (!audio) return;
    var autoplay = opts.autoplay !== false;

    function setPlayLabel(playing) {
      if (opts.playBtn && !audio.__selaNoAudio) opts.playBtn.textContent = playing ? "⏸ Playing…" : "▶ Play narration";
    }

    if (opts.playBtn) opts.playBtn.addEventListener("click", function () {
      opts.playBtn.classList.remove("cta-pulse");
      audio.play();
    });
    if (opts.pauseBtn) opts.pauseBtn.addEventListener("click", function () {
      if (audio.paused) { audio.play(); } else { audio.pause(); }
    });
    if (opts.restartBtn) opts.restartBtn.addEventListener("click", function () {
      audio.currentTime = 0; audio.play();
    });
    if (opts.speedSelect) opts.speedSelect.addEventListener("change", function () {
      audio.playbackRate = Number(opts.speedSelect.value);
    });
    if (opts.transcriptToggle && opts.transcriptBox) {
      opts.transcriptToggle.addEventListener("click", function () {
        opts.transcriptBox.classList.toggle("open");
      });
    }
    audio.addEventListener("play", function () {
      setPlayLabel(true);
      if (opts.playBtn) opts.playBtn.classList.remove("cta-pulse");
    });
    audio.addEventListener("pause", function () { setPlayLabel(false); });

    // NZGTTM-INV-01: narration is recorded after the slides are written. Until
    // a slide's mp3 is in place the audio fails to load; show that plainly
    // (the gate then falls back to a reading timer, and narration-sync shows
    // every point) instead of a play button that does nothing.
    function noAudio() {
      if (audio.__selaNoAudio) return;
      audio.__selaNoAudio = true;
      [opts.playBtn, opts.pauseBtn, opts.restartBtn].forEach(function (b) {
        if (b) { b.disabled = true; b.classList.remove("cta-pulse"); }
      });
      if (opts.playBtn) opts.playBtn.textContent = "Narration coming soon";
      if (opts.transcriptBox) opts.transcriptBox.classList.add("open");
    }
    audio.addEventListener("error", noAudio);
    if (audio.error) noAudio();
    setTimeout(function () { if (audio.readyState === 0 && audio.networkState === 3) noAudio(); }, 4000);

    if (autoplay) {
      // Most browsers allow audio-with-sound autoplay once the user has interacted with the
      // site at all (and every "Next"/menu click that lands here is itself a user gesture), so
      // this succeeds for the overwhelming majority of real course navigation. If a browser still
      // blocks it (e.g. a slide opened directly/bookmarked with no prior interaction), fall back
      // to a clearly-highlighted manual play button rather than failing silently.
      var playPromise = audio.play();
      if (playPromise && playPromise.catch) {
        playPromise.catch(function () {
          if (opts.playBtn && !audio.__selaNoAudio && !audio.error) {
            opts.playBtn.classList.add("cta-pulse");
            opts.playBtn.textContent = "▶ Tap to start narration";
          }
        });
      }
    }
    window.addEventListener("beforeunload", function () { audio.pause(); });
  }
  return { init: init };
})();

// Load the shared read/listen/watch gate (public/js/course-gate.js) on slide pages.
(function () {
  var cs = document.currentScript;
  if (!cs || !cs.src || !/slide\d+\.html$/i.test(location.pathname)) return;
  var src = cs.src.replace(/\/courses\/[^\/]+\/js\/audio_narration\.js(\?.*)?$/, "/js/course-gate.js");
  if (src === cs.src) return;
  var g = document.createElement("script");
  g.src = src;
  document.head.appendChild(g);
})();
