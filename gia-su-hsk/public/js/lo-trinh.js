/* Trang Lộ trình học. */

/* ---------- Lộ trình ----------
   Bước tự đo (auto) tính từ dữ liệu học; bước khác học viên tự đánh dấu xong. */
const masteredIn = l => LV_WORDS(l).filter(w => isMastered(w.h)).length;
const gramDone = l => GRAMMAR.filter(g => g.lv === l && S.done["g-" + g.id]).length;
const lessonsDone = (list, l) => list.filter(x => x.lv === l && S.done[x.id] != null).length;
function toneAcc() { const s = S.skills.pinyin; return s.t ? s.r / s.t : 0; }
function stepsOf(l) {
  const nw = LV_WORDS(l).length, ng = GRAMMAR.filter(g => g.lv === l).length;
  const nl = LISTENING.filter(x => x.lv === l).length, nr = READING.filter(x => x.lv === l).length;
  const mk = S.mock[l] || 0;
  const vocabGoal = Math.round(nw * 0.8);
  return [
    { id: `w${l}`, ten: `Thuộc ${vocabGoal}/${nw} từ HSK ${l}`, mo: "Mỗi ngày 5 từ mới + ôn từ đến hạn bằng flashcard", cur: masteredIn(l), goal: vocabGoal, go: () => { sub.lv = l; startFlash("new"); } },
    { id: `g${l}`, ten: `Ngữ pháp HSK ${l}: ${ng} bài`, mo: "Đọc cấu trúc, làm hết câu sắp xếp của từng bài", cur: gramDone(l), goal: ng, go: () => go("grammar", { xem: l }) },
    { id: `l${l}`, ten: `Nghe ${nl} bài + đọc ${nr} bài HSK ${l}`, mo: "Nộp bài là tính hoàn thành", cur: lessonsDone(LISTENING, l) + lessonsDone(READING, l), goal: nl + nr, go: () => go("listening", { xem: l }) },
    { id: `s${l}`, ten: "Nói và viết theo đề của cấp", mo: "Trả lời ít nhất 2 đề nói và 1 bộ sắp xếp câu", manual: true, go: () => go("speaking", { xem: l }) },
    { id: `m${l}`, ten: `Thi thử HSK ${l} đạt từ 60%`, mo: mk ? `Điểm cao nhất: ${mk}%` : "10 câu trộn nghe, đọc, sắp xếp câu", cur: mk >= 60 ? 1 : 0, goal: 1, go: () => go("mock", { xem: l }) }
  ];
}
const ROAD = [
  { lv: 0, ten: "Bước 0 · Phát âm", tg: "Tuần 1–2", mo: "Nền móng quan trọng nhất. Học chắc 4 thanh và pinyin trước khi học chữ, sau này đỡ phải sửa.",
    steps: () => [
      { id: "p_table", ten: "Bảng pinyin: 4 thanh, thanh mẫu, vận mẫu", mo: "Bấm từng ô để nghe, đọc to theo máy", manual: true, go: () => go("pinyin", { ptab: "table" }) },
      { id: "p_quiz", ten: "Nghe đoán thanh: 60 câu, đúng từ 75%", mo: `Đã làm ${S.skills.pinyin.t} câu · đúng ${Math.round(toneAcc() * 100)}%. Chú ý thanh 2 và 3`, cur: S.skills.pinyin.t >= 60 && toneAcc() >= 0.75 ? 1 : 0, goal: 1, go: () => go("pinyin", { ptab: "quiz" }) },
      { id: "p_pairs", ten: "Cặp âm dễ nhầm: zh/z, ch/c, j/q/x, ü", mo: "Nghe từng cặp nhiều lần cho đến khi phân biệt được", manual: true, go: () => go("pinyin", { ptab: "pairs" }) },
      { id: "p_sandhi", ten: "Biến điệu: 你好, 不, 一", mo: "Ba quy tắc đổi thanh gặp hằng ngày", manual: true, go: () => go("pinyin", { ptab: "sandhi" }) },
      { id: "p_first", ten: "20 từ đầu tiên (chào hỏi, số đếm)", mo: `Đã thuộc ${Math.min(20, masteredIn(1))}/20 từ HSK 1`, cur: Math.min(20, masteredIn(1)), goal: 20, go: () => { sub.lv = 1; startFlash("new"); } }
    ] },
  { lv: 1, ten: "HSK 1 · 150 từ đầu tiên", tg: "Tuần 3–8", mo: "Giao tiếp cơ bản: giới thiệu, gia đình, số đếm, giờ giấc, mua bán. Câu ngắn, mẫu câu 是 / 有 / 在 / 吗.", steps: () => stepsOf(1) },
  { lv: 2, ten: "HSK 2 · 300 từ", tg: "Tuần 9–16", mo: "Kể chuyện hằng ngày: so sánh 比, đã từng 过, đang 正在, lý do 因为…所以.", steps: () => stepsOf(2) },
  { lv: 3, ten: "HSK 3 · 600 từ", tg: "Tháng 5–7", mo: "Bắt đầu viết chữ Hán. Câu 把, 被, bổ ngữ, các cặp từ nối.", steps: () => stepsOf(3) },
  { lv: 4, ten: "HSK 4 · 1.200 từ", tg: "Tháng 8–12", mo: "Đọc đoạn văn, viết câu theo tranh, đoạn văn 80–100 chữ, cặp từ nối nâng cao.", steps: () => stepsOf(4) }
];
const stepDone = s => s.manual ? !!S.road[s.id] : s.cur >= s.goal;
function stageProgress(st) { const ss = st.steps(); return { ss, n: ss.filter(stepDone).length }; }
/* Chặng hiện tại: chặng đầu tiên từ cấp đang học trở lên chưa xong phần lớn (≥ 80%).
   Bước 0 (phát âm) chỉ tính khi đang học HSK 1, hoặc tự chọn: bấm "Học" ở Bước 0 thì S.road.phatAm = true, chọn lại cấp thì bỏ (setLevel) */
