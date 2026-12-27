/* Trang chủ. */

/* ---------- Trang chủ ---------- */
/* Kỹ năng ở mục Làm thêm. Không có Nghe, Nói: bước 3 của buổi học ngày nào cũng là một trong hai */
const SKILL_OF_DAY = {
  grammar: { ten: "Ngữ pháp: 1 bài sắp xếp câu", mo: "Một cấu trúc của cấp đang học, ghép mảnh thành câu", goal: 2 },
  writing: { ten: "Viết: 1 bài viết", mo: "Sắp xếp câu hoặc viết chữ theo cấp đang học", goal: 1 },
  reading: { ten: "Đọc: 1 bài đọc", mo: "Bấm chữ xem nghĩa, trả lời câu hỏi", goal: 1 }
};
function skillOfDay() { const n = Math.floor((new Date() - new Date(new Date().getFullYear(), 0, 0)) / 864e5); const ds = Object.keys(SKILL_OF_DAY); return ds[n % ds.length]; }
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
/* ---------- Buổi học mỗi ngày: chọn 10/15/20 phút → ôn SRS, từ mới theo cấp, 1 lượt nghe hoặc nói ---------- */
const SESSION_SIZE = { 10: { rv: 10, nw: 3, p: [3, 3, 4] }, 15: { rv: 15, nw: 5, p: [5, 5, 5] }, 20: { rv: 20, nw: 8, p: [7, 7, 6] } };
function sessionSteps() {
  const d = today(), z = SESSION_SIZE[S.settings.dailyMin] || SESSION_SIZE[15], due = reviewQueue().length;
  // d.dichOn: đích đã chốt ở lần quay lại ôn; thẻ đến hạn phát sinh sau đó không kéo bước này thành chưa xong nữa
  const rvGoal = d.dichOn || (due ? Math.min(z.rv, d.review + due) : Math.max(d.review, 1)), rvCur = due ? d.review : rvGoal;
  const phatAm = currentStage().lv === 0; // còn ở chặng phát âm của Lộ trình: bước 2 là luyện thanh thay cho từ mới, bước 3 luôn nghe
  const speakDay = !phatAm && aiStatus.state === "ready" && new Date().getDate() % 2 === 1; // nói cần gia sư AI chấm; chưa kết nối thì luôn nghe
  const ds = [
    { r: ["review"], ic: "复", ten: "Ôn hôm nay", mo: !due ? "Không còn gì đến hạn" : d.dichOn && rvCur >= rvGoal ? `Còn ${due} thẻ đến hạn, để buổi sau` : `Ôn ${rvGoal} thẻ từ và sổ lỗi`, phut: z.p[0], cur: rvCur, goal: rvGoal,
      go: () => { if (rvCur < rvGoal && ds.some((t, k) => k && t.cur >= t.goal)) { d.dichOn = rvGoal; Store.save(); } // quay lại ôn sau khi đã xong bước khác: mỗi ngày một lần
        sub.rv = newRv(rvCur >= rvGoal ? Infinity : rvGoal - rvCur); go("review"); } },
    phatAm ? { r: ["pinyin"], ic: "声", ten: "Luyện thanh: 10 câu nghe đoán thanh", mo: "Chặng phát âm: chú ý thanh 2 và 3", phut: z.p[1], cur: d.tone, goal: 10, go: () => go("pinyin", { ptab: "quiz" }) }
      : { r: ["vocab"], ic: "新", ten: `Học ${z.nw} từ mới HSK ${curLv()}`, mo: "Từ mới theo cấp đang học, kèm mẹo nhớ chữ", phut: z.p[1], cur: d.newWords, goal: z.nw,
      go: () => { sub.lv = 0; sub.newN = Math.max(1, z.nw - d.newWords); startFlash("new"); } },
    speakDay ? { r: ["speaking", "listening"], ic: "说", ten: "Nói: trả lời 1 câu hỏi", mo: "Câu hỏi theo cấp, gia sư AI nhận xét", phut: z.p[2], cur: (d.sk_speaking || 0) + (d.sk_listening || 0), goal: 1, go: () => go("speaking") }
      : { r: ["speaking", "listening"], ic: "听", ten: "Nghe: 1 bài hội thoại", mo: "Nghe, trả lời, rồi xem transcript", phut: z.p[2], cur: (d.sk_speaking || 0) + (d.sk_listening || 0), goal: 1, go: () => go("listening") }
  ];
  // chưa có thẻ nào từ trước hôm nay: không có gì để ôn, bỏ bước Ôn, kẻo người mới thấy "xong 1/3 bước" khi chưa học gì
  const nay = todayStr(), coThe = due || d.review || d.dichOn || Object.values(S.words).some(w => w.seen < nay) || S.mistakes.some(m => m.date < nay);
  return coThe ? ds : ds.slice(1);
}
/* Đặt ở chỗ vừa làm xong bài: trang đang mở thuộc bước nào (r) và bước đó đã đạt mục tiêu thì mời sang bước kế chưa xong.
   Đã quay lại ôn một lần (d.dichOn) thì không dẫn về ôn nữa, thẻ đến hạn để buổi sau. Rỗng nếu trang không thuộc buổi học hoặc chưa đạt */
