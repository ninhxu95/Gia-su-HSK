/* Khởi động: gắn nút trên thanh trên cùng, nạp tiến độ, vẽ trang đầu, đăng ký service worker. */

/* ============================================================
   KHỞI ĐỘNG
   ============================================================ */
document.addEventListener("click", e => {
  if (e.target.closest("[data-them]")) return moThem();
  const g = e.target.closest("[data-go]"); if (g) { go(g.dataset.go); return; }
  const s = e.target.closest("[data-say]"); if (s) { speak(s.dataset.say); if (e.detail) s.blur(); } // bấm chuột thì bỏ focus, để Space vẫn lật thẻ
});
$("#pyBtn").onclick = () => { S.settings.pinyin = !S.settings.pinyin; Store.save(); applySettings(); };
function doiMau() { S.settings.color = !S.settings.color; Store.save(); applySettings(); } // dùng cả ở bảng "Thêm"
$("#colorBtn").onclick = doiMau;
$("#themeBtn").onclick = () => { S.settings.theme = S.settings.theme === "dark" ? "light" : "dark"; Store.save(); applySettings(); };
/* Tên mục của thanh bên: đặt ngang giữa icon, tính theo màn hình vì thanh bên có thể đang cuộn */
["mouseover", "focusin"].forEach(t => $("#side").addEventListener(t, e => {
  const b = e.target.closest(".nav-item"); if (!b) return;
  const r = b.getBoundingClientRect(); b.lastElementChild.style.top = r.top + r.height / 2 + "px";
}));
function doiTocDo(rate) {
  S.settings.rate = rate; Store.save(); applySettings();
  const nhan = $("#lsRate"); if (nhan) nhan.textContent = `${rate}x`;
  const giong = window.speechSynthesis;
  if (!giong?.speaking && !giong?.pending) speak("你好"); // đang phát thì không đọc thử, kẻo ngắt
}
document.querySelectorAll("#rateSeg button").forEach(b => b.onclick = () => doiTocDo(+b.dataset.r));
$("#rateCycle").onclick = () => { const r = [0.6, 0.8, 1]; doiTocDo(r[(r.indexOf(S.settings.rate) + 1) % 3]); };
addEventListener("keydown", e => { if (e.key === "Escape" && !e.isComposing && e.keyCode !== 229) closeModal(); }); // 229: Safari, phím kết thúc ghép chữ

/* Đầu trang: cuộn xuống thì ẩn (body.an-top), cuộn lên hoặc focus vào thì hiện; đang gõ ở ô tìm thì không ẩn.
   Bỏ qua nhích dưới 8px do tay run, và đoạn iPhone nảy quá cuối trang */
let topY = scrollY;
addEventListener("scroll", () => {
  const y = Math.min(scrollY, document.documentElement.scrollHeight - innerHeight), xuong = y > topY;
  if (Math.abs(y - topY) < 8) return;
  topY = y;
  if (!xuong || y <= 80) document.body.classList.remove("an-top");
  else if (!$(".tim :focus")) document.body.classList.add("an-top");
}, { passive: true });
$(".topbar").addEventListener("focusin", () => document.body.classList.remove("an-top"));
/* Ô tìm ở đầu trang: Enter là mở danh sách từ với từ khóa đó, bỏ bộ lọc cũ */
$(".tim").addEventListener("submit", e => {
  e.preventDefault();
  const o = e.target.q, q = o.value;
  o.value = ""; o.blur(); // blur: hạ bàn phím ảo
  go("vocab", { vtab: "list", q, topic: "all", lv: 0, vlimit: PAGE });
  docLen(`${filteredWords().length} từ`);
});

S = mergeState(Store.load()); today();
Object.entries(S.extra || {}).forEach(([h, x]) => WORD[h] && theHienDuoc(x) && Object.assign(WORD[h], x)); // thẻ từ gia sư đã soạn
document.body.classList.toggle("framed", IN_FRAME);
route = hashRoute(); // tải lại hoặc mở link có hash thì vào đúng trang
try { const [r, l] = (sessionStorage.getItem(KEY_XEM) || "").split(":"); if (r === route && LV_GOAL[l] && +l !== curLv()) sub.xem = +l; } catch (e) {} // đang xem bài cấp khác
updateTutor(); render(); checkAI();
if (!today().chao) showGreeting(); // lời chào: lần mở app đầu tiên trong ngày

if ("serviceWorker" in navigator && location.protocol === "https:" && !IN_FRAME) navigator.serviceWorker.register("/sw.js").catch(() => {});
