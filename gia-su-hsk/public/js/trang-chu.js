/* Trang chủ và trang Luyện kỹ năng (mobile). */

/* ---------- Trang chủ ---------- */
const SKILL_OF_DAY = {
  grammar: { ten: "Ngữ pháp: 1 bài sắp xếp câu", mo: "Một cấu trúc của cấp đang học, ghép mảnh thành câu", goal: 2 },
  listening: { ten: "Nghe: 1 bài hội thoại", mo: "Nghe, trả lời, rồi xem transcript", goal: 1 },
  writing: { ten: "Viết: 1 bài viết", mo: "Sắp xếp câu hoặc viết chữ theo cấp đang học", goal: 1 },
  reading: { ten: "Đọc: 1 bài đọc", mo: "Bấm chữ xem nghĩa, trả lời câu hỏi", goal: 1 },
  speaking: { ten: "Nói: trả lời 1 câu hỏi", mo: "Gõ câu trả lời trong thời gian quy định", goal: 1 }
};
function skillOfDay() { const n = Math.floor((new Date() - new Date(new Date().getFullYear(), 0, 0)) / 864e5); return SKILL_ROUTES[n % SKILL_ROUTES.length]; }
function tasksToday() {
  const d = today(), due = reviewQueue().length, sk = skillOfDay(), so = SKILL_OF_DAY[sk], skNav = NAV.find(n => n.id === sk);
  const review = { ic: "复", ten: "Ôn hôm nay", mo: due ? `Còn ${due} thẻ cần ôn (từ và sổ lỗi)` : "Không còn gì đến hạn. Tuyệt!", phut: 6, cur: due === 0 ? Math.max(d.review, 1) : d.review, goal: due === 0 ? Math.max(d.review, 1) : Math.min(15, d.review + due), go: () => { delete sub.rv; go("review"); } };
  /* Người mới (chặng phát âm): phần lớn thời gian cho pinyin, từ mới ít và dễ */
  if (currentStage().lv === 0) {
    const pyTab = ["table", "pairs", "sandhi"][new Date().getDate() % 3];
    return [
      { ic: "声", ten: "Nghe đoán thanh điệu", mo: "20 câu, chế độ Thanh 2 hay 3 trước, quen rồi chuyển sang cả 4 thanh", phut: 8, cur: d.tone, goal: 20, go: () => go("pinyin", { ptab: "quiz" }) },
      { ic: "拼", ten: { table: "Đọc to theo bảng pinyin", pairs: "Luyện cặp âm dễ nhầm", sandhi: "Học biến điệu 你好 · 不 · 一" }[pyTab], mo: "Bấm từng ô để nghe, đọc to theo máy 3 lần", phut: 8, cur: d.pyt || 0, goal: 1, go: () => { logActivity("pyt"); go("pinyin", { ptab: pyTab }); } },
      { ic: "新", ten: "Học 3 từ HSK 1 đầu tiên", mo: "Nghe → nhắc lại → nhìn chữ, chú ý thanh điệu", phut: 6, cur: d.newWords, goal: 3, go: () => { sub.lv = 0; startFlash("new"); } },
      review,
      { ic: "路", ten: "Xem lộ trình", mo: "Đánh dấu bước đã xong ở chặng Phát âm", phut: 2, cur: d.road || 0, goal: 1, go: () => { logActivity("road"); go("roadmap"); } }
    ];
  }
  return [
    { ic: "声", ten: "Khởi động thanh điệu", mo: "10 câu nghe đoán thanh, chú ý thanh 2 và 3", phut: 4, cur: d.tone, goal: 10, go: () => go("pinyin", { ptab: "quiz" }) },
    review,
    { ic: "新", ten: `Học 5 từ mới HSK ${curLv()}`, mo: "Flashcard chữ → nghĩa, kèm mẹo nhớ chữ", phut: 6, cur: d.newWords, goal: 5, go: () => { sub.lv = 0; startFlash("new"); } },
    { ic: "句", ten: "Đặt 2 câu, gia sư sửa", mo: "Tự đặt câu với từ vừa học, AI giải thích lỗi", phut: 5, cur: d.sentence, goal: 2, go: () => { const w = recentWord(); openWord(w.h, true); } },
    { ic: skNav.ic, ten: so.ten, mo: `Kỹ năng hôm nay · ${so.mo}`, phut: 8, cur: d["sk_" + sk] || 0, goal: so.goal, go: () => go(sk) }
  ];
}
function recentWord() {
  const learned = Object.entries(S.words).sort((a, b) => (b[1].seen || "").localeCompare(a[1].seen || ""));
  return learned.length ? WORD[learned[0][0]] : ALL_WORDS[0];
}
function ringSVG(frac, label, cap = "HSK 4") {
  const r = 50, c = 2 * Math.PI * r, f = Math.max(0.004, Math.min(1, frac));
  return `<svg class="ring" viewBox="0 0 120 120" role="img" aria-label="${label}">
    <circle cx="60" cy="60" r="${r}" fill="none" stroke="rgba(255,255,255,.28)" stroke-width="10"/>
    <circle cx="60" cy="60" r="${r}" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-dasharray="${c * f} ${c}" transform="rotate(-90 60 60)"/>
    <text x="60" y="58" text-anchor="middle" fill="currentColor" font-size="22" font-weight="700" font-family="var(--display)">${Math.round(frac * 1000) / 10}%</text>
    <text x="60" y="78" text-anchor="middle" fill="currentColor" opacity=".6" font-size="10">${cap}</text></svg>`;
}
const TIPS = [
  () => `<b>你好</b> viết nǐ hǎo nhưng đọc <b>ní hǎo</b>: hai thanh 3 liền nhau thì thanh đầu thành thanh 2.`,
  () => `<b>Thanh 2</b> đi lên như hỏi "hả?". <b>Thanh 3</b> xuống thấp rồi mới lên, khi đứng trước âm khác thường chỉ xuống thấp (nửa thanh 3).`,
  () => `<b>买 mǎi</b> (mua) và <b>卖 mài</b> (bán): chữ bán có thêm 十 ở trên, thanh cũng "cao" hơn, từ 3 lên 4.`,
  () => `<b>不</b> đọc <b>bú</b> trước thanh 4: 不是 bú shì, 不去 bú qù.`,
  () => `<b>己 / 已 / 巳</b>: hở hẳn · hở một nửa · khép kín. Kỷ (mình) · Dĩ (đã) · Tỵ.`
];
VIEWS.home = () => {
  const L = curLv(), goalW = LV_GOAL[L], mastered = Object.keys(S.words).filter(h => isMastered(h) && WORD[h]?.l <= L).length;
  const learning = Object.keys(S.words).length;
  const d = today(), tasks = tasksToday();
  const doneN = tasks.filter(t => t.cur >= t.goal).length;
  const week = [...Array(7)].map((_, i) => { const dt = addDays(i - 6); const k = todayStr(dt); const x = S.days[k];
    const on = x && (x.tone + x.review + x.newWords + x.sentence + x.min) > 0;
    return `<i class="${on ? "on" : ""} ${i === 6 ? "today" : ""}" title="${k}">${["CN","T2","T3","T4","T5","T6","T7"][dt.getDay()]}</i>`; }).join("");
  const hour = new Date().getHours();
  const greet = hour < 11 ? "Chào buổi sáng" : hour < 18 ? "Chào buổi chiều" : "Chào buổi tối";
  return `
  <div class="hero">
    <div class="card hero-main">
      <div class="big-zh">加油</div>
      <p class="eyebrow">${greet} · ${new Date().toLocaleDateString("vi-VN", { weekday: "long", day: "numeric", month: "long" })}</p>
      <h2>Hôm nay mình học ${d.min} / 30 phút</h2>
      <div class="ink2" style="color:inherit;opacity:.75">Hoàn thành ${doneN}/${tasks.length} việc. ${doneN === tasks.length ? "Xong hết rồi, 太棒了！" : "Từng chút một, mỗi ngày."}</div>
      <div class="ringwrap">
        ${ringSVG(mastered / goalW, `Tiến độ HSK ${L}`, `HSK ${L}`)}
        <div>
          <div class="stat-n">${mastered}<span style="font-size:18px;opacity:.6"> / ${goalW}</span></div>
          <div style="opacity:.7;font-size:14px">từ HSK 1–${L} đã thuộc · ${learning} từ đang học</div>
          <div style="opacity:.55;font-size:12px;margin-top:6px">"Thuộc" = nhớ đúng qua ${MASTER_BOX} lần ôn giãn cách</div>
        </div>
      </div>
    </div>
    <div class="card">
      <p class="eyebrow">Chuỗi ngày học</p>
      <div class="row"><div class="stat-n streak-n">${S.streak.count}</div><div class="ink2">ngày liên tiếp<br><span class="small muted">${S.streak.last === todayStr() ? "Hôm nay đã giữ chuỗi ✓" : "Học 1 bài để giữ chuỗi"}</span></div></div>
      <div class="streak-dots">${week}</div>
      <div class="info-block small ink2"><p class="eyebrow">Mẹo hôm nay</p>${TIPS[new Date().getDate() % TIPS.length]()}</div>
    </div>
  </div>
  ${["nourl", "nokey", "offline"].includes(aiStatus.state) ? `<button class="card row" data-go="docs" style="margin-top:18px;width:100%;text-align:left;gap:12px">${aiStatusHTML()}<span class="spacer"></span><span class="small" style="color:var(--seal-ink);font-weight:600">Kết nối ngay →</span></button>` : ""}
  <div style="margin-top:18px">${lvBarHTML("Bài học và gia sư AI theo cấp này")}</div>
  ${roadCardHTML()}
  <h2 class="sec">Việc hôm nay <span class="muted small" style="font-family:var(--ui);font-weight:500">· khoảng 30 phút</span></h2>
  <div class="grid g2">
    ${tasks.map((t, i) => { const done = t.cur >= t.goal; return `
      <div class="task ${done ? "done" : ""}">
        <div class="num">${done ? "✓" : t.ic}</div>
        <div style="flex:1;min-width:0">
          <h3>${t.ten}</h3><div class="small muted">${t.mo} · ${t.phut} phút</div>
          <div class="bar"><i style="width:${Math.min(100, t.cur / t.goal * 100)}%"></i></div>
        </div>
        <button class="btn sm ${done ? "ghost" : "seal"}" data-task="${i}">${done ? "Làm thêm" : "Bắt đầu"}</button>
      </div>`; }).join("")}
  </div>
  <h2 class="sec">Luyện kỹ năng</h2>
  ${skillCards()}`;
};
function skillCards() {
  return `<div class="grid skill-grid">${SKILL_ROUTES.map(id => { const n = NAV.find(x => x.id === id), s = S.skills[id];
    return `<button class="card skill-card" data-go="${id}"><span class="ic">${n.ic}</span><h3>${n.ten}</h3><div class="small muted">${n.mo}</div>
      <div class="bar"><i style="width:${s.t ? s.r / s.t * 100 : 0}%"></i></div><div class="small ink2" style="margin-top:4px">${s.t ? `Đúng ${Math.round(s.r / s.t * 100)}% · ${s.t} lượt` : "Chưa luyện"}</div></button>`; }).join("")}</div>`;
}
VIEWS.practice = () => skillCards() + `<div class="grid g2" style="margin-top:18px"><button class="card skill-card" data-go="roadmap"><span class="ic">路</span><h3>Lộ trình học</h3><div class="small muted">Từ phát âm đến HSK 4, từng bước</div></button><button class="card skill-card" data-go="mock"><span class="ic">考</span><h3>Thi thử HSK ${curLv()}</h3><div class="small muted">${S.mock[curLv()] ? `Cao nhất ${S.mock[curLv()]}%` : "10 câu theo cấp"}</div></button></div>` + `<button class="card skill-card" data-go="docs" style="margin-top:18px;width:100%"><span class="ic">册</span><h3>Tài liệu HSK 1–4</h3><div class="small muted">Cấu trúc đề, ngữ pháp trọng tâm, từ theo cấp, cài app</div></button>`;
VIEWS.home_after = v => v.querySelectorAll("[data-task]").forEach(b => b.onclick = () => tasksToday()[+b.dataset.task].go());

