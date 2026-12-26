import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { loadRemote } from "@/lib/remote";
import "./styles/index.css";

const container = document.getElementById("root");

if (!container) {
  throw new Error('Missing #root element. Check index.html.');
}

/*
 * Content from the backend (if one is set up) is fetched BEFORE the app's modules
 * load, because the data modules read it once, when they are first imported.
 * `loadRemote` gives up after 2.5 s and never throws, so the site always opens.
 */
void loadRemote().then(async () => {
  const { App } = await import("./app");
  createRoot(container!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
});
