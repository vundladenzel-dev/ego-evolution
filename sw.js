// Offline cache for the standalone PWA build (never registered inside claude.ai).
// The build stamps the cache version and the precache list (see vite.config.ts).
const CACHE = 'ego-evolution-ffa74e2ab15a'
const PRECACHE = ["./","./apple-touch-icon.png","./assets/Athlete3D-CoJWMVJ1.js","./assets/FaceScan-GGztiOr3.js","./assets/Football-Ckmb_apC.js","./assets/chakra-petch-latin-500-normal-BR1ody1F.woff2","./assets/chakra-petch-latin-600-normal-DVQm9bgb.woff2","./assets/chakra-petch-latin-700-normal-CnDBPjkL.woff2","./assets/content-BF24K7i4.js","./assets/example-CsvR-cfB.js","./assets/exo-2-latin-wght-italic-9qdPE589.woff2","./assets/exo-2-latin-wght-normal-CQ1lLIdm.woff2","./assets/index-DPo5vBwA.css","./assets/index-rrFg1sAk.js","./assets/react-_qorSlst.js","./assets/saira-latin-standard-italic-wJlFlYW8.woff2","./assets/saira-latin-standard-normal-X2eA-qfZ.woff2","./assets/three.module-CRZOFrDT.js","./icon-192.png","./icon-512.png","./icon.svg","./index.html","./manifest.webmanifest","./tutorial.mp4"]
const LIST = Array.isArray(PRECACHE) ? PRECACHE : ['./', './index.html']

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(LIST)).then(() => self.skipWaiting()))
})
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('ego-evolution-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()))
})
self.addEventListener('fetch', (e) => {
  const req = e.request
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return
  if (req.mode === 'navigate') {
    // network first, so a new build is picked up; the cached shell when offline
    e.respondWith(fetch(req).then((r) => {
      if (r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put('./index.html', copy)) }
      return r
    }).catch(() => caches.match('./index.html', { ignoreVary: true })))
    return
  }
  // Safari plays video only through byte-range (206) responses, so serve ranges from the cache
  const range = req.headers.get('range')
  if (range) {
    e.respondWith(caches.match(req.url, { ignoreVary: true, ignoreSearch: true }).then(async (hit) => {
      if (!hit) return fetch(req)
      const buf = await hit.arrayBuffer()
      const m = /bytes=(\d*)-(\d*)/.exec(range) || []
      const start = m[1] ? +m[1] : 0
      const end = m[2] ? Math.min(+m[2], buf.byteLength - 1) : buf.byteLength - 1
      return new Response(buf.slice(start, end + 1), { status: 206, headers: { 'Content-Type': hit.headers.get('Content-Type') || 'video/mp4', 'Content-Range': `bytes ${start}-${end}/${buf.byteLength}`, 'Content-Length': String(end - start + 1), 'Accept-Ranges': 'bytes' } })
    }))
    return
  }
  // ignoreVary: servers often send `Vary: Origin`, and module scripts carry an Origin
  // header the precache requests did not; the files are content-hashed, so it is safe
  e.respondWith(caches.match(req, { ignoreVary: true }).then((hit) => hit || fetch(req).then((r) => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(req, copy)) }
    return r
  })))
})
