'use strict';
// Increment on release. Only retire DuongYuyan's previous versions after a full install.
const CACHE_NAME = 'duongyuyan-v3';
const CORE = [
  './index.html',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './lune-tab.svg?v=37d55ff0d4',
  './moon.webp?v=854c39d113',
  './mobile.webp?v=47bf4fbf99',
  './inter-latin-ext-wght-normal.woff2?v=1e7cf63ff6',
  './inter-vietnamese-wght-normal.woff2?v=30f0e4a158',
  './inter-latin-wght-normal.woff2?v=547e20084d',
  './jetbrains-mono-latin-ext-400-normal.woff2?v=7d47fe499f',
  './jetbrains-mono-vietnamese-400-normal.woff2?v=37fc88fe8f',
  './jetbrains-mono-latin-400-normal.woff2?v=bec5cb12f6',
  './noto-serif-sc.woff2?v=9438611235',
  './noto-sans-sc.woff2?v=3e67e4fc37',
  './cormorant-garamond-vietnamese-wght-normal.woff2?v=4db375c94d',
  './cormorant-garamond-latin-wght-normal.woff2?v=b87513ff7a',
  './cormorant-garamond-vietnamese-wght-italic.woff2?v=62760798f3',
  './cormorant-garamond-latin-wght-italic.woff2?v=fabf122f73',
  './trio.webp?v=dda6a501b7',
  './trung-thu.webp?v=1a4a3309d5',
  './noto-sans-sc-lesson.woff2?v=a426705b1a',
  './noto-serif-sc-lesson.woff2?v=76ea5702f9',
  './noto-serif-sc-home.woff2?v=364e98eca5',
  './noto-serif-sc-ui.woff2?v=4fe8d9beeb',
  './noto-serif-sc-reader.woff2?v=cc42e5266d',
  './noto-sans-sc-home.woff2?v=1d7b49de28',
  './noto-sans-sc-ui.woff2?v=22628161b3',
  './noto-sans-sc-reader.woff2?v=edac4e9447',
  './trio-phone.webp?v=1588006818',
  './trung-thu.avif?v=dbfab18375',
  './ld.svg?v=e36d69a729',
  './hsk.json?v=cf64c13271'
];
const scope = self.registration.scope;
const home = new URL('./', scope);
const start = new URL('./index.html', scope);
const files = new Map(CORE.map(path => {
  const url = new URL(path, scope);
  return [url.pathname, url];
}));

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // Fetch the two entry points only once. addAll is atomic on failed downloads.
    await cache.addAll(CORE.map(path => new Request(new URL(path, scope), {cache:'no-cache'})));
    await cache.put(home, await cache.match(start));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const old = (await caches.keys()).filter(key => /^duongyuyan-v\d+$/.test(key) && key !== CACHE_NAME);
    await Promise.all(old.map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || request.headers.has('Range')) return;
  const url = new URL(request.url);
  if (url.origin !== home.origin) return;
  // Only the two SPA entry points and explicitly listed files belong to this worker.
  const key = url.pathname === home.pathname ? home : files.get(url.pathname);
  if (!key || (key.search && url.search && key.search !== url.search)) return;
  event.respondWith((async () => {
    const cached = await caches.match(key, {cacheName:CACHE_NAME}).catch(() => null);
    if (cached) return cached;
    const response = await fetch(request);
    if (response.status === 200 && !response.redirected) {
      try {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(key, response.clone());
      } catch (_) { /* A storage limit must not block online reading. */ }
    }
    return response;
  })());
});
