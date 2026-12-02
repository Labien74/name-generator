"use client";

import { useEffect } from "react";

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

    const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
    navigator.serviceWorker.register(`${basePath}/sw.js`).catch(() => {
      // Offline support is a bonus. A worker that fails to register must not
      // take the page down with it.
    });
  }, []);

  return null;
}
