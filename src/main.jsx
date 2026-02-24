import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "nes.css/css/nes.min.css";
import "./index.css";
import App from "./App.jsx";

// Initialize theme from localStorage
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  document.documentElement.classList.add("dark");
} else {
  document.documentElement.classList.remove("dark");
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
