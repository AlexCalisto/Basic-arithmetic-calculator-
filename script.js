// This section Get the display input element where numbers and results are shown and the theme toggle button
const display = document.getElementById("display");
const themeToggle = document.getElementById("themeToggle");

// This section// Appends a number or operator to the display
function appendValue(value) {
  display.value += value;
}

// This section clear the display when the "C" button is clicked
function clearDisplay() {
  display.value = "";
}

// Calculates the result of the expression in the display
function calculateResult() {
  try {
    // Use eval() to compute the result
    display.value = eval(display.value);
  } catch {
    // If there is an error (e.g. invalid expression), show "Error"
    display.value = "Error";
  }
}

// This section toggles between light and dark themes when the theme toggle button is clicked
themeToggle.addEventListener("click", () => {
  // Toggle the "light-theme" class on the body  
  document.body.classList.toggle("light-theme");
  // Update the button text and save the current theme to localStorage
  const isLight = document.body.classList.contains("light-theme");
  // Update button icon based on the current theme
  themeToggle.textContent = isLight ? "🌞" : "🌙";
  // Save the current theme to localStorage
  localStorage.setItem("theme", isLight ? "light" : "dark");
});

// This section checks localStorage for a saved theme preference when the page loads
window.addEventListener("DOMContentLoaded", () => {
    // Retrieve the saved theme from localStorage
  const savedTheme = localStorage.getItem("theme");
  // If the saved theme is "light", apply the light theme and update the button icon
  if (savedTheme === "light") {
    // Apply the light theme
    document.body.classList.add("light-theme");
    // Update the button icon
    themeToggle.textContent = "🌞";
  }
});
