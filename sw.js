self.addEventListener('install', (e) => {
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (e) => {
  // Laisse passer toutes les requêtes normalement (indispensable pour Supabase en temps réel)
  e.respondWith(fetch(e.request));
});