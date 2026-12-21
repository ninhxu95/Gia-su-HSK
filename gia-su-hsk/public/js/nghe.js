/* Trang Nghe. */

/* ---------- Nghe ---------- */
VIEWS.listening = () => {
  const list = byLv(LISTENING), L = list.find(x => x.id === sub.lid) || list[0];
  sub.ls = sub.ls && sub.ls.id === L.id ? sub.ls : { id: L.id, ans: {}, done: false, plays: 0, score: 0 };
  const st = sub.ls;
  return lvBarHTML() + lessonChips(list, L, "lid") + `
  <div class="grid g2" style="margin-top:16px;align-items:start">
    <div class="card">
      <p class="eyebrow">Bài nghe HSK ${L.lv} · ${L.lines.length} lượt lời</p>
      <h3 style="font-family:var(--display);font-size:22px">${L.ten}</h3>
      <div class="player"><button class="btn jade" id="lsPlay" style="font-size:17px;padding:14px 24px">▶ ${st.plays ? "Nghe lại" : "Nghe hội thoại"}</button>
        <button class="btn ghost" id="lsStop">■ Dừng</button><span class="small muted">Đã nghe ${st.plays} lần · tốc độ ${S.settings.rate}x</span></div>
      <div class="wave" id="lsWave">${L.lines.map((l, i) => `<i class="${l.ai}" data-line="${i}"></i>`).join("")}</div>
      <div class="small muted">Giọng trầm là nam (男), giọng cao là nữ (女). Trên laptop nên đổi tốc độ 0.6x ở thanh trên cùng nếu nghe chưa kịp.</div>
      ${st.done ? `<div class="info-block"><p class="eyebrow">Transcript · bấm câu để nghe lại</p>
        ${L.lines.map(l => `<div class="tline"><span class="who ${l.ai}">${l.ai === "nam" ? "男" : "女"}</span><div style="flex:1;min-width:0">${sentenceLine(l.h, l.p, l.n)}</div></div>`).join("")}</div>` : `<div class="empty" style="margin-top:14px">Transcript (chữ Hán + pinyin + dịch) sẽ hiện sau khi nộp bài.</div>`}
    </div>
    <div class="card"><div class="row"><h3>Câu hỏi</h3><span class="spacer"></span>${st.done ? `<span class="pill hsk">${st.score}/${L.qs.length}</span>` : ""}</div>
      ${L.qs.map((q, i) => questionHTML(q, `${L.id}-${i}`, st)).join("")}
      <div class="row" style="margin-top:14px">${st.done ? `<button class="btn ghost" id="lsRedo">Làm lại bài này</button>` : `<button class="btn seal" id="lsSubmit">Nộp bài</button>`}</div>
    </div>
  </div>`;
};
VIEWS.listening_after = v => {
  const L = LISTENING.find(x => x.id === sub.ls.id), st = sub.ls;
  v.querySelectorAll("[data-lid]").forEach(b => b.onclick = () => { window.speechSynthesis?.cancel(); sub.lid = b.dataset.lid; render(); });
  bindQuestions(v, st);
  v.querySelector("#lsPlay").onclick = () => {
    st.plays++; $("#lsPlay").textContent = "▶ Nghe lại";
    v.querySelector(".player .muted").textContent = `Đã nghe ${st.plays} lần · tốc độ ${S.settings.rate}x`;
    speakSeq(L.lines, { onLine: i => document.querySelectorAll("#lsWave i").forEach((el, k) => el.classList.toggle("on", k === i)),
      onEnd: () => document.querySelectorAll("#lsWave i").forEach(el => el.classList.remove("on")) });
  };
  v.querySelector("#lsStop").onclick = () => { window.speechSynthesis?.cancel(); document.querySelectorAll("#lsWave i").forEach(el => el.classList.remove("on")); };
  const sb = v.querySelector("#lsSubmit");
  if (sb) sb.onclick = () => {
    if (L.qs.some((q, i) => st.ans[`${L.id}-${i}`] == null || st.ans[`${L.id}-${i}`] === "")) return toast("Bạn còn câu chưa trả lời.");
    st.score = scoreQuestions(L.qs, st, "listening", i => `${L.id}-${i}`, `Bài nghe "${L.ten}"`);
    st.done = true; S.done[L.id] = st.score; logActivity("sk_listening"); render();
  };
  const rd = v.querySelector("#lsRedo"); if (rd) rd.onclick = () => { sub.ls = null; render(); };
};

