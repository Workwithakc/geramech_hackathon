import React from "react";
import ReactDOM from "react-dom/client";
import "@/index.css";
import App from "@/App";

// Suppress ResizeObserver loop error - this is a benign error that occurs
// with Radix UI components (Dialog, Select, etc.) and does not affect functionality
// See: https://github.com/radix-ui/primitives/issues/1241
const resizeObserverError = window.onerror;
window.onerror = (message, source, lineno, colno, error) => {
  if (message && typeof message === 'string' && message.includes('ResizeObserver loop')) {
    return true; // Suppress the error
  }
  if (resizeObserverError) {
    return resizeObserverError(message, source, lineno, colno, error);
  }
  return false;
};

// Also handle the error event for ResizeObserver
window.addEventListener('error', (event) => {
  if (event.message && event.message.includes('ResizeObserver loop')) {
    event.stopImmediatePropagation();
    event.preventDefault();
  }
});

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

