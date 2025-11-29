const CACHE_NAME = "benefitapp-cache-v1";
const urlsToCache = ["/", "/index.html"];

// Установка
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(urlsToCache);
    })
  );
  self.skipWaiting();
});

// Активизация
self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

// Перехват запросов
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => {
      return cached || fetch(event.request);
    })
  );
});