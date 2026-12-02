// Makes the generator work without a network once it has been opened.
//
// That is the point of installing it on a phone: a game happens in a
// basement, at a table, in a cafe with bad wi-fi, and the generator has no
// business needing a connection — every name is built in the browser from
// data that is already in the bundle.
//
// Two strategies, because the two kinds of file differ in one way that
// matters: whether their URL can change meaning.
const CACHE = "name-generator";

// Take over as soon as a new version is deployed rather than waiting for
// every tab to close.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) =>
  event.waitUntil(self.clients.claim())
);

self.addEventListener("fetch", (event) => {
  const { request } = event;

  // Only plain reads of our own files. Anything else is left to the browser.
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Next puts a content hash in the name of every built asset, so one of
  // those URLs can never come to mean something else: once cached it is
  // correct forever, and checking the network for it is wasted time.
  const immutable = url.pathname.includes("/_next/static/");
  event.respondWith(immutable ? cacheFirst(request) : networkFirst(request));
});

async function cacheFirst(request) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(request);
  if (cached) return cached;

  const response = await fetch(request);
  if (response.ok) cache.put(request, response.clone());
  return response;
}

// The document itself carries no hash, so it has to be re-fetched whenever
// there is a network. Serving it from the cache first would mean a deploy
// never reaches a phone that already has the page — the generator would
// freeze at whatever version it first saw. The cache is the fallback, and
// that fallback is what makes it work offline.
async function networkFirst(request) {
  const cache = await caches.open(CACHE);
  try {
    const response = await fetch(request);
    if (response.ok) cache.put(request, response.clone());
    return response;
  } catch (error) {
    const cached = await cache.match(request);
    if (cached) return cached;
    throw error;
  }
}
