'use strict';
// Increment on release. Only retire DuongYuyan's previous versions after a full install.
const CACHE_NAME = 'duongyuyan-v4.5.6';
const CORE = [
  './index.html',
  './nguyet-thu-hsk.html',
  './moon-study.js?v=ffa3e2e286',
  './nt-dawn-1e27bf8938.webp',
  './nt-dawnp-e2b4c1b76a.webp',
  './nt-extras-0631cc46f6.webp',
  './nt-han-cc1b9ed77b.woff2',
  './nt-inter-ext-94a98d06ad.woff2',
  './nt-items-ada70be645.webp',
  './nt-night-813613282c.webp',
  './nt-nightp-c272ef76c1.webp',
  './nt-props-e50f47d618.webp',
  './nguyet-thu.webp?v=d13ce2d3f4',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './lune-tab.svg?v=37d55ff0d4',
  './mobile.webp?v=47bf4fbf99',
  './trung-thu-bia.avif?v=7fb00578b8',
  './trung-thu-bia.webp?v=15f66b5d3d',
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
  './culture.webp?v=3d55765c6d',
  './ba.webp?v=c00643bf82',
  './hen-tra.webp?v=3df7bacebb',
  './trung-thu.webp?v=1a4a3309d5',
  './noto-sans-sc-lesson.woff2?v=76bfe692ab',
  './noto-serif-sc-lesson.woff2?v=1aed836cea',
  './noto-serif-sc-home.woff2?v=364e98eca5',
  './noto-serif-sc-ui.woff2?v=4fe8d9beeb',
  './noto-serif-sc-reader.woff2?v=4bb076c03e',
  './noto-sans-sc-home.woff2?v=1d7b49de28',
  './noto-sans-sc-ui.woff2?v=22628161b3',
  './noto-sans-sc-reader.woff2?v=40edbe3d02',
  './trio-phone.webp?v=1588006818',
  './covers.webp?v=6e099a5c22',
  './trung-thu.avif?v=dbfab18375',
  './covers.avif?v=f3708baa54',
  './culture.avif?v=da8aa6a25f',
  './ld.svg?v=e36d69a729',
  './meo-ben-sach.webp?v=978ce5e72e',
  './colours-thumb.webp?v=d20c68314c',
  './colours.jpg?v=4f5504a815',
  './gced-thumb.webp?v=2853cc5b09',
  './gced.jpg?v=8537e5ab47',
  './trang.mp3?v=18d11c22b2',
  './thuyen.mp3?v=12a4159866',
  './hoa.mp3?v=b9af7c6318',
  './meo-zh.mp3?v=439f7b826b',
  './tra-zh.mp3?v=170cac2521',
  './hsk.json?v=cf64c13271',
  './oanh-1.mp3?v=c94ea3641f',
  './oanh-2.mp3?v=bddc95bdbd',
  './oanh-3.mp3?v=42459e1917',
  './oanh-4.mp3?v=1145ff065b',
  './oanh-5.mp3?v=f65a0c06f3',
  // Cache the landscape cover last. Portrait phones render from mobile.webp.
  './moon.webp?v=854c39d113'
];
// This list is regenerated with the exact hashed URLs and file sizes for Pages.
const PACKS = {
  "stories": {
    "./doi-dua.webp?v=c2904cc1b4": 453996,
    "./tam-bien.webp?v=1408ba7d0c": 465230,
    "./cua-b.webp?v=842fd565e8": 488512,
    "./truong-tho.webp?v=6733492db0": 471628,
    "./tach-tra.webp?v=ae865991e6": 490464,
    "./doi-dua-bia.webp?v=182fd2e3d9": 109116,
    "./tam-bien-bia.webp?v=6b09c01f04": 107180,
    "./cua-b-bia.webp?v=3df7cfd37b": 114130,
    "./truong-tho-bia.webp?v=dae31fa064": 134194,
    "./tach-tra-bia.webp?v=704c542876": 129072,
    "./doi-dua.avif?v=f1149dda9c": 272533,
    "./tam-bien.avif?v=852eb418d0": 283823,
    "./cua-b.avif?v=56744f7db8": 294457,
    "./truong-tho.avif?v=cf68f11db3": 279745,
    "./tach-tra.avif?v=d998ac7ee9": 285698,
    "./doi-dua-bia.avif?v=b61c143430": 62065,
    "./tam-bien-bia.avif?v=5d00fc9d1b": 65069,
    "./cua-b-bia.avif?v=e5ee0fb224": 67454,
    "./truong-tho-bia.avif?v=dd68184338": 70257,
    "./tach-tra-bia.avif?v=426545313c": 66200,
    "./trung-thu-1-an.mp3?v=ca7254dc76": 33328,
    "./trung-thu-2-me.mp3?v=b92b1d05c8": 38636,
    "./trung-thu-3-an.mp3?v=44a8bf2614": 43391,
    "./trung-thu-4-an.mp3?v=54213b4dd7": 29045,
    "./doi-dua-1-an.mp3?v=4e78616886": 27655,
    "./doi-dua-2-an.mp3?v=217dba4e6e": 37810,
    "./doi-dua-3-minh.mp3?v=04a189631d": 47680,
    "./doi-dua-4-minh.mp3?v=19857a2645": 44754,
    "./tam-bien-1-an.mp3?v=7468905280": 30912,
    "./tam-bien-2-an.mp3?v=8e9f342a14": 39076,
    "./tam-bien-3-minh.mp3?v=8b92bfe6eb": 53942,
    "./tam-bien-4-an.mp3?v=43b0bbc7a4": 42449,
    "./cua-b-1-an.mp3?v=2a7262a2db": 49561,
    "./cua-b-2-minh.mp3?v=3ea6f88781": 47725,
    "./cua-b-3-minh.mp3?v=5b6db4ca3e": 40418,
    "./cua-b-4-an.mp3?v=d849dd0277": 36704,
    "./truong-tho-1-minh.mp3?v=0902977fc8": 49458,
    "./truong-tho-2-an.mp3?v=a8336fc2cc": 29747,
    "./truong-tho-3-minh.mp3?v=3198d0849e": 47993,
    "./truong-tho-4-an.mp3?v=7c2dabb58f": 39776,
    "./tach-tra-1-an.mp3?v=d9f7860457": 25446,
    "./tach-tra-2-minh.mp3?v=d1cb12c959": 36880,
    "./tach-tra-3-an.mp3?v=2b33538597": 33171,
    "./tach-tra-4-minh.mp3?v=7c058f08a4": 37658
  },
  "lexicon": {
    "./lexicon.mp3?v=fc9893f8fa": 10129214
  }
};
// Keep opted-in files across app updates. Only current, content-versioned URLs are retained.
const MEDIA_CACHE = 'duongyuyan-media';
const scope = self.registration.scope;
const urlFor = path => new URL(path, scope);
const home = urlFor('./'), start = urlFor('./index.html');
const core = [home, ...CORE.map(urlFor)];
const media = Object.values(PACKS).flatMap(pack => Object.keys(pack).map(urlFor));
const files = new Map([...core, ...media].map(url => [url.pathname, url]));
const optional = new Set(media.map(url => url.href));
const jobs = new Map();

