// Replaces the previous site's offline service worker: clears its cache, then removes itself.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    // Only this site's old caches; other projects share this origin.
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.includes('gatsby-plugin-offline')).map(k => caches.delete(k)));
    await self.registration.unregister();
    const pages = await self.clients.matchAll({ type: 'window' });
    pages.forEach(page => page.navigate(page.url));
  })());
});
