/* Privacy page only: applies the theme picked in the app (saved in this browser by app.js) before
   the page is drawn. A separate file, because the site's Content-Security-Policy runs no inline
   scripts. With no saved choice, styles.css follows the system's dark or light setting. */
(function () {
  try {
    var theme = localStorage.getItem("flashcards-app-theme");
    if (theme === "light" || theme === "dark") document.documentElement.setAttribute("data-theme", theme);
  } catch (e) {
    // Storage blocked (private mode, strict settings): the system setting decides.
  }
})();
