/* =================================
   PAGENEST THEME MANAGEMENT
================================= */

const THEME_STORAGE_KEY = "pagenest-theme";

const themeToggle = document.getElementById("theme-toggle");

// Apply the selected theme
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);

  if (theme === "dark") {
    themeToggle.textContent = "☀️ Light Mode";
    themeToggle.setAttribute("aria-label", "Switch to light mode");
    themeToggle.setAttribute("aria-pressed", "true");
  } else {
    themeToggle.textContent = "🌙 Dark Mode";
    themeToggle.setAttribute("aria-label", "Switch to dark mode");
    themeToggle.setAttribute("aria-pressed", "false");
  }
}

// Get the saved theme
const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);

// Set the initial theme
applyTheme(savedTheme === "dark" ? "dark" : "light");

// Handle theme button click
themeToggle.addEventListener("click", function () {
  const currentTheme = document.documentElement.getAttribute("data-theme");

  const newTheme = currentTheme === "dark" ? "light" : "dark";

  applyTheme(newTheme);

  localStorage.setItem(THEME_STORAGE_KEY, newTheme);
});
