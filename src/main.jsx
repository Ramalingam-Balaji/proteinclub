
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";
import { ACTIVE_THEME, applyTheme } from "./theme/theme";
import { reloadForFreshFiles } from "./utils/lazyWithRetry";

applyTheme(ACTIVE_THEME);

// A file that a page preloads went missing (new deploy, or the dev server
// rebuilt its dependency cache): reload to get the fresh files.
window.addEventListener("vite:preloadError", (event) => {
  if (reloadForFreshFiles()) event.preventDefault();
});

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);