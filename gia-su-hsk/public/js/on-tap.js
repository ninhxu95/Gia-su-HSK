/* Màn "Ôn hôm nay": từ đến hạn + mục đến hạn trong sổ lỗi, chấm 3 nút Quên / Khó / Nhớ.
   Lịch ôn: gradeWord (từ) và gradeMistake (sổ lỗi) trong loi.js. Flashcard thường vẫn giữ 4 nút. */

/* shortcut: mỗi lượt tối đa 30 từ + 20 lỗi cho vừa một buổi; muốn ôn hết thì bấm "Ôn tiếp" */
function reviewQueue() {
  const words = dueList().slice(0, 30).map(w => ({ h: w.h }));
  const inQ = new Set(words.map(x => x.h)); // lỗi về một từ đã có thẻ từ thì chấm chung, không hiện hai lần
  const mists = S.mistakes.filter(m => isMistDue(m) && !inQ.has(m.item)).slice(0, 20).map(m => ({ id: m.id }));
  return shuffle([...words, ...mists]);
}

const newRv = (max = Infinity) => ({ queue: reviewQueue().slice(0, max), i: 0, flip: false, again: {}, stats: [0, 0, 0] });

function rvGrade(g) {
  const r = sub.rv, it = r.queue[r.i], m = it.h ? null : S.mistakes.find(x => x.id === it.id), cu = structuredClone(r);
  coHoanTac(`${it.h || m?.item || ""}: ${["Quên", "Khó", "Nhớ"][g]}`, it.h || "", () => {
    if (it.h) {
      gradeWord(it.h, g);
      S.mistakes.filter(m => !m.fixed && m.item === it.h).forEach(m => gradeMistake(m, g));
    } else if (m) { gradeMistake(m, g); logActivity("review"); }
  }, () => { if (sub.rv === r) sub.rv = cu; });
  r.stats[g]++;
  const k = it.h || it.id;
  if (g === 0 && !r.again[k]) { r.again[k] = 1; r.queue.push(it); } // quên thì ôn lại cuối lượt này
  r.i++; r.flip = false; render();
}

