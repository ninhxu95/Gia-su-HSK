/* Trang Nghe. */

/* ---------- Nghe ---------- */
/* Hướng dẫn cố định khi máy không đọc được tiếng Trung; rỗng khi có giọng hoặc còn chờ danh sách giọng (giongTT, loi.js) */
function giongHTML() {
  const tt = giongTT();
  if (tt === "khong") return `<div class="ai-box err"><b>Trình duyệt này không đọc to được</b><div class="small ink2">Hãy mở app bằng Safari, Chrome hoặc Edge bản mới.</div></div>`;
  if (tt !== "thieu") return "";
  return `<div class="ai-box err"><b>Máy chưa có giọng tiếng Trung</b>
    <div class="small ink2">Cài giọng rồi mới nghe được bài này:</div>
    <ul class="np small">
      <li><b>iPhone, iPad:</b> Cài đặt → Trợ năng → Đọc & Nói (Read & Speak; máy cũ: Nội dung được nói) → Giọng nói → Tiếng Trung → tải một giọng.</li>
      <li><b>Android:</b> Cài đặt → Hỗ trợ tiếp cận → Chuyển văn bản sang lời nói → chọn công cụ của Google → Cài đặt dữ liệu thoại → Tiếng Trung.</li>
      <li><b>Windows:</b> Cài đặt → Thời gian & ngôn ngữ → Giọng nói (Speech) → Quản lý giọng nói → Thêm giọng nói → Chinese (Simplified, China).</li>
      <li><b>macOS:</b> Cài đặt hệ thống → Trợ năng → Đọc & Nói (Read & Speak) → nút ⓘ cạnh Giọng hệ thống → Quản lý giọng nói → tải giọng Tiếng Trung.</li>
    </ul>
    <div class="small ink2">Cài xong, đóng hẳn trình duyệt hoặc app rồi mở lại. Tên mục có thể khác một chút tùy máy.</div></div>`;
}
VIEWS.listening = () => {
  const list = byLv(LISTENING), L = baiMo(list, "nghe-", sub.lid, sub.ls?.id);
  const st = sub.ls = (sub.nghe ||= {})[L.id] ||= moBai("nghe-", L);
  return lvBarHTML() + doCapKhac("nghe-") + lessonChips(list, L, "lid") + `
  <div class="grid g2" style="margin-top:16px;align-items:start">
    <div class="card">
      <p class="eyebrow">Bài nghe HSK ${L.lv} · ${L.lines.length} lượt lời</p>
      <h3 style="font-family:var(--display);font-size:22px">${L.ten}</h3>
      <div class="player"><button class="btn jade" id="lsPlay" style="font-size:17px;padding:14px 24px">▶ ${st.plays ? "Nghe lại" : "Nghe hội thoại"}</button>
        <button class="btn ghost" id="lsStop">■ Dừng</button><span class="small muted">Đã nghe <span id="lsPlays">${st.plays}</span> lần · tốc độ <span id="lsRate">${S.settings.rate}x</span></span></div>
      <div id="lsGiong" role="status">${giongHTML()}</div>
      <div class="wave" id="lsWave">${L.lines.map((l, i) => `<i class="${l.ai}" data-line="${i}"></i>`).join("")}</div>
      <div class="small muted">Giọng trầm là nam (男), giọng cao là nữ (女). Trên laptop nên đổi tốc độ 0.6x ở thanh trên cùng nếu nghe chưa kịp.</div>
      ${st.done ? `<div class="info-block"><p class="eyebrow">Transcript · bấm câu để nghe lại</p>
        ${L.lines.map(l => `<div class="tline"><span class="who ${l.ai}">${l.ai === "nam" ? "男" : "女"}</span><div style="flex:1;min-width:0">${sentenceLine(l.h, l.p, l.n)}</div></div>`).join("")}</div>` : `<div class="empty" style="margin-top:14px">Transcript (chữ Hán + pinyin + dịch) sẽ hiện sau khi nộp bài.</div>`}
    </div>
    <div class="card"><div class="row"><h3>Câu hỏi</h3><span class="spacer"></span>${st.done ? `<span class="pill hsk" data-doc>Đúng ${st.score}/${L.qs.length}</span>` : ""}</div>
      ${L.qs.map((q, i) => questionHTML(q, `${L.id}-${i}`, st)).join("")}
      <div class="row" style="margin-top:14px">${st.done ? `<button class="btn ghost" id="lsRedo">Làm lại bài này</button>` : `<button class="btn seal" id="lsSubmit">Nộp bài</button>`}</div>
      ${st.done ? buocTiepHTML() : ""}
    </div>
  </div>`;
};
VIEWS.listening_after = v => {
  const L = LISTENING.find(x => x.id === sub.ls.id), st = sub.ls;
  v.querySelectorAll("[data-lid]").forEach(b => b.onclick = () => { window.speechSynthesis?.cancel(); sub.lid = b.dataset.lid; render(); });
  bindQuestions(v, st, "nghe-");
  v.querySelector("#lsPlay").onclick = () => {
    const doc = speakSeq(L.lines, { onLine: i => document.querySelectorAll("#lsWave i").forEach((el, k) => el.classList.toggle("on", k === i)),
      onEnd: () => document.querySelectorAll("#lsWave i").forEach(el => el.classList.remove("on")) });
    if (!doc) return $("#lsGiong").scrollIntoView({ block: "nearest" }); // không đọc được thì không tính là đã nghe
    st.plays++; $("#lsPlay").textContent = "▶ Nghe lại";
    $("#lsPlays").textContent = st.plays;
  };
  v.querySelector("#lsStop").onclick = () => { window.speechSynthesis?.cancel(); document.querySelectorAll("#lsWave i").forEach(el => el.classList.remove("on")); };
  const sb = v.querySelector("#lsSubmit");
  if (sb) sb.onclick = () => {
    if (L.qs.some((q, i) => st.ans[`${L.id}-${i}`] == null || st.ans[`${L.id}-${i}`] === "")) return toast("Bạn còn câu chưa trả lời.");
    st.score = scoreQuestions(L.qs, st, "listening", i => `${L.id}-${i}`, `Bài nghe "${L.ten}"`);
    st.done = true; S.done[L.id] = st.score; logActivity("sk_listening"); render();
  };
  const rd = v.querySelector("#lsRedo"); if (rd) rd.onclick = () => { delete sub.nghe[L.id]; render(); };
};

