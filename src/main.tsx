import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { App } from "./app";
import "./styles/index.css";
import { THEME, THEME_COLOR } from "./config/theme";

// The one theme switch lives in src/config/theme.ts.
document.documentElement.dataset.theme = THEME;
document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLOR[THEME]);

const container = document.getElementById("root");

if (!container) {
  throw new Error('Missing #root element. Check index.html.');
}

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
