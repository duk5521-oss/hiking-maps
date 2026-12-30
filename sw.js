// 신호가 없는 산에서도 지도가 열리게 한다.
// 처음 열 때 아래 파일을 전부 폰에 저장하고, 그다음부터는 인터넷이 되면 새 것을, 3초 안에 안 오면 저장된 것을 보여 준다 (지도 화면 기준. 공용 파일은 저장된 것을 먼저 쓰고 뒤에서 새로 받는다).
// 새 지도를 만들면 MAPS에 폴더 이름을 추가하고 VERSION을 올린다.
const VERSION = '2026-12-31a';
const MAPS = ['sorae', 'namhansanseong', 'jathyanggi'];
const CACHE = 'hiking-maps-' + VERSION, FONTS = 'hiking-maps-fonts';
const LIB = ['lib/three.module.min.js', 'lib/controls/OrbitControls.js', 'lib/utils/BufferGeometryUtils.js'];
const FILES = ['./', 'maps.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', ...LIB, ...MAPS.map((m) => m + '/')];
const FONT_CSS = 'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Instrument+Sans:wght@400;500;600;700&family=Instrument+Serif:ital@0;1&family=Noto+Serif+KR:wght@500;600&display=swap';
const WAIT = 3000;

self.addEventListener('install', (e) => e.waitUntil(
  caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
const saveFont = () => cacheFirst(new Request(FONT_CSS, { mode: 'no-cors' }), FONTS).catch(() => {});

self.addEventListener('activate', (e) => e.waitUntil(
  caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('hiking-maps-') && k !== CACHE && k !== FONTS).map((k) => caches.delete(k)))).then(() => self.clients.claim()).then(() => { saveFont(); })));

async function cacheFirst(req, name) {
  const c = await caches.open(name), hit = await c.match(req); if (hit) return hit;
  const r = await fetch(req); if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r;
}
async function netFirst(e) {
  const c = await caches.open(CACHE), key = new URL(e.request.url); key.search = ''; key.hash = ''; key.pathname = key.pathname.replace(/index\.html$/, '');
  const net = fetch(e.request.url, { cache: 'no-cache' }).then(async (r) => { if (r.ok && !r.redirected) await c.put(key.href, r.clone()); return r; });
  e.waitUntil(net.catch(() => {}));   // a slow answer still refreshes the saved copy
  const hit = await c.match(key.href); if (!hit) return net;
  if (e.request.mode !== 'navigate') return hit;   // small shared files: saved copy now, fresh copy next time
  const late = new Promise((ok) => setTimeout(() => ok(hit), WAIT));
  return Promise.race([net.then((r) => (r.ok ? r : hit), () => hit), late]);
}
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  // fonts only change the look: never let them hold the map up
  if (/(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) { e.respondWith(Promise.race([cacheFirst(e.request, FONTS).catch(() => Response.error()), new Promise((ok) => setTimeout(() => ok(Response.error()), WAIT))])); return; }
  if (u.origin !== location.origin) return;
  e.respondWith(u.pathname.includes('/lib/') ? cacheFirst(e.request, CACHE) : netFirst(e));
});
