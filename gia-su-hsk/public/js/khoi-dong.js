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
$("#colorBtn").onclick = () => { S.settings.color = !S.settings.color; Store.save(); applySettings(); };
$("#themeBtn").onclick = () => { S.settings.theme = S.settings.theme === "dark" ? "light" : "dark"; Store.save(); applySettings(); };
document.querySelectorAll("#rateSeg button").forEach(b => b.onclick = () => { S.settings.rate = +b.dataset.r; Store.save(); applySettings(); speak("你好"); });
$("#rateCycle").onclick = () => { const r = [0.6, 0.8, 1]; S.settings.rate = r[(r.indexOf(S.settings.rate) + 1) % 3]; Store.save(); applySettings(); speak("你好"); };
addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

S = mergeState(Store.load()); today();
Object.entries(S.extra || {}).forEach(([h, x]) => WORD[h] && Object.assign(WORD[h], x)); // thẻ từ gia sư đã soạn
document.body.classList.toggle("framed", IN_FRAME);
route = hashRoute(); // tải lại hoặc mở link có hash thì vào đúng trang
updateTutor(); render(); checkAI();
showGreeting(); // lời chào: một lần mỗi lần mở app, chuyển trang không hiện lại

if ("serviceWorker" in navigator && location.protocol === "https:" && !IN_FRAME) navigator.serviceWorker.register("/sw.js").catch(() => {});
