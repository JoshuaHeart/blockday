// Quill Quest moved to https://joshuaheart.github.io/quillquest/.
// This worker replaces the old one that ran at this address and then removes itself, so nothing
// stale is served from here. It doesn't reload any page, and it leaves every cache alone; the
// new app cleans up its old caches.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => { event.waitUntil(self.registration.unregister()); });
