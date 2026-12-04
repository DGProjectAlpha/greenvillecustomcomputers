const themeButton = document.querySelector(".theme-mode");
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeButton.setAttribute("aria-pressed", String(theme === "dark"));
}

let selectedTheme;
try {
  const storedTheme = localStorage.getItem("gcc-theme");
  if (storedTheme === "light" || storedTheme === "dark") selectedTheme = storedTheme;
} catch {
  // The toggle still works for this page when storage is unavailable.
}

function syncTheme() {
  applyTheme(selectedTheme ?? (systemTheme.matches ? "dark" : "light"));
}

if (themeButton) {
  syncTheme();
  themeButton.hidden = false;

  themeButton.addEventListener("click", () => {
    selectedTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(selectedTheme);
    try {
      localStorage.setItem("gcc-theme", selectedTheme);
    } catch {
      // The current page already reflects the selected theme.
    }
  });

  systemTheme.addEventListener("change", syncTheme);
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();
