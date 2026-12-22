import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/700.css";
import "./styles/icons.css";
import App from "./App.jsx";
import "./style.css";

// Prerendered pages ship JSON-LD for non-JS crawlers; React components inject
// the same schema at runtime, so remove the static copies to avoid duplicates.
document.querySelectorAll("script[data-prerender]").forEach((el) => el.remove());

// The prerendered HTML is already on screen, so render the app as a
// transition: React works in small chunks instead of one long main-thread
// task (keeps Total Blocking Time / INP low on mobile).
const root = ReactDOM.createRoot(document.getElementById("root"));
React.startTransition(() => {
  root.render(
    <React.StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </React.StrictMode>
  );
});