function buocTiepHTML() {
  const ds = sessionSteps(), xong = k => ds[k].cur >= ds[k].goal, i = ds.findIndex(t => t.r.includes(route));
  if (i < 0 || !xong(i)) return "";
  const ke = [...ds.keys()].filter(k => !xong(k) && (ds[k].ic !== "复" || !today().dichOn)).sort((a, b) => (a < i) - (b < i))[0], con = ke == null && reviewQueue().length;
  return `<div class="buoc-tiep" data-doc>${ke == null ? `<div><b class="ok-t">✓ Xong ${ds.every((_, k) => xong(k)) ? "buổi hôm nay" : `bước ${i + 1}/${ds.length}`}</b>${con ? `<div class="small ink2">Còn ${con} thẻ đến hạn, để buổi sau.</div>` : ""}</div><button class="btn seal" data-go="home">Về Trang chủ</button>`
    : `<div><b class="ok-t">✓ Xong bước ${i + 1}/${ds.length}</b><div class="small ink2">Tiếp theo: ${ds[ke].ten}</div></div><button class="btn seal" data-buoc="${ke}">Bước tiếp →</button>`}</div>`;
}
document.addEventListener("click", e => { const b = e.target.closest("[data-buoc]"); if (b) sessionSteps()[+b.dataset.buoc].go(); });
/* Bỏ việc đã có trong buổi học: ôn, và việc trùng bước 2 (chặng phát âm: nghe đoán thanh; sau đó: từ mới) */
const extraTasks = () => { const dup = currentStage().lv === 0 ? "声" : "新"; return tasksToday().filter(t => t.ic !== "复" && t.ic !== dup); };
function taskHTML(t, attr) {
  const done = t.cur >= t.goal;
  return `<div class="task ${done ? "done" : ""}">
        <div class="num">${done ? "✓" : t.ic}</div>
        <div style="flex:1;min-width:0">
          <h3>${t.ten}</h3><div class="small muted">${t.mo} · ${t.phut} phút</div>
          <div class="bar"><i style="width:${Math.min(100, t.cur / t.goal * 100)}%"></i></div>
        </div>
        <button class="btn sm ${done ? "ghost" : "seal"}" ${attr}>${done ? "Làm thêm" : "Bắt đầu"}</button>
      </div>`;
}

