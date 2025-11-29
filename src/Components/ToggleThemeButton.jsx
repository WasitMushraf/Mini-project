import React from 'react';
import './ToggleThemeButton.css';

function ToggleThemeButton({ darkMode, toggleTheme }) {
  return (
    <button 
      className={darkMode ? "theme-btn dark" : "theme-btn light"} 
      onClick={toggleTheme}
    >
      {darkMode ? "☀️ Switch to Light" : "🌙 Switch to Dark"}
    </button>
  );
}

export default ToggleThemeButton;