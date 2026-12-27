/* Trang Đọc. */

/* ---------- Đọc ---------- */
VIEWS.reading = () => {
  const list = byLv(READING), R = baiMo(list, "doc-", sub.rid, sub.rd?.id);
  sub.rd = (sub.docBai ||= {})[R.id] ||= moBai("doc-", R);
  const st = sub.rd, tk = st.tok != null ? R.t[st.tok] : null;
  const oi = R.qs.findIndex(q => q.k === "order"), okey = `r-${R.id}-order`;
  if (oi >= 0) OW_CHECK[okey] = ans => { const ok = ans.every((v, i) => v === i); if (!sub.ow[okey].tried) { sub.ow[okey].tried = true; skill("reading", ok); }
    return { ok, msg: ok ? "✓ Đúng thứ tự." : "Chưa đúng, đọc lại bài xem câu nào đến trước nhé." }; };
  // mỗi từ gộp với dấu câu theo sau thành một nhóm không ngắt, kẻo dấu câu rơi xuống đầu dòng
  const passage = R.t.map((t, i) => typeof t === "string" ? `<span>${t}</span>` :
    `${i ? "</span>" : ""}<span class="tok-nhom"><button class="tok ${st.tok === i ? "on" : ""}" data-tok="${i}">${rubyHTML(t[0], t[1], { speakable: false })}</button>`).join("") + "</span>";
  return lvBarHTML() + doCapKhac("doc-") + lessonChips(list, R, "rid") + `
  <div class="grid g2" style="margin-top:16px;align-items:start">
    <div class="card stick">
      <p class="eyebrow">Bài đọc HSK ${R.lv} · bấm vào từ để xem nghĩa</p>
      <h3 style="font-family:var(--display);font-size:22px">${R.ten}</h3>
      <div class="lookup">${tk ? `${speakBtn(tk[0])}<b class="zh" style="font-size:22px">${tk[0]}</b>${pyHTML(tk[1])}${(tk[3] || WORD[tk[0]]?.hv) ? `<span class="small" style="color:var(--gold-ink);font-weight:700">${esc(tk[3] || WORD[tk[0]].hv)}</span>` : ""}<span class="ink2">— ${esc(tk[2])}</span>
        ${WORD[tk[0]] ? `<button class="btn sm ghost" data-openw="${tk[0]}">Xem thẻ từ</button>` : ""}` : `<span class="muted small">👆 Bấm một từ trong bài để xem pinyin và nghĩa</span>`}</div>
      <div class="passage">${passage}</div>
      <div class="row" style="margin-top:10px"><button class="btn sm ghost" data-say="${esc(R.t.map(t => typeof t === "string" ? t : t[0]).join(""))}">🔊 Nghe cả bài</button></div>
      ${st.done ? `<div class="info-block"><p class="eyebrow">Bản dịch</p><div class="small ink2">${esc(R.dich)}</div></div>` : ""}
    </div>
    <div class="card"><div class="row"><h3>Câu hỏi</h3><span class="spacer"></span>${st.done ? `<span class="pill hsk" data-doc>Đúng ${st.score}/${R.qs.length}</span>` : ""}</div>
      ${R.qs.map((q, i) => q.k === "order" ? `<div class="qbox"><div class="small muted">${esc(q.q.n)}</div><div style="margin-top:8px">${owHTML(okey, q.s, { exam: st.done, done: st.done })}</div>
          ${st.done ? `<div class="small ink2">${esc(q.gt)}</div>` : ""}</div>` : questionHTML(q, `${R.id}-${i}`, st)).join("")}
      <div class="row" style="margin-top:14px">${st.done ? `<button class="btn ghost" id="rdRedo">Làm lại bài này</button>` : `<button class="btn seal" id="rdSubmit">Nộp bài</button>`}</div>
    </div>
  </div>`;
};
VIEWS.reading_after = v => {
  const R = READING.find(x => x.id === sub.rd.id), st = sub.rd, okey = `r-${R.id}-order`;
  v.querySelectorAll("[data-rid]").forEach(b => b.onclick = () => { sub.rid = b.dataset.rid; render(); });
  v.querySelectorAll("[data-tok]").forEach(b => b.onclick = () => { st.tok = +b.dataset.tok; render(); speak(R.t[st.tok][0]);
    const o = v.querySelector(".lookup"), y = v.querySelector(".tok.on").getBoundingClientRect().top - 6;
    // màn hẹp: ô tra dính ở trên, có nghĩa thì cao thêm và có thể che từ vừa bấm. Cuộn lên thì đầu trang hiện lại, đẩy ô tra xuống: chừa cả hai
    if (y < o.getBoundingClientRect().bottom) scrollBy(0, y - o.offsetHeight - parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop));
  });
  v.querySelectorAll("[data-openw]").forEach(b => b.onclick = () => openWord(b.dataset.openw));
  bindQuestions(v, st, "doc-");
  v.querySelectorAll(`[data-ow="${okey}"]`).forEach(b => b.onclick = () => { st.cau = R.qs.findIndex(q => q.k === "order"); }); // ghép mảnh do loi.js xử lý sau đó
  const sb = v.querySelector("#rdSubmit");
  if (sb) sb.onclick = () => {
    const oq = R.qs.find(q => q.k === "order"), ow = sub.ow?.[okey];
    if (R.qs.some((q, i) => q.k !== "order" && st.ans[`${R.id}-${i}`] == null) || (oq && ow.ans.length < oq.s.length)) return toast("Bạn còn câu chưa trả lời.");
    st.score = scoreQuestions(R.qs, st, "reading", i => `${R.id}-${i}`, `Bài đọc "${R.ten}"`);
    if (oq) { // chấm câu sắp xếp khi nộp
      const ok = OW_CHECK[okey](ow.ans).ok;
      ow.res = ok ? "ok" : "bad"; ow.msg = ok ? "✓ Đúng thứ tự." : `✗ Sai. Đáp án: ${oq.s.join("。")}。`;
      if (ok) st.score++;
    }
    st.done = true; S.done[R.id] = st.score; logActivity("sk_reading"); render();
  };
  const rd = v.querySelector("#rdRedo"); if (rd) rd.onclick = () => { delete sub.docBai[R.id]; render(); };
};

