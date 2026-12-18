(function () {
  "use strict";

  var THEME_KEY = "openponk-theme";
  var CONSENT_KEY = "openponk-analytics-consent";
  var GA_ID = "G-G2RV89VHLD";
  var darkQuery = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  var gaLoaded = false;

  function safeGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function safeSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (e) {
      /* Ignore storage errors in restricted contexts */
    }
  }

  /* 1. Theme switching: user explicit choice -> OS dark -> light */
  function resolveTheme() {
    var stored = safeGet(THEME_KEY);
    if (stored === "light" || stored === "dark") {
      return stored;
    }
    return darkQuery && darkQuery.matches ? "dark" : "light";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "dark" ? "#1b4d72" : "#2980b9");
    }
    var buttons = document.querySelectorAll(".theme-toggle");
    var nextLabel = theme === "dark" ? "Switch to light theme" : "Switch to dark theme";
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute("aria-label", nextLabel);
      buttons[i].setAttribute("title", nextLabel);
      buttons[i].setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    }
  }

  function initTheme() {
    applyTheme(resolveTheme());

    var buttons = document.querySelectorAll(".theme-toggle");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function () {
        var current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
        var next = current === "dark" ? "light" : "dark";
        safeSet(THEME_KEY, next);
        applyTheme(next);
      });
    }

    if (darkQuery && darkQuery.addEventListener) {
      darkQuery.addEventListener("change", function (event) {
        var stored = safeGet(THEME_KEY);
        if (stored !== "light" && stored !== "dark") {
          applyTheme(event.matches ? "dark" : "light");
        }
      });
    }
  }

  /* 2. Mobile navigation drawer & active TOC highlighting */
  function initNavigation() {
    var navSide = document.querySelector(".wy-nav-side");
    var navToggle = document.querySelector(".nav-toggle");
    var mask = document.querySelector(".wy-body-mask");
    var tocLinks = document.querySelectorAll(".wy-menu-vertical a");

    function setNavOpen(open) {
      if (!navSide) return;
      navSide.classList.toggle("open", open);
      if (mask) mask.classList.toggle("active", open);
      if (navToggle) navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    }

    if (navToggle) {
      navToggle.addEventListener("click", function () {
        setNavOpen(!navSide.classList.contains("open"));
      });
    }

    if (mask) {
      mask.addEventListener("click", function () {
        setNavOpen(false);
      });
    }

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && navSide && navSide.classList.contains("open")) {
        setNavOpen(false);
        if (navToggle) navToggle.focus();
      }
    });

    function updateActiveToc() {
      var hash = window.location.hash || "#";
      var activeLink = null;
      for (var i = 0; i < tocLinks.length; i++) {
        if (tocLinks[i].getAttribute("href") === hash) {
          activeLink = tocLinks[i];
          break;
        }
      }
      if (!activeLink && tocLinks.length > 0) {
        activeLink = tocLinks[0];
      }
      var currentItems = document.querySelectorAll(".wy-menu-vertical li.current");
      for (var j = 0; j < currentItems.length; j++) {
        currentItems[j].classList.remove("current");
      }
      if (activeLink) {
        var li = activeLink.closest("li");
        while (li && li.closest(".wy-menu-vertical")) {
          li.classList.add("current");
          var parentUl = li.parentElement;
          li = parentUl ? parentUl.closest("li") : null;
        }
      }
    }

    for (var k = 0; k < tocLinks.length; k++) {
      tocLinks[k].addEventListener("click", function () {
        setNavOpen(false);
      });
    }

    var menu = document.querySelector(".wy-menu-vertical");
    var isStaticToc = menu && menu.getAttribute("data-toc-mode") === "static";
    if (!isStaticToc) {
      window.addEventListener("hashchange", updateActiveToc);
      updateActiveToc();
    }
  }

  /* 3. Click-to-load YouTube privacy facade (youtube-nocookie.com) */
  function initVideoFacades() {
    var facades = document.querySelectorAll(".video-facade[data-video-id]");
    for (var i = 0; i < facades.length; i++) {
      facades[i].addEventListener("click", function () {
        var btn = this;
        var videoId = btn.getAttribute("data-video-id");
        var title = btn.getAttribute("data-video-title") || "YouTube video";
        var container = btn.parentElement;
        if (!videoId || !container) return;

        var iframe = document.createElement("iframe");
        iframe.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(videoId) + "?autoplay=1&rel=0";
        iframe.title = title;
        iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
        iframe.allowFullscreen = true;
        container.innerHTML = "";
        container.appendChild(iframe);
      });
    }
  }

  /* 4. Copy button for code blocks */
  function initCopyButtons() {
    var blocks = document.querySelectorAll(".highlight-smalltalk, .highlight-code");
    for (var i = 0; i < blocks.length; i++) {
      (function (block) {
        var pre = block.querySelector("pre");
        if (!pre) return;
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "copy-btn";
        btn.textContent = "Copy";
        btn.setAttribute("aria-label", "Copy code snippet to clipboard");
        btn.addEventListener("click", function () {
          var text = pre.textContent.trim();
          var done = function () {
            btn.textContent = "Copied!";
            window.setTimeout(function () {
              btn.textContent = "Copy";
            }, 1800);
          };
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(done, function () {
              fallbackCopy(text, done);
            });
          } else {
            fallbackCopy(text, done);
          }
        });
        block.appendChild(btn);
      })(blocks[i]);
    }
  }

  function fallbackCopy(text, onDone) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      onDone();
    } catch (e) {
      /* Clipboard unavailable */
    }
    document.body.removeChild(ta);
  }

  /* 5. GDPR / Czech § 89(3) opt-in Google Analytics 4 */
  function loadGoogleAnalytics() {
    if (gaLoaded) return;
    gaLoaded = true;
    window["ga-disable-" + GA_ID] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", GA_ID);

    var script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(GA_ID);
    document.head.appendChild(script);
  }

  function initConsent() {
    var bar = document.getElementById("analytics-consent");
    if (!bar) return;

    var acceptBtn = document.getElementById("consent-accept");
    var declineBtn = document.getElementById("consent-decline");
    var settingsBtn = document.getElementById("analytics-settings-btn");

    var stored = safeGet(CONSENT_KEY);
    if (stored === "granted") {
      loadGoogleAnalytics();
    } else if (stored !== "denied") {
      bar.hidden = false;
    }

    if (acceptBtn) {
      acceptBtn.addEventListener("click", function () {
        safeSet(CONSENT_KEY, "granted");
        bar.hidden = true;
        loadGoogleAnalytics();
      });
    }

    if (declineBtn) {
      declineBtn.addEventListener("click", function () {
        safeSet(CONSENT_KEY, "denied");
        window["ga-disable-" + GA_ID] = true;
        bar.hidden = true;
      });
    }

    if (settingsBtn) {
      settingsBtn.addEventListener("click", function () {
        bar.hidden = false;
        if (acceptBtn) acceptBtn.focus();
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initTheme();
    initNavigation();
    initVideoFacades();
    initCopyButtons();
    initConsent();
  });
})();
