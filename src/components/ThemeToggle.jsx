import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function ThemeToggle() {
  // Import and use useContext to access global theme state
  const { theme, setTheme } = useContext(ThemeContext);

  // Replace the hardcoded theme value with the dynamic theme from context

  return (
    <div>
      <h2>Theme Toggle</h2>
      <p>Current Theme: {theme}</p>
      {/* Make this button toggle between light and dark mode using useContext */}
      <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
        Toggle Theme
      </button>
    </div>
  );
}

export default ThemeToggle;