VIEWS.review = () => {
  const r = sub.rv = sub.rv || newRv();
  if (r.i >= r.queue.length) {
    const more = reviewQueue().length, bt = buocTiepHTML();
    return `<div class="fc-wrap"><div class="card" style="text-align:center">
      <p class="eyebrow">Ôn hôm nay</p>
      ${r.queue.length ? `<h3 data-doc>Xong lượt ôn ${r.queue.length} thẻ</h3>
        <div class="row" style="justify-content:center;margin:14px 0"><span class="pill due">Quên ${r.stats[0]}</span><span class="pill ok">Khó ${r.stats[1]}</span><span class="pill hsk">Nhớ ${r.stats[2]}</span></div>`
        : `<h3>Hôm nay không còn gì đến hạn</h3><div class="small muted" style="margin:8px 0 14px">Từ và lỗi sẽ quay lại đúng ngày cần ôn.</div>`}
      <div class="row" style="justify-content:center">${more ? `<button class="btn seal" data-rvagain>Ôn tiếp (${more})</button>` : ""}${bt ? "" : `<button class="btn ghost" data-go="home">Về trang chủ</button>`}</div>${bt}
    </div></div>`;
  }
  const it = r.queue[r.i], m = it.h ? null : S.mistakes.find(x => x.id === it.id);
  if (!it.h && !m) { r.i++; return VIEWS.review(); } // lỗi đã bị xóa giữa lượt (vd. xóa tiến độ)
  const h = it.h || m?.item || "", w = WORD[h], box = it.h ? S.words[h]?.box || 0 : m?.box || 0;
  const wordInfo = w ? `<div class="zh-big">${rubyHTML(w.h, w.p, { speakable: false })}</div>
      ${w.hv ? `<div class="small" style="color:var(--gold-ink);font-weight:700;letter-spacing:.6px;text-transform:uppercase">${esc(w.hv)}</div>` : ""}
      <div class="mean">${esc(w.n)}</div>` : "";
  const front = it.h
    ? `<div class="zh-big" style="font-size:80px">${esc(h)}</div><div class="muted small">Nghĩa là gì? Đọc thế nào? Bấm để lật</div>`
    : `<span class="ty ${MTYPE[m.type][1]}">Sổ lỗi · ${MTYPE[m.type][0]}</span>
      <div class="zh" style="font-size:${h.length > 4 ? 24 : 56}px;margin:12px 0">${esc(h)}</div>
      <div class="muted small">Bạn còn nhớ cách đúng không? Bấm để lật</div>`;
  const back = it.h ? wordInfo : `${wordInfo || `<div class="zh muted" style="font-size:20px">${esc(h)}</div>`}<div class="ink2" style="margin-top:12px;font-size:18px">${esc(m.detail)}</div>`;
  return `<div class="fc-wrap">
    <div class="row" style="margin-bottom:12px"><span class="small muted">Ôn hôm nay · từ và sổ lỗi</span><span class="spacer"></span><span class="small muted">${r.i + 1}/${r.queue.length}</span></div>
    <div class="progress-line"><i style="width:${r.i / r.queue.length * 100}%"></i></div>
    <div class="fc ${r.flip ? "flip" : ""}" id="rvc"><div class="fc-inner">
      <div class="fc-face" ${r.flip ? 'aria-hidden="true"' : ""}>${front}</div>
      <div class="fc-face fc-back" ${r.flip ? "" : 'aria-hidden="true"'}>${back}</div></div></div>
    <div class="row" style="justify-content:center;margin-top:12px">${[...h].some(isHan) && h.length <= 4 ? speakBtn(h) : ""}${w ? `<button class="btn sm ghost" data-openw="${esc(h)}">Xem chi tiết</button>` : ""}</div>
    ${r.flip ? `<div class="grade" role="group" aria-label="Chấm thẻ" style="grid-template-columns:repeat(3,minmax(0,1fr))">
      <button class="g-0" data-rg="0">Quên<small>ôn lại ngay</small></button>
      <button class="g-1" data-rg="1">Khó<small>${it.h ? nextDays(h, 1) : INTERVALS[Math.max(1, box)]} ngày</small></button>
      <button class="g-2" data-rg="2">Nhớ<small>${it.h ? nextDays(h, 2) : INTERVALS[Math.min(INTERVALS.length - 1, box + 1)]} ngày</small></button></div>` :
      `<div style="text-align:center;margin-top:16px"><button class="btn" data-rvflip>Lật thẻ (Space)</button></div>`}
  </div>`;
};
VIEWS.review_after = v => {
  const r = sub.rv;
  const ag = v.querySelector("[data-rvagain]"); if (ag) ag.onclick = () => { delete sub.rv; render(); };
  const c = v.querySelector("#rvc"), fl = v.querySelector("[data-rvflip]");
  [c, fl].forEach(b => b && (b.onclick = () => { r.flip = !r.flip; render(); }));
  v.querySelectorAll("[data-rg]").forEach(b => b.onclick = () => rvGrade(+b.dataset.rg));
  const ow = v.querySelector("[data-openw]"); if (ow) ow.onclick = () => openWord(ow.dataset.openw);
};
addEventListener("keydown", e => {
  const r = sub.rv;
  if (route !== "review" || !r || r.i >= r.queue.length || $("#modal") || e.metaKey || e.ctrlKey || e.altKey || /textarea|input/i.test(e.target.tagName)) return;
  if (e.code === "Space" && !e.target.closest("button,a,summary")) { e.preventDefault(); r.flip = !r.flip; render(); }
  if (r.flip && !e.repeat && ["1", "2", "3"].includes(e.key)) rvGrade(+e.key - 1);
});
