(function () {
  var THEME_KEY = "lc-theme";
  var root = document.documentElement;

  function applyTheme(theme) {
    if (theme === "light" || theme === "dark") {
      root.setAttribute("data-theme", theme);
    } else {
      root.removeAttribute("data-theme");
    }
  }

  function isDarkActive() {
    var current = root.getAttribute("data-theme");
    return (
      current === "dark" ||
      (!current && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches)
    );
  }

  function updateThemeButtonLabel(btn) {
    if (!btn) return;
    btn.setAttribute("aria-label", isDarkActive() ? "Switch to light mode" : "Switch to dark mode");
  }

  try {
    var saved = localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") {
      applyTheme(saved);
    }
  } catch (e) {
    // Ignore storage access restrictions
  }

  var themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) {
    updateThemeButtonLabel(themeToggle);
    themeToggle.addEventListener("click", function () {
      var next = isDarkActive() ? "light" : "dark";
      applyTheme(next);
      updateThemeButtonLabel(themeToggle);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (e) {
        // Ignore storage access restrictions
      }
    });
  }

  var menuToggle = document.getElementById("menu-toggle");
  var mobileNav = document.getElementById("mobile-nav");
  if (menuToggle && mobileNav) {
    function setMenuOpen(open) {
      mobileNav.classList.toggle("is-open", open);
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    }

    menuToggle.addEventListener("click", function () {
      var isOpen = mobileNav.classList.contains("is-open");
      setMenuOpen(!isOpen);
    });

    var links = mobileNav.querySelectorAll("a");
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener("click", function () {
        setMenuOpen(false);
      });
    }

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && mobileNav.classList.contains("is-open")) {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });
  }

  /* ============================
     Screenshot Lightbox Viewer
     ============================ */
  var lightbox = document.getElementById("lightbox");
  var galleryCards = document.querySelectorAll(".screenshot-card");
  if (lightbox && galleryCards.length > 0) {
    var lbImg = document.getElementById("lightbox-img");
    var lbTitle = document.getElementById("lightbox-title");
    var lbDesc = document.getElementById("lightbox-desc");
    var lbCounter = document.getElementById("lightbox-counter");
    var lbClose = document.getElementById("lightbox-close");
    var lbPrev = document.getElementById("lightbox-prev");
    var lbNext = document.getElementById("lightbox-next");
    var lbBackdrop = lightbox.querySelector("[data-lightbox-close]");
    var activeIndex = 0;
    var lastTrigger = null;
    var scrollLockBound = false;

    function preventBackgroundScroll(event) {
      if (event.cancelable) {
        event.preventDefault();
      }
    }

    function bindScrollLock() {
      if (scrollLockBound) return;
      document.addEventListener("wheel", preventBackgroundScroll, { passive: false });
      document.addEventListener("touchmove", preventBackgroundScroll, { passive: false });
      scrollLockBound = true;
    }

    function unbindScrollLock() {
      if (!scrollLockBound) return;
      document.removeEventListener("wheel", preventBackgroundScroll, { passive: false });
      document.removeEventListener("touchmove", preventBackgroundScroll, { passive: false });
      scrollLockBound = false;
    }

    function showSlide(index) {
      var total = galleryCards.length;
      activeIndex = (index + total) % total;
      var card = galleryCards[activeIndex];
      var thumb = card.querySelector("img");
      if (thumb) {
        lbImg.src = thumb.getAttribute("src") || "";
        lbImg.alt = thumb.getAttribute("alt") || "";
      }
      lbTitle.textContent = card.getAttribute("data-title") || "";
      lbDesc.textContent = card.getAttribute("data-description") || "";
      lbCounter.textContent = (activeIndex + 1) + " / " + total;
    }

    function openLightbox(index, trigger) {
      lastTrigger = trigger || null;
      showSlide(index);
      lightbox.hidden = false;
      document.documentElement.classList.add("lightbox-open");
      document.body.classList.add("lightbox-open");
      bindScrollLock();
      if (lbClose) lbClose.focus();
    }

    function closeLightbox() {
      if (lightbox.hidden) return;
      lightbox.hidden = true;
      document.documentElement.classList.remove("lightbox-open");
      document.body.classList.remove("lightbox-open");
      unbindScrollLock();
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
      lastTrigger = null;
    }

    for (var j = 0; j < galleryCards.length; j++) {
      (function (idx, card) {
        card.addEventListener("click", function () {
          openLightbox(idx, card);
        });
      })(j, galleryCards[j]);
    }

    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lbBackdrop) lbBackdrop.addEventListener("click", closeLightbox);
    if (lbPrev) {
      lbPrev.addEventListener("click", function () {
        showSlide(activeIndex - 1);
      });
    }
    if (lbNext) {
      lbNext.addEventListener("click", function () {
        showSlide(activeIndex + 1);
      });
    }

    document.addEventListener("keydown", function (event) {
      if (lightbox.hidden) return;
      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        showSlide(activeIndex - 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        showSlide(activeIndex + 1);
      }
    });
  }
})();
