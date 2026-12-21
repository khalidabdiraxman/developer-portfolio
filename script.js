// Select the button and restore the visitor's theme preference.
const button = document.getElementById("themeButton");
const themeStorageKey = "portfolio-theme";
let lightMode = false;
try {
  lightMode = localStorage.getItem(themeStorageKey) === "light";
} catch {
  // The theme switch still works if browser storage is unavailable.
}

// Apply the selected theme and update the button label.
function applyTheme() {
  document.body.classList.toggle("light-mode", lightMode);
  button.textContent = lightMode ? "Dark mode" : "Light mode";
  button.setAttribute("aria-pressed", String(lightMode));
}

applyTheme();

// Switch between dark and light when the button is clicked.
button.addEventListener("click", function () {
  lightMode = !lightMode;
  applyTheme();
  try {
    localStorage.setItem(themeStorageKey, lightMode ? "light" : "dark");
  } catch {
    // No storage access: keep the current theme for this visit.
  }
});
