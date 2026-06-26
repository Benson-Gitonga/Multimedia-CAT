(function () {
  "use strict";

  const video     = document.getElementById("wildlifeVideo");
  const wrapper   = document.getElementById("videoWrapper");
  const toggleBtn = document.getElementById("toggleBtn");

  if (!video || !toggleBtn || !wrapper) return;

  let isHidden = false;

  function syncButton() {
    if (isHidden) {
      toggleBtn.textContent = "▶ Show & Play Video";
      toggleBtn.setAttribute("aria-pressed", "false");
      toggleBtn.className = "btn is-hidden";
      return;
    }
    if (video.paused) {
      toggleBtn.textContent = "▶ Play Video";
      toggleBtn.setAttribute("aria-pressed", "false");
      toggleBtn.className = "btn";
    } else {
      toggleBtn.textContent = "⏸ Hide Video";
      toggleBtn.setAttribute("aria-pressed", "true");
      toggleBtn.className = "btn is-playing";
    }
  }

  toggleBtn.addEventListener("click", function () {
    if (isHidden) {
      wrapper.style.display = "block";
      isHidden = false;
      video.play().catch(function (err) {
        console.warn("Autoplay blocked:", err);
      });
    } else if (!video.paused) {
      video.pause();
      wrapper.style.display = "none";
      isHidden = true;
    } else {
      video.play().catch(function (err) {
        console.warn("Playback error:", err);
      });
    }
    syncButton();
  });

  video.addEventListener("ended", syncButton);
  video.addEventListener("pause", syncButton);
  video.addEventListener("play",  syncButton);

  syncButton();
})();