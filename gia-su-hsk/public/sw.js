/* Service worker: cho phép mở app khi mất mạng.
   Trang và file tĩnh: lấy mạng trước, lưu bản dự phòng; mạng quá 3 giây chưa trả xong thì dùng bản đã lưu. /api/ (gia sư AI) luôn đi qua mạng. */
const CACHE = "giasu-hsk-goc-v11";
/* Hai file nặng của tab Luyện nét: không vào SHELL, lưu khi dùng lần đầu, ở kho riêng để tăng CACHE không làm mất bản offline */
const CACHE_NET = "giasu-hsk-net-v1", FILE_NET = ["/data/net-chu.js", "/js/vendor/hanzi-writer.min.js"];
const SHELL = [
  "/", "/index.html", "/manifest.webmanifest", "/icon.svg", "/icon-maskable.svg", "/apple-touch-icon.png", "/app.css",
  "/data/tu-vung.js", "/data/phat-am.js", "/data/ngu-phap.js", "/data/ky-nang.js", "/data/loi-chao.js", "/data/ten-net.js", "/data/am-chu.js",
  "/js/loi.js", "/js/gia-su-ai.js", "/js/trang-chu.js", "/js/phat-am.js", "/js/tu-vung.js", "/js/ngu-phap.js",
  "/js/noi.js", "/js/luyen-net.js", "/js/viet.js", "/js/nghe.js", "/js/doc.js", "/js/tai-lieu.js", "/js/lo-trinh.js",
  "/js/thi-thu.js", "/js/tien-do.js", "/js/cai-dat.js", "/js/on-tap.js", "/js/khoi-dong.js"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== CACHE_NET).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin || url.pathname.startsWith("/api/")) return;
  const mang = fetch(e.request).then(async res => {
    // trang lỗi 5xx không được đè lên bản offline đang tốt. Chờ lưu xong mới trả: thân file kẹt giữa chừng cũng bị tính giờ
    if (res.ok) await caches.open(FILE_NET.includes(url.pathname) ? CACHE_NET : CACHE).then(c => c.put(e.request, res.clone())).catch(() => {});
    return res;
  });
  e.waitUntil(mang.catch(() => {})); // đã trả bản lưu thì vẫn tải tiếp để lần sau có bản mới
  e.respondWith(tra(e.request, mang));
});
const CHO = 3000;
let dungLuu = 0; // vừa phải chờ đủ 3 giây: đến giờ này thì lấy bản lưu ngay, để cả lượt mở app chỉ chờ một lần
async function tra(req, mang) {
  const cho = Date.now() < dungLuu ? 0 : CHO;
  try {
    if (await Promise.race([mang, new Promise(xong => setTimeout(xong, cho))])) return await mang;
    const luu = await caches.match(req);
    if (!luu) return await mang; // chưa có bản lưu thì đành chờ
    if (cho) dungLuu = Date.now() + 10000;
    return luu;
  } catch (err) { return (await caches.match(req)) || caches.match("/index.html"); }
}
