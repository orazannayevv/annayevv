document.addEventListener("DOMContentLoaded", () => {
  initSmoothScroll();
  initTypewriter();
  initGalleryReveal();
  initFloatingHearts();
  initImageModal();
  initReasonCardsReveal();
  initMusicToggle();
  initSeeMoreMemories();
});

function initSeeMoreMemories() {
  const wrap = document.getElementById("seeMoreWrap");
  const btn = document.getElementById("seeMoreBtn");
  const label = document.getElementById("seeMoreLabel");
  const extras = document.querySelectorAll("#memoriesGrid .extra-memory");

  if (!wrap || !btn) return;

  // Eger goşmaça surat ýoksa, düwmäni gizle
  if (!extras.length) {
    wrap.classList.add("hidden");
    return;
  }

  let isExpanded = false;

  btn.addEventListener("click", () => {
    if (!isExpanded) {
      extras.forEach((card, index) => {
        card.classList.remove("hidden");
        card.style.animation = "none";
        // reflow, animasiýanyň gaýtadan işlemegi üçin
        void card.offsetWidth;
        setTimeout(() => {
          card.style.animation =
            "galleryReveal 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards";
        }, index * 150);
      });
      isExpanded = true;
      label.textContent = "Hide These Sweet Memories";
    } else {
      extras.forEach((card) => card.classList.add("hidden"));
      isExpanded = false;
      label.textContent = "See Another Lovely Memories";
      wrap.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });
}

function initSmoothScroll() {
  const scrollBtn = document.getElementById("scrollMemories");
  if (!scrollBtn) return;

  scrollBtn.addEventListener("click", () => {
    const target = document.getElementById("memories");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
}

function initTypewriter() {
  const letterElement = document.getElementById("loveLetter");
  const letterPanel = document.querySelector(".letter-panel");
  if (!letterElement) return;

  const letterText =
    "Janm, every moment with you feels magical.\nYou are my peace, my happiness, my forever.";
  let letterIndex = 0;
  let hasStarted = false;

  function typeWriter() {
    if (letterIndex <= letterText.length) {
      const current = letterText.slice(0, letterIndex);
      letterElement.innerHTML = current.replace(/\n/g, "<br/>");
      letterIndex++;

      const char = letterText.charAt(letterIndex - 1);
      let delay = 55;
      if (char === "." || char === "," || char === "!" || char === "?")
        delay = 220;
      if (char === "\n") delay = 280;

      setTimeout(typeWriter, delay);
    }
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasStarted) {
            hasStarted = true;
            if (letterPanel) letterPanel.classList.add("is-visible"); // <-- şu setir goşuldy
            setTimeout(typeWriter, 300);
            obs.disconnect();
          }
        });
      },
      { threshold: 0.4 },
    );
    observer.observe(letterElement);
  } else {
    if (letterPanel) letterPanel.classList.add("is-visible");
    setTimeout(typeWriter, 600);
  }
}

function createFloatingHearts(containerId, count, isFooter = false) {
  const container = document.getElementById(containerId);
  if (!container) return;

  for (let i = 0; i < count; i++) {
    const span = document.createElement("span");
    span.textContent = "❤";
    span.className = "floating-heart";

    const left = Math.random() * 100;
    const duration = 12 + Math.random() * 10;
    const delay = Math.random() * -duration;
    const size = 0.5 + Math.random() * 0.8;
    const opacity = 0.35 + Math.random() * 0.4;
    const translateX = (Math.random() - 0.5) * 20;

    span.style.left = left + "%";
    span.style.animation = `floatHeart ${duration}s linear infinite`;
    span.style.animationDelay = delay + "s";
    span.style.transform = `scale(${size}) translateX(${translateX}%)`;
    span.style.opacity = opacity;
    span.style.bottom = isFooter ? "-10%" : "-15%";

    container.appendChild(span);
  }
}

function initFloatingHearts() {
  window.addEventListener("load", () => {
    createFloatingHearts("floating-hearts", 20, false);
    createFloatingHearts("footer-hearts", 12, true);
  });
}

function initImageModal() {
  const modal = document.getElementById("imageModal");
  const modalImage = document.getElementById("modalImage");
  const modalCaption = document.getElementById("modalCaption");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const closeModalBtn = document.getElementById("closeModal");

  if (!modal || !modalImage) return;

  function openModal(src, caption) {
    modalImage.src = src;
    if (modalCaption) {
      modalCaption.textContent = caption || "";
      modalCaption.classList.toggle("hidden", !caption);
    }
    modal.classList.remove("hidden");
    modal.classList.add("flex", "is-opening");
  }

  function closeModal() {
    modal.classList.remove("is-opening");
    modal.classList.add("is-closing");
    setTimeout(() => {
      modal.classList.add("hidden");
      modal.classList.remove("flex", "is-closing");
    }, 160);
  }

  document.querySelectorAll("#memories button[data-image]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const src = btn.getAttribute("data-image");
      const caption = btn.getAttribute("data-caption");
      if (src) openModal(src, caption);
    });
  });

  if (modalBackdrop) modalBackdrop.addEventListener("click", closeModal);
  if (closeModalBtn) closeModalBtn.addEventListener("click", closeModal);

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.classList.contains("hidden")) closeModal();
  });
}

function initReasonCardsReveal() {
  const reasonCards = document.querySelectorAll(".reason-card");
  if (!reasonCards.length) return;

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            reasonCards.forEach((card, index) => {
              setTimeout(() => {
                card.style.animation = "fadeInUp 0.5s ease-out forwards";
              }, index * 130);
            });
            obs.disconnect();
          }
        });
      },
      { threshold: 0.25 },
    );
    observer.observe(reasonCards[0]);
  } else {
    // Fallback: simple reveal without animation
    reasonCards.forEach((card) => {
      card.style.opacity = 1;
      card.style.transform = "translateY(0)";
    });
  }
}

/* --------------------------------------------------------------------------
   Background music toggle
   -------------------------------------------------------------------------- */
function initMusicToggle() {
  const musicToggle = document.getElementById("musicToggle");
  const musicLabel = document.getElementById("musicLabel");
  const musicPulse = document.getElementById("musicPulse");
  const bgMusic = document.getElementById("bgMusic");

  if (!musicToggle || !musicLabel || !musicPulse || !bgMusic) return;

  let isPlaying = false;

  musicToggle.addEventListener("click", async () => {
    try {
      if (!isPlaying) {
        await bgMusic.play();
        isPlaying = true;
        musicLabel.textContent = "Pause background music";
        musicPulse.classList.add("is-active");
      } else {
        bgMusic.pause();
        isPlaying = false;
        musicLabel.textContent = "Play background music";
        musicPulse.classList.remove("is-active");
      }
    } catch (e) {
      console.error("Playback error:", e);
    }
  });
}

function initGalleryReveal() {
  const galleryCards = document.querySelectorAll(
    "#memories button[data-image]",
  );
  if (!galleryCards.length) return;

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            galleryCards.forEach((card, index) => {
              setTimeout(() => {
                card.style.animation =
                  "galleryReveal 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards";
              }, index * 150);
            });
            obs.disconnect();
          }
        });
      },
      { threshold: 0.15 },
    );
    observer.observe(galleryCards[0]);
  } else {
    galleryCards.forEach((card) => {
      card.style.opacity = 1;
      card.style.transform = "none";
    });
  }
}