// Limit background transfers on mobile. A new worker activates only after
// every file has been cached. Reuse unchanged illustrations, fonts and data
// from a previous release even if the phone has cleared the HTTP cache.
async function fillCore(cache, urls, previous) {
  const pending = urls.slice();
  async function saveNext() {
    while (pending.length) {
      const url = pending.shift();
      const immutable = url.searchParams.has('v') || /-[a-f0-9]{10}\./.test(url.pathname);
      try {
        if (immutable && previous) {
          const saved = await previous.match(url);
          if (saved?.status === 200 && !saved.redirected) {
            await cache.put(url, saved);
            continue;
          }
        }
        await cache.add(new Request(url, {cache:immutable ? 'force-cache' : 'no-cache', priority:'low'}));
      } catch (error) {
        if (!immutable) throw error;
        // A cached error during deployment must not poison the next install.
        await cache.add(new Request(url, {cache:'reload', priority:'low'}));
      }
    }
  }
  await Promise.all(Array.from({length:Math.min(4,urls.length)}, saveNext));
}
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const old = (await caches.keys()).reverse().find(isPreviousVersion);
    const cache = await caches.open(CACHE_NAME);
    await fillCore(cache,CORE.map(urlFor),old && await caches.open(old));
    await cache.put(home, await cache.match(start));
    await self.skipWaiting();
  })());
});

function isPreviousVersion(key) {
  return /^duongyuyan-v\d+(?:\.\d+)*$/.test(key) && key !== CACHE_NAME;
}

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    const old = names.filter(isPreviousVersion);
    await Promise.all(old.map(key => caches.delete(key)));
    if (names.includes(MEDIA_CACHE)) {
      const cache = await caches.open(MEDIA_CACHE);
      const stale = (await cache.keys()).filter(req => !optional.has(req.url));
      await Promise.all(stale.map(req => cache.delete(req)));
    }
    await self.clients.claim();
  })());
});

async function entries(name) {
  const cache = await caches.open(name);
  return new Set((await cache.keys()).map(req => req.url));
}

// A mobile browser may reclaim just part of a cache while the app is closed.
// Refill only the missing resources, without invalidating the rest of the lesson.
async function repairCore() {
  const cache = await caches.open(CACHE_NAME);
  const saved = await entries(CACHE_NAME);
  const missing = CORE.map(urlFor).filter(url => !saved.has(url.href));
  if (missing.length) await fillCore(cache,missing);
  if (!saved.has(home.href)) await cache.put(home, await cache.match(start));
}
let repair;

