/*!
 * MikroTik Hotspot Theme — "Aurora"
 * Small progressive enhancements only. Every page works without JavaScript,
 * except the RouterOS HTTP-CHAP password hashing which is required by design.
 */
(function () {
  "use strict";

  var root = document.documentElement;
  var STORAGE_KEY = "mt-theme";
  var media = window.matchMedia("(prefers-color-scheme: dark)");

  // Accessible labels for the small controls. Add a language here when you
  // translate the template; unknown languages fall back to English.
  var LABELS = {
    en: {
      light: "Switch to light theme",
      dark: "Switch to dark theme",
      show: "Show password",
      hide: "Hide password",
    },
    id: {
      light: "Ganti ke tema terang",
      dark: "Ganti ke tema gelap",
      show: "Tampilkan kata sandi",
      hide: "Sembunyikan kata sandi",
    },
  };
  var language = (root.lang || "en").slice(0, 2).toLowerCase();
  var labels = LABELS[language] || LABELS.en;

  root.classList.add("js");

  function storedTheme() {
    try {
      return window.localStorage.getItem(STORAGE_KEY);
    } catch (error) {
      return null;
    }
  }

  function setTheme(theme, persist) {
    root.setAttribute("data-theme", theme);

    if (persist) {
      try {
        window.localStorage.setItem(STORAGE_KEY, theme);
      } catch (error) {
        /* Storage may be unavailable in private mode — the theme still works. */
      }
    }

    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", theme === "dark" ? "#0b1324" : "#eef1f8");
    }

    document.querySelectorAll("[data-theme-toggle]").forEach(function (button) {
      button.setAttribute(
        "aria-label",
        theme === "dark" ? labels.light : labels.dark
      );
    });
  }

  // Keep the page in sync with the operating system until the visitor
  // explicitly chooses a theme.
  if (typeof media.addEventListener === "function") {
    media.addEventListener("change", function (event) {
      if (!storedTheme()) {
        setTheme(event.matches ? "dark" : "light", false);
      }
    });
  }

  document.querySelectorAll("[data-theme-toggle]").forEach(function (button) {
    button.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      setTheme(next, true);
    });
  });

  // Show / hide password.
  document.querySelectorAll("[data-password-toggle]").forEach(function (button) {
    var wrapper = button.closest(".input-wrap");
    var input = wrapper ? wrapper.querySelector("input") : null;
    if (!input) {
      return;
    }

    button.addEventListener("click", function () {
      var revealed = input.type === "text";
      input.type = revealed ? "password" : "text";
      button.setAttribute("aria-pressed", String(!revealed));
      button.setAttribute("aria-label", revealed ? labels.show : labels.hide);

      var end = input.value.length;
      input.focus();
      try {
        input.setSelectionRange(end, end);
      } catch (error) {
        /* Some input types do not support selection ranges. */
      }
    });
  });

  // Proportional download / upload bar on the status page.
  var traffic = document.querySelector("[data-traffic]");
  if (traffic) {
    var upload = Number(traffic.getAttribute("data-in")) || 0;
    var download = Number(traffic.getAttribute("data-out")) || 0;
    var total = upload + download;
    var downloadShare = total > 0 ? (download / total) * 100 : 50;

    var downBar = traffic.querySelector(".traffic-down");
    var upBar = traffic.querySelector(".traffic-up");
    if (downBar) {
      downBar.style.width = downloadShare.toFixed(2) + "%";
    }
    if (upBar) {
      upBar.style.width = (100 - downloadShare).toFixed(2) + "%";
    }
  }

  // If the router already filled in a username, start at the password field.
  var username = document.getElementById("username");
  var password = document.getElementById("password");
  if (username && password && username.value) {
    password.focus();
  }
})();
