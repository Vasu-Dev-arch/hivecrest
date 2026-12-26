"use client";

import { useEffect } from "react";

const HIGHLIGHT_CLASSES = [
  "ring-2",
  "ring-gold",
  "ring-offset-2",
  "ring-offset-canvas",
];

export default function HashHighlighter() {
  useEffect(() => {
    let activeEl = null;
    let timer = null;

    const clearHighlight = () => {
      if (timer) {
        clearTimeout(timer);
        timer = null;
      }
      if (activeEl) {
        activeEl.classList.remove(...HIGHLIGHT_CLASSES);
        activeEl = null;
      }
    };

    const highlightFromHash = () => {
      clearHighlight();
      const id = window.location.hash.slice(1);
      if (!id) return;

      const el = document.getElementById(id);
      if (!el) return;

      activeEl = el;
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      el.classList.add(...HIGHLIGHT_CLASSES);

      timer = setTimeout(() => {
        el.classList.remove(...HIGHLIGHT_CLASSES);
        if (activeEl === el) activeEl = null;
      }, 3000);
    };

    highlightFromHash();
    window.addEventListener("hashchange", highlightFromHash);

    return () => {
      window.removeEventListener("hashchange", highlightFromHash);
      clearHighlight();
    };
  }, []);

  return null;
}