async function report(clients, failed) {
  const [shell, saved] = await Promise.all([entries(CACHE_NAME), entries(MEDIA_CACHE)]);
  const ready = core.every(url => shell.has(url.href));
  const packs = {};
  for (const [id, pack] of Object.entries(PACKS)) {
    const complete = Object.keys(pack).every(path => saved.has(urlFor(path).href));
    packs[id] = {
      bytes: Object.values(pack).reduce((sum, n) => sum+n, 0),
      state: complete ? 'saved' : jobs.has(id) ? 'saving' : failed === id ? 'retry' : 'available'
    };
  }
  for (const client of clients) client.postMessage({type:'offline-state', ready, packs});
}

// At most three downloads at a time. Retain successful files when a connection fails.
async function download(id) {
  const cache = await caches.open(MEDIA_CACHE);
  const saved = await entries(MEDIA_CACHE);
  const remaining = Object.entries(PACKS[id]).filter(([path]) => !saved.has(urlFor(path).href));
  const controller = new AbortController();
  async function next() {
    while (remaining.length && !controller.signal.aborted) {
      const [path, bytes] = remaining.shift();
      const url = urlFor(path);
      const timer = setTimeout(() => controller.abort(), 90000);
      try {
        const response = await fetch(url, {signal:controller.signal, redirect:'error'});
        if (response.status !== 200) throw Error('Incomplete download');
        const body = await response.blob();
        if (body.size !== bytes) throw Error('Incorrect file length');
        await cache.put(url, new Response(body, {headers:{'Content-Type':body.type, 'Content-Length':String(bytes)}}));
      } catch (error) {
        controller.abort();
        throw error;
      } finally {
        clearTimeout(timer);
      }
    }
  }
  const results = await Promise.allSettled(Array.from({length:Math.min(3,remaining.length)}, next));
  if (results.some(r => r.status === 'rejected')) throw Error('Download interrupted');
}

self.addEventListener('message', event => {
  const {type, id} = event.data || {};
  if (!event.source || !['offline-status','offline-save','offline-repair'].includes(type)) return;
  event.waitUntil((async () => {
    let failed;
    if (type === 'offline-save') {
      if (!Object.hasOwn(PACKS, id)) return;
      if (!jobs.has(id)) jobs.set(id, download(id).finally(() => jobs.delete(id)));
      try { await jobs.get(id); } catch { failed = id; }
    }
    if (type === 'offline-repair') {
      repair ??= repairCore().finally(() => { repair = null; });
      await repair;
    }
    const clients = type === 'offline-status' ? [event.source] : await self.clients.matchAll();
    await report(clients, failed);
  })().catch(() => event.source.postMessage({type:'offline-error', id})));
});

// Media elements (notably Safari) probe with bytes=0-1, then request a larger slice.
// The HSK player also reads individual clips from the single long audio recording.
async function audioResponse(response, range) {
  const data = await response.blob();
  const headers = new Headers({'Content-Type':'audio/mpeg','Accept-Ranges':'bytes'});
  const match = range?.match(/^bytes=(\d*)-(\d*)$/i);
  if (!match || (!match[1] && !match[2])) {
    headers.set('Content-Length', String(data.size));
    return new Response(data, {headers});
  }
  const first = match[1] ? Number(match[1]) : Math.max(0, data.size - Number(match[2]));
  const last = match[1] && match[2] ? Math.min(Number(match[2]), data.size-1) : data.size-1;
  if (first > last || first >= data.size) {
    headers.set('Content-Range', 'bytes */'+data.size);
    return new Response(null, {status:416, headers});
  }
  headers.set('Content-Range', 'bytes '+first+'-'+last+'/'+data.size);
  headers.set('Content-Length', String(last-first+1));
  return new Response(data.slice(first,last+1), {status:206, headers});
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  const key = files.get(url.pathname);
  // A failed preload can outlive a network outage. Retries of the same
  // data version should also work if the offline cache has since recovered.
  if (url.pathname === urlFor('./moon-study.js').pathname) url.searchParams.delete('retry');
  if (url.origin !== home.origin || !key || (key.search && url.search && key.search !== url.search)) return;
  const audio = key.pathname.endsWith('.mp3');
  const range = request.headers.get('Range');
  if (range && !audio) return;
  event.respondWith((async () => {
    const extra = optional.has(key.href);
    const cached = await caches.match(key, {cacheName:extra ? MEDIA_CACHE : CACHE_NAME}).catch(() => null);
    if (cached) return audio ? audioResponse(cached, range) : cached;
    let response;
    try {
      response = await fetch(request);
    } catch (error) {
      // A restored note can prefetch a clip before offline status arrives.
      // Let the reader choose device speech when the optional pack is missing.
      if (extra && audio) return new Response(null, {status:503, headers:{'Cache-Control':'no-store'}});
      throw error;
    }
    // Never turn normal streaming or a range request into a full download.
    if (!extra && !range && response.status === 200 && !response.redirected) {
      try {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(key, response.clone());
      } catch (_) { /* A storage limit must not block online reading. */ }
    }
    return response;
  })());
});
