const CACHE_NAME = 'ludobox-vivi-v12';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './voix.js',
  './icon-192.png',
  './icon-512.png',
  './splash.png',
  './splash.mp4',
  './iconalphabet.png',
  './iconanglais.png',
  './iconanimaux.png',
  './iconartiste.png',
  './iconchiffres.png',
  './iconcontraires.png',
  './iconcouleurs.png',
  './iconformes.png',
  './iconlecture.png',
  './iconmemoire.png',
  './iconnourriture.png',
  './iconregles.png',
  './girafeentier.png',
  './girafejaune.png',
  './koalaentier.png',
  './koalagris.png',
  './lionblanc.png',
  './lionentier.png',
  './panthereentier.png',
  './pantherenoire.png',
  './courselion.png',
  './coursegirafe.png',
  './coursepanthere.png',
  './coursekoala.png',
  './tailwind.js',
  './polices/polices.css',
  './polices/fredoka-latin-1.woff2',
  './polices/fredoka-latin-ext-0.woff2',
  './polices/fredokaone-latin-2.woff2',
  './polices/nunito-latin-4.woff2',
  './polices/nunito-latin-ext-3.woff2'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache =>
      // On met chaque fichier en cache individuellement : si un seul fichier
      // est manquant ou en erreur, ça ne fait pas échouer tout le cache
      // (contrairement à cache.addAll qui est "tout ou rien").
      Promise.allSettled(
        ASSETS.map(url => cache.add(url).catch(err => {
          console.warn('SW: fichier non mis en cache ->', url, err);
        }))
      )
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(cached => cached || fetch(e.request).catch(() =>
      // Hors ligne : la page d'accueil seulement pour une page, jamais à la place d'un son ou d'une image
      e.request.mode === 'navigate' ? caches.match('./index.html') : Response.error()))
  );
});
