"use client";

import { useEffect } from "react";

const HIGHLIGHT_MS = 3000;

/**
 * Briefly outlines the `<li id>` named in the URL hash, so a card reached from another
 * page is easy to spot. CSS `:target` misses these: client-side navigation never sets it.
 */
export function HashHighlighter() {
  useEffect(() => {
    let item: Element | null = null;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const clear = () => {
      clearTimeout(timer);
      item?.removeAttribute("data-highlighted");
    };

    const highlight = () => {
      clear();
      const id = decodeURIComponent(window.location.hash.slice(1));
      item = id ? document.querySelector(`li[id="${CSS.escape(id)}"]`) : null;
      item?.setAttribute("data-highlighted", "");
      timer = setTimeout(clear, HIGHLIGHT_MS);
    };

    highlight();
    window.addEventListener("hashchange", highlight);
    return () => {
      window.removeEventListener("hashchange", highlight);
      clear();
    };
  }, []);

  return null;
}
