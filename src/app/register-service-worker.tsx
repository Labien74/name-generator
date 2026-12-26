"use client";

import { useEffect } from "react";

/**
 * The first visit loads everything before the worker is in control, so none of
 * it reaches the cache: the page would open offline only after a second visit.
 * Asking for the same files again sends them through the worker. The browser
 * answers from its own cache, so this costs no traffic. The observer keeps
 * running for chunks that arrive late, such as the Russian names.
 */
function cacheFirstVisit() {
  const asked = new Set<string>();
  const ask = (url: string) => {
    if (asked.has(url)) return;
    asked.add(url);
    fetch(url).catch(() => {});
  };
  ask(location.href);
  new PerformanceObserver((list) => {
    for (const { name } of list.getEntries()) {
      if (name.startsWith(location.origin) && name.includes("/_next/static/")) ask(name);
    }
  }).observe({ type: "resource", buffered: true });
}

/**
 * Registers the service worker that lets the generator run without a network.
 *
 * Only in a production build. In development the worker would cache the dev
 * server's assets and then serve them back, which looks exactly like edits
 * not taking effect — a confusing way to lose an hour.
 *
 * The path carries the base path because the worker's scope is its own
 * location: served from the root it would not control the pages under
 * /name-generator/. The value is inlined at build time, which is what the
 * NEXT_PUBLIC_ prefix is for.
 */
export function RegisterServiceWorker() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    if (!("serviceWorker" in navigator)) return;

    // A worker that is already in control caches everything by itself.
    if (!navigator.serviceWorker.controller) {
      navigator.serviceWorker.addEventListener("controllerchange", cacheFirstVisit, {
        once: true,
      });
    }

    const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
    navigator.serviceWorker.register(`${basePath}/sw.js`).catch(() => {
      // Offline support is a bonus. A worker that fails to register must not
      // take the page down with it.
    });
  }, []);

  return null;
}
