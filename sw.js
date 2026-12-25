// LETODEN app shell: lets the app open without internet and show the offline screen.
// Change VERSION whenever you edit index.html, so devices pick up the new version.
// Other apps on the same github.io site share this browser storage, so this file
// only ever touches caches whose names start with "letoden-" and pages inside its own folder.
const VERSION = 'letoden-v13';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-touch-icon.png', 'icons/logo.png', 'icons/mark.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('letoden-') && k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;      // school data always goes live to Google
  if (!url.pathname.startsWith(new URL(self.registration.scope).pathname)) return;    // leave other apps on this site alone
  if (e.request.mode === 'navigate') {
    // newest page when online, saved copy when offline
    e.respondWith(
      fetch(e.request)
        .then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put('index.html', copy)); return r; })
        .catch(() => caches.open(VERSION).then(c => c.match('index.html')))
    );
    return;
  }
  e.respondWith(caches.open(VERSION).then(c => c.match(e.request)).then(hit => hit || fetch(e.request)));
});
