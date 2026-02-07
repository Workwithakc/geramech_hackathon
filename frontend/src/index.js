import React from "react";
import ReactDOM from "react-dom/client";
import "@/index.css";
import App from "@/App";

// Suppress ResizeObserver loop limit exceeded error
const resizeObserverLoopErr = "ResizeObserver loop completed with undelivered notifications";
const originalError = console.error;
console.error = (...args) => {
  if (typeof args[0] === "string" && args[0].includes(resizeObserverLoopErr)) {
    return;
  }
  originalError(...args);
};

window.addEventListener("error", (e) => {
  if (e.message === resizeObserverLoopErr) {
    e.stopImmediatePropagation();
  }
});

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