function recentWord() {
  const learned = Object.entries(S.words).sort((a, b) => (b[1].seen || "").localeCompare(a[1].seen || ""));
  return learned.length ? WORD[learned[0][0]] : ALL_WORDS[0];
}
function ringSVG(frac, label, cap = "HSK 4") {
  const r = 50, c = 2 * Math.PI * r, f = Math.max(0.004, Math.min(1, frac));
  return `<svg class="ring" viewBox="0 0 120 120" role="img" aria-label="${label}">
    <circle cx="60" cy="60" r="${r}" fill="none" stroke="currentColor" stroke-opacity=".2" stroke-width="10"/>
    <circle cx="60" cy="60" r="${r}" fill="none" stroke="var(--hero-vong)" stroke-width="10" stroke-linecap="round" stroke-dasharray="${c * f} ${c}" transform="rotate(-90 60 60)"/>
    <text x="60" y="58" text-anchor="middle" fill="currentColor" font-size="22" font-weight="700" font-family="var(--display)">${Math.round(frac * 1000) / 10}%</text>
    <text x="60" y="78" text-anchor="middle" fill="currentColor" font-size="10">${cap}</text></svg>`;
}
const TIPS = [
  () => `<b>你好</b> viết nǐ hǎo nhưng đọc <b>ní hǎo</b>: hai thanh 3 liền nhau thì thanh đầu thành thanh 2.`,
  () => `<b>Thanh 2</b> đi lên như hỏi "hả?". <b>Thanh 3</b> xuống thấp rồi mới lên, khi đứng trước âm khác thường chỉ xuống thấp (nửa thanh 3).`,
  () => `<b>买 mǎi</b> (mua) và <b>卖 mài</b> (bán): chữ bán có thêm 十 ở trên, thanh cũng "cao" hơn, từ 3 lên 4.`,
  () => `<b>不</b> đọc <b>bú</b> trước thanh 4: 不是 bú shì, 不去 bú qù.`,
  () => `<b>己 / 已 / 巳</b>: hở hẳn · hở một nửa · khép kín. Kỷ (mình) · Dĩ (đã) · Tỵ.`
];
/* ---------- Lời chào (popup khi mở app): chọn câu theo buổi, không lặp câu của lần mở trước ---------- */
/* Buổi theo giờ máy người dùng lúc gọi (không lưu): dòng chào, nhóm câu và màu nhấn đều dùng hàm này */
function buoiCua(d) {
  const h = d.getHours();
  return h >= 5 && h < 11 ? "sang" : h >= 11 && h < 14 ? "trua" : h >= 14 && h < 18 ? "chieu" : h >= 18 && h < 22 ? "toi" : "khuya";
}
const CHAO = { sang: "Chào buổi sáng", trua: "Chào buổi trưa", chieu: "Chào buổi chiều", toi: "Chào buổi tối", khuya: "Chào buổi khuya" };
const chaoBuoi = (d = new Date()) => CHAO[buoiCua(d)];
function pickGreeting(now = new Date()) {
  if (!LOI_CHAO.length) return null;
  const b = buoiCua(now), con = LOI_CHAO.map((_, i) => i).filter(i => i !== S.lastGreeting); // lastGreeting quá số câu thì không bỏ câu nào
  const rieng = con.filter(i => LOI_CHAO[i].buoi === b), chung = con.filter(i => !LOI_CHAO[i].buoi); // buổi không có câu riêng → câu chung
  // trong buổi có câu riêng: 50/50; thiếu câu chung thì lấy câu bất kỳ còn lại; chỉ có 1 câu thì đành lặp
  S.lastGreeting = pick(rieng.length && Math.random() < 0.5 ? rieng : chung.length ? chung : con.length ? con : [0]);
  Store.save();
  return S.lastGreeting;
}
const GREET_STICKER = { sang: "☁️", trua: "🌼", chieu: "🍃", toi: "🌆", khuya: "⭐" };
const motionOK = () => !matchMedia("(prefers-reduced-motion: reduce)").matches;
/* Chữ Hán: chèn <wbr> trước mỗi từ (Intl.Segmenter) để CSS word-break:keep-all chỉ ngắt giữa hai từ; máy cũ không có Segmenter thì ngắt sau dấu câu */
function zhWbr(s) {
  const seg = window.Intl?.Segmenter && new Intl.Segmenter("zh", { granularity: "word" });
  const html = seg ? [...seg.segment(s)].map((x, i) => (i && x.isWordLike ? "<wbr>" : "") + esc(x.segment)).join("")
    : esc(s).replace(/([，。！？：；、])/g, "$1<wbr>");
  return html.replace(/清(<wbr>)?香/g, `<span class="greet-hl">清香</span>`);
}
const ECG_BEAT = "h14l3-3l3 3h6l2 3l4-20l4 22l2-5h6q4-5 8 0h8"; // một nhịp rộng 60, đỉnh ở x=32; khung xem 120 = 2 nhịp
function greetCardHTML(g, d) {
  const st = GREET_STICKER[buoiCua(d)];
  return `<i class="stk s0" aria-hidden="true">${st}</i><i class="stk s1" aria-hidden="true">${st}</i>
    <div class="greet-heart" aria-hidden="true"><svg viewBox="0 0 100 92"><path d="M50 88C20 66 4 48 4 30 4 16 15 6 28 6c10 0 18 6 22 14 4-8 12-14 22-14 13 0 24 10 24 24 0 18-16 36-46 58z"/></svg><span class="greet-ic">${esc(g.icon || "💕")}</span></div>
    <svg class="greet-ecg" viewBox="0 0 120 40" aria-hidden="true"><path d="M0 26${ECG_BEAT.repeat(3)}"/></svg>
    <button id="greetZh" class="greet-zh zhs" data-say="${esc(g.zh)}" title="Bấm để nghe" lang="zh-CN">${zhWbr(g.zh)}<span class="greet-wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span></button>
    <div class="greet-py">${esc(g.py)}</div>
    <div id="greetVi" class="greet-vi">${esc(g.vi)}</div>
    <button class="btn greet-go" data-greet-go>Vào học thôi 💕</button>`;
}
function showGreeting() {
  today().chao = 1; // mỗi ngày một lần; pickGreeting lưu luôn
  const i = pickGreeting(); if (i === null) return;
  closeModal();
  const d = new Date(), bg = document.createElement("div"); bg.className = "modal-bg greet-bg"; bg.id = "modal";
  bg.innerHTML = `<div class="modal greet-pop b-${buoiCua(d)}" role="dialog" aria-modal="true" aria-labelledby="greetZh" aria-describedby="greetVi">
    <button class="xbtn" data-close aria-label="Đóng">✕</button>
    <div class="greet-card">${greetCardHTML(LOI_CHAO[i], d)}</div>
    <div class="greet-burst" aria-hidden="true"></div>
  </div>`;
  moModal(bg);
  let busy = false;
  bg.onclick = e => {
    if (e.target === bg || e.target.closest("[data-close]")) return closeModal();
    const zh = e.target.closest(".greet-zh");
    if (zh && "speechSynthesis" in window) { // nảy chữ + sóng âm đến khi đọc xong (speak do khoi-dong.js gọi qua data-say)
      zh.classList.add("noi");
      setTimeout(function tat() { if (speechSynthesis.speaking) setTimeout(tat, 300); else zh.classList.remove("noi"); }, 900);
    }
    if (busy) return;
    if (e.target.closest("[data-greet-go]")) { // tim đập mạnh một nhịp, bung chùm tim từ tim rồi mới đóng
      if (!motionOK()) return closeModal();
      busy = true;
      const heart = bg.querySelector(".greet-heart"), r = heart.getBoundingClientRect(), p = bg.querySelector(".greet-pop").getBoundingClientRect(), burst = bg.querySelector(".greet-burst");
      heart.classList.add("manh");
      burst.innerHTML = [...Array(14)].map((_, k) => { const a = k / 14 * 2 * Math.PI, dist = 70 + Math.random() * 60;
        return `<i style="left:${r.left - p.left + r.width / 2}px;top:${r.top - p.top + r.height / 2}px;--dx:${Math.cos(a) * dist}px;--dy:${Math.sin(a) * dist - 30}px">${k % 3 ? "♥" : "💕"}</i>`; }).join("");
      setTimeout(() => bg.isConnected && closeModal(), 750); // đã đóng bằng Esc/✕ trong lúc bung tim thì thôi
    }
  };
  bg.querySelector(".greet-go").focus();
}
VIEWS.home = () => {
  const L = curLv(), goalW = LV_GOAL[L], mastered = Object.keys(S.words).filter(h => isMastered(h) && WORD[h]?.l <= L).length;
  const learning = Object.keys(S.words).filter(h => !isMastered(h)).length;
  const d = today(), steps = sessionSteps(), extra = extraTasks(), M = S.settings.dailyMin;
  const doneN = steps.filter(t => t.cur >= t.goal).length, nextI = steps.findIndex(t => t.cur < t.goal);
  const week = [...Array(7)].map((_, i) => { const dt = addDays(i - 6); const k = todayStr(dt); const x = S.days[k];
    const on = x && (x.tone + x.review + x.newWords + x.sentence + x.min) > 0;
    return `<i class="${on ? "on" : ""} ${i === 6 ? "today" : ""}" title="${k}">${["CN","T2","T3","T4","T5","T6","T7"][dt.getDay()]}</i>`; }).join("");
  return `
  <div class="hero">
    <div class="card hero-main">
      <div class="big-zh">加油</div>
      <p class="eyebrow">${chaoBuoi()} · ${new Date().toLocaleDateString("vi-VN", { weekday: "long", day: "numeric", month: "long" })}</p>
      <h2>Hôm nay mình học ${d.min} / ${M} phút</h2>
      <div class="ink2" style="color:inherit">Buổi học: xong ${doneN}/${steps.length} bước. ${doneN === steps.length ? "Xong hết rồi, 太棒了！" : "Từng chút một, mỗi ngày."}</div>
      <div class="ringwrap">
        ${ringSVG(mastered / goalW, `Tiến độ HSK ${L}`, `HSK ${L}`)}
        <div>
          <div class="stat-n">${mastered}<span style="font-size:18px"> / ${goalW}</span></div>
          <div style="font-size:14px">từ ${phamVi(L)} đã thuộc · ${learning} từ đang học</div>
          <div style="font-size:12px;margin-top:6px">"Thuộc" = nhớ đúng qua ${MASTER_BOX} lần ôn giãn cách</div>
        </div>
      </div>
    </div>
    <div class="card">
      <p class="eyebrow">Chuỗi ngày học</p>
      <div class="row"><div class="stat-n streak-n">${streakNow()}</div><div class="ink2">ngày liên tiếp<br><span class="small muted">${S.streak.last === todayStr() ? "Hôm nay đã giữ chuỗi ✓" : "Học hôm nay để giữ chuỗi"}</span></div></div>
      <div class="streak-dots">${week}</div>
      <div class="info-block small ink2"><p class="eyebrow">Mẹo hôm nay</p>${TIPS[new Date().getDate() % TIPS.length]()}</div>
    </div>
  </div>
  ${["nourl", "nokey", "offline"].includes(aiStatus.state) ? `<button class="card row" data-go="settings" style="margin-top:18px;width:100%;text-align:left;gap:12px">${aiStatusHTML()}<span class="spacer"></span><span class="small" style="color:var(--seal-ink);font-weight:600">Kết nối ngay →</span></button>` : ""}
  <div style="margin-top:18px">${lvBarHTML("Bài học và gia sư AI theo cấp này")}</div>
  ${roadCardHTML()}
  <div class="row" style="margin-top:28px"><h2 class="sec" style="margin:0">Buổi học hôm nay</h2><span class="spacer"></span>
    <div class="seg" role="group" aria-label="Số phút mỗi ngày">${[10, 15, 20].map(m => `<button data-dmin="${m}" class="${m === M ? "on" : ""}" aria-pressed="${m === M}">${m} phút</button>`).join("")}</div></div>
  <div class="grid g2" style="margin-top:12px">${steps.map((t, i) => taskHTML(t, `data-sess="${i}"`)).join("")}</div>
  <div style="text-align:center;margin-top:14px">${nextI < 0 ? `<span class="pill ok">Xong buổi học hôm nay ✓</span>`
    : `<button class="btn seal" data-sess="${nextI}">${doneN ? `Tiếp tục buổi học · bước ${nextI + 1}/${steps.length}` : "Bắt đầu buổi học"}</button>`}</div>
  <h2 class="sec">Làm thêm nếu còn thời gian</h2>
  <div class="grid g2">${extra.map((t, i) => taskHTML(t, `data-task="${i}"`)).join("")}</div>
  <h2 class="sec">Luyện kỹ năng</h2>
  ${skillCards()}`;
};
function skillCards() {
  return `<div class="grid skill-grid">${SKILL_ROUTES.map(id => { const n = NAV.find(x => x.id === id), s = S.skills[id];
    return `<button class="card skill-card" data-go="${id}"><span class="ic">${n.ic}</span><h3>${n.ten}</h3><div class="small muted">${n.mo}</div>
      <div class="bar"><i style="width:${s.t ? s.r / s.t * 100 : 0}%"></i></div><div class="small ink2" style="margin-top:4px">${s.t ? `Đúng ${Math.round(s.r / s.t * 100)}% · ${s.t} lượt` : "Chưa luyện"}</div></button>`; }).join("")}</div>`;
}
VIEWS.home_after = v => {
  v.querySelectorAll("[data-task]").forEach(b => b.onclick = () => extraTasks()[+b.dataset.task].go());
  v.querySelectorAll("[data-sess]").forEach(b => b.onclick = () => sessionSteps()[+b.dataset.sess].go());
  v.querySelectorAll("[data-dmin]").forEach(b => b.onclick = () => { S.settings.dailyMin = +b.dataset.dmin; Store.save(); render(); });
};