const tinhPhatAm = () => curLv() === 1 || !!S.road.phatAm;
function currentStage() { return ROAD.find(st => { const { ss, n } = stageProgress(st); return (st.lv ? st.lv >= curLv() : tinhPhatAm()) && n / ss.length < 0.8; }) || ROAD[ROAD.length - 1]; }

function roadCardHTML() {
  const st = currentStage(), { ss, n } = stageProgress(st), next = ss.find(s => !stepDone(s));
  return `<button class="card row"data-go="roadmap" style="margin-top:18px;width:100%;text-align:left;gap:14px">
    <span class="road-ic">路</span><div style="flex:1;min-width:0"><p class="eyebrow">Lộ trình · ${st.tg}</p><b>${st.ten}</b>
    <div class="small muted">${next ? `Bước tiếp: ${next.ten}` : "Đã xong chặng này"} · ${n}/${ss.length} bước</div>
    <div class="bar"><i style="width:${n / ss.length * 100}%"></i></div></div><span class="small" style="color:var(--seal-ink);font-weight:600">Xem →</span></button>`;
}

VIEWS.roadmap = () => {
  const cur = currentStage();
  return `<div class="card"><p class="eyebrow">Lộ trình từ số 0 đến HSK 4 · khoảng 12 tháng, 30 phút mỗi ngày</p>
    <div class="ink2" style="line-height:1.6">Học <b>phát âm trước</b>, rồi đến <b>từ vựng đơn giản</b> và mẫu câu ngắn, sau đó mới tăng dần ngữ pháp và kỹ năng. Mỗi chặng xong khoảng 80% thì chuyển cấp. Bước có ô tick là bước bạn tự đánh dấu; các bước khác app tự đo.</div>
    <div style="margin-top:12px">${lvBarHTML("Bài học, từ mới và gia sư AI theo cấp này")}</div></div>
  ${ROAD.map(st => { const { ss, n } = stageProgress(st), on = st === cur, done = n / ss.length >= 0.8;
    return `<div class="card road-stage ${on ? "on" : ""} ${done ? "done" : ""}" style="margin-top:16px">
      <div class="row"><span class="road-ic">${done ? "✓" : st.lv || "音"}</span><div style="flex:1;min-width:0"><p class="eyebrow">${st.tg}${on ? " · đang học" : ""}</p><h3 style="margin:0">${st.ten}</h3></div><span class="pill ${done ? "hsk" : ""}">${n}/${ss.length}</span></div>
      <div class="small ink2" style="margin:8px 0 10px">${st.mo}</div>
      ${on || !done ? ss.map(s => { const ok = stepDone(s); return `<div class="task ${ok ? "done" : ""}" style="margin-top:8px">
        ${s.manual ? `<button class="num" data-tick="${s.id}" title="Đánh dấu đã xong">${ok ? "✓" : "○"}</button>` : `<div class="num">${ok ? "✓" : "·"}</div>`}
        <div style="flex:1;min-width:0"><b>${s.ten}</b><div class="small muted">${s.mo}</div>
          ${s.goal > 1 ? `<div class="bar"><i style="width:${Math.min(100, s.cur / s.goal * 100)}%"></i></div>` : ""}</div>
        <button class="btn sm ${ok ? "ghost" : "seal"}" data-step-go="${st.lv}:${s.id}">${ok ? "Ôn lại" : "Học"}</button></div>`; }).join("") : ""}
      ${done && st.lv < 4 && curLv() <= st.lv ? `<button class="btn seal" data-setlv="${st.lv + 1}" style="margin-top:12px">Chuyển sang HSK ${st.lv + 1} →</button>` : ""}
    </div>`; }).join("")}`;
};
VIEWS.roadmap_after = v => {
  v.querySelectorAll("[data-tick]").forEach(b => b.onclick = () => { const k = b.dataset.tick; S.road[k] = !S.road[k]; if (S.road[k]) logActivity("min", 0); Store.save(); render(); });
  v.querySelectorAll("[data-step-go]").forEach(b => b.onclick = () => {
    const [lv, id] = b.dataset.stepGo.split(":"), st = ROAD.find(x => x.lv === +lv);
    const cu = currentStage().lv; // bài của cấp khác chỉ mở để xem (xem trong go), không đổi cấp của app
    if (!+lv) S.road.phatAm = true; else if (+lv === curLv()) delete S.road.phatAm;
    Store.save();
    if (cu && !currentStage().lv) toast("Buổi học hằng ngày chuyển sang luyện phát âm. Chọn lại cấp HSK để trở về.");
    st.steps().find(s => s.id === id).go();
  });
};

