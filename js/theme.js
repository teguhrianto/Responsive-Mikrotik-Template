/* Set the colour theme before first paint to avoid a flash. */
(function () {
  try {
    var stored = window.localStorage.getItem("mt-theme");
    var theme =
      stored ||
      (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light");
    document.documentElement.setAttribute("data-theme", theme);
  } catch (error) {
    document.documentElement.setAttribute("data-theme", "light");
  }
})();
