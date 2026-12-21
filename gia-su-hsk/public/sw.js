/* Service worker: cho phép mở app khi mất mạng.
   Trang và file tĩnh: lấy mạng trước, lưu bản dự phòng. /api/ (gia sư AI) luôn đi qua mạng. */
const CACHE = "giasu-hsk-goc-v6";
const SHELL = [
  "/", "/index.html", "/manifest.webmanifest", "/icon.svg", "/icon-maskable.svg", "/apple-touch-icon.png", "/app.css",
  "/data/tu-vung.js", "/data/phat-am.js", "/data/ngu-phap.js", "/data/ky-nang.js", "/data/loi-chao.js",
  "/js/loi.js", "/js/gia-su-ai.js", "/js/trang-chu.js", "/js/phat-am.js", "/js/tu-vung.js", "/js/ngu-phap.js",
  "/js/noi.js", "/js/viet.js", "/js/nghe.js", "/js/doc.js", "/js/tai-lieu.js", "/js/lo-trinh.js",
  "/js/thi-thu.js", "/js/tien-do.js", "/js/on-tap.js", "/js/khoi-dong.js"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin || url.pathname.startsWith("/api/")) return;
  e.respondWith(
    fetch(e.request)
      .then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return res; })
      .catch(() => caches.match(e.request).then(r => r || caches.match("/index.html")))
  );
});
