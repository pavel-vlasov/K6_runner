const scopePath = new URL(self.registration.scope).pathname;
const cachePrefix = "k6-run-console-shell-" + encodeURIComponent(scopePath) + ":";
const CACHE = cachePrefix + "v11";
const shell = [
  "./",
  "./index.html",
  "./style.css",
  "./results.css",
  "./runtime.js",
  "./dashboard.html",
  "./dashboard.js",
  "./app.js",
  "./manifest.webmanifest",
  "./vendor/react.production.min.js",
  "./vendor/react-dom.production.min.js",
  "./icons/192.png",
  "./icons/512.png",
  "./icons/maskable.png",
];
self.addEventListener("install", (e) =>
  e.waitUntil(
    caches
      .open(CACHE)
      .then((c) => c.addAll(shell))
      .then(() => self.skipWaiting()),
  ),
);
self.addEventListener("activate", (e) =>
  e.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => (k.startsWith(cachePrefix) && k !== CACHE) ||
              (scopePath === "/" && /^k6-run-console-shell-v[0-9]+$/.test(k)))
            .map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  ),
);
self.addEventListener("fetch", (e) => {
  if (
    e.request.method !== "GET" ||
    new URL(e.request.url).origin !== self.location.origin
  )
    return;
  if (
    !shell.some(
      (s) => new URL(s, self.registration.scope).href === e.request.url,
    )
  )
    return;
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
