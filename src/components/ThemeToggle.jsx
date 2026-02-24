import React, { useEffect, useState } from "react";
import moonIcon from "../assets/8bitMoon.svg?raw";
import sunIcon from "../assets/8bitSun.svg?raw";

function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const prefersDark =
      savedTheme === "dark" ||
      (!savedTheme &&
        window.matchMedia("(prefers-color-scheme: dark)").matches);

    document.documentElement.classList.toggle("dark", prefersDark);
    setIsDark(prefersDark);
  }, []);

  const setTheme = (checked) => {
    setIsDark(checked);
    document.documentElement.classList.toggle("dark", checked);
    localStorage.setItem("theme", checked ? "dark" : "light");
  };

  const labelText = isDark ? "Light mode" : "Dark mode";
  const ariaLabel = isDark ? "Enable light mode" : "Enable dark mode";
  const iconMarkup = isDark ? sunIcon : moonIcon;
  const labelClass = "theme-toggle-label-purple";

  return (
    <>
      <button
        type="button"
        onClick={() => setTheme(!isDark)}
        aria-label={ariaLabel}
        className="theme-toggle-row theme-toggle-flicker flex items-center gap-2 whitespace-nowrap"
        style={{ fontFamily: "var(--font-header)", fontSize: "0.75rem" }}
      >
        <span className="theme-toggle-bracket">[</span>
        <span className={`flex items-center gap-2 ${labelClass}`}>
          <span
            className="theme-toggle-icon"
            dangerouslySetInnerHTML={{ __html: iconMarkup }}
          />
          <span>{labelText}</span>
        </span>
        <span className="theme-toggle-bracket">]</span>
      </button>
      <style>{`
        .theme-toggle-row {
          opacity: 1;
          color: #7c3aed;
        }
        .theme-toggle-bracket {
          color: inherit;
        }
        .theme-toggle-flicker {
          animation: themeToggleFlicker 2.4s steps(5, end) infinite;
        }
        .theme-toggle-label-purple {
          color: inherit;
        }
        .theme-toggle-icon {
          display: inline-flex;
          align-items: center;
          width: 1em;
          height: 1em;
        }
        .theme-toggle-icon svg {
          width: 1em;
          height: 1em;
          image-rendering: pixelated;
          vertical-align: -0.7em;
        }
        .theme-toggle-icon .a {
          fill: currentColor !important;
        }
        @keyframes themeToggleFlicker {
          0% { opacity: 0.2; }
          20% { opacity: 0.4; }
          40% { opacity: 0.8; }
          60% { opacity: 0.5; }
          80% { opacity: 0.9; }
          100% { opacity: 0.7; }
        }
      `}</style>
    </>
  );
}

export default ThemeToggle;
