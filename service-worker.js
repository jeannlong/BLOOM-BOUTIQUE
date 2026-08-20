// ==========================================================
// SERVICE WORKER — BLOOM BOUTIQUE
// Met en cache les fichiers du site pour un chargement rapide
// et un fonctionnement hors-ligne des pages déjà visitées.
// ⚠️ Change ce numéro de version à chaque mise à jour du site
// (sinon les visiteurs garderont l'ancienne version en cache)
// ==========================================================
const VERSION = 'bloom-v1';
const FICHIERS_A_METTRE_EN_CACHE = [
  './',
  './index.html',
  './style.css',
  './script.js',
  './manifest.json',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(VERSION).then((cache) => cache.addAll(FICHIERS_A_METTRE_EN_CACHE))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((noms) =>
      Promise.all(noms.filter((n) => n !== VERSION).map((n) => caches.delete(n)))
    )
  );
  self.clients.claim();
});

// Réseau d'abord, cache en secours (à jour quand il y a internet,
// fonctionne quand même hors-ligne)
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    fetch(event.request)
      .then((reponse) => {
        const copie = reponse.clone();
        caches.open(VERSION).then((cache) => cache.put(event.request, copie));
        return reponse;
      })
      .catch(() => caches.match(event.request))
  );
});
