/* Trang Pinyin & thanh điệu. */

/* ============================================================
   PINYIN & THANH ĐIỆU
   ============================================================ */
const TONE_NAMES = ["Thanh nhẹ", "Thanh 1 — ngang", "Thanh 2 — lên", "Thanh 3 — xuống-lên", "Thanh 4 — xuống"];
const CONTOURS = { 1: [5, 5], 2: [3, 5], 3: [2, 1, 4], 4: [5, 1] };
const TONE_HINT = { 1: "Cao và đều, như hát nốt dài: mā", 2: "Đi lên như hỏi \"hả?\": má", 3: "Xuống thấp rồi lên, giọng trầm: mǎ", 4: "Rơi mạnh, dứt khoát như ra lệnh: mà" };
function contourSVG(t) {
  const pts = CONTOURS[t], w = 120, h = 70, y = v => h - 8 - (v - 1) * ((h - 16) / 4);
  const xs = pts.map((_, i) => 14 + i * ((w - 28) / (pts.length - 1)));
  const d = pts.map((v, i) => `${i ? "L" : "M"}${xs[i]},${y(v)}`).join(" ");
  const grid = [1, 2, 3, 4, 5].map(v => `<line x1="8" x2="${w - 8}" y1="${y(v)}" y2="${y(v)}" stroke="var(--grid)" stroke-width="1"/>`).join("");
  return `<svg viewBox="0 0 ${w} ${h}">${grid}<path d="${d}" fill="none" stroke="var(--t${t})" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

const TONE_BANK = TONE_TABLE.flatMap(r => r.c.map((c, i) => ({ c, p: r.p[i], t: i + 1 })));
const TONE23_EXTRA = [{ c:"买", p:"mǎi", t:3 }, { c:"鱼", p:"yú", t:2 }, { c:"雨", p:"yǔ", t:3 }, { c:"来", p:"lái", t:2 }, { c:"好", p:"hǎo", t:3 }, { c:"学", p:"xué", t:2 }, { c:"有", p:"yǒu", t:3 }, { c:"茶", p:"chá", t:2 }, { c:"水", p:"shuǐ", t:3 }, { c:"人", p:"rén", t:2 }];
const TONE23_BANK = [...TONE_BANK.filter(x => x.t === 2 || x.t === 3), ...TONE23_EXTRA];

function newToneQ() {
  const q = sub.quiz;
  const bank = q.mode === "23" ? TONE23_BANK : TONE_BANK;
  // ưu tiên chữ từng sai
  const wrongs = S.mistakes.filter(m => m.type === "tone" && !m.fixed).map(m => m.item);
  const fromWrong = bank.filter(x => wrongs.includes(x.c));
  q.item = fromWrong.length && Math.random() < 0.35 ? pick(fromWrong) : pick(bank);
  q.answered = null;
}

VIEWS.pinyin = () => {
  const tab = sub.ptab || "table";
  const tabs = [["table", "Bảng pinyin"], ["quiz", "Luyện nghe thanh"], ["pairs", "Cặp âm dễ nhầm"], ["sandhi", "Biến điệu"]];
  let body = "";
  if (tab === "table") body = `
    <div class="grid g4 contour" style="margin-bottom:18px">
      ${[1, 2, 3, 4].map(t => `<button class="card" data-say="${TONE_TABLE[0].c[t - 1]}" style="text-align:center;cursor:pointer">
        ${contourSVG(t)}<b class="tc${t}" style="font-size:22px">${TONE_TABLE[0].p[t - 1]}</b>
        <div class="small ink2">${TONE_NAMES[t]}</div><div class="small muted">${TONE_HINT[t]}</div></button>`).join("")}
    </div>
    <p class="eyebrow">Bấm từng ô để nghe · mỗi hàng là 1 âm tiết với 4 thanh</p>
    <div class="tone-grid">${TONE_TABLE.map(r => `<div class="tone-row"><div class="sy">${r.s}</div><div class="cells">
      ${r.c.map((c, i) => `<button class="tcell" data-say="${c}"><b class="tc${i + 1}">${r.p[i]}</b><span>${c}</span></button>`).join("")}</div></div>`).join("")}</div>
    <h2 class="sec">Thanh mẫu (phụ âm đầu)</h2>
    <div class="keys">${INITIALS.map(([k, c, p]) => `<button class="key" data-say="${c}"><b>${k}</b><small>${c} ${p}</small></button>`).join("")}</div>
    <h2 class="sec">Vận mẫu (vần)</h2>
    <div class="keys">${FINALS.map(([k, c, p]) => `<button class="key" data-say="${c}"><b>${k}</b><small>${c} ${p}</small></button>`).join("")}</div>`;

  if (tab === "quiz") {
    sub.quiz = sub.quiz || { mode: "23", n: 0, ok: 0 };
    const q = sub.quiz; if (!q.item) newToneQ();
    const it = q.item, opts = q.mode === "23" ? [2, 3] : [1, 2, 3, 4];
    const ansBtns = opts.map(t => {
      let cls = ""; if (q.answered != null) { if (t === it.t) cls = "right"; else if (t === q.answered) cls = "wrong"; }
      return `<button class="ans ${cls}" data-tone="${t}" ${q.answered != null ? "disabled" : ""}>
        <svg viewBox="0 0 120 70" style="width:70px;height:40px">${contourSVG(t).replace(/^<svg[^>]*>|<\/svg>$/g, "")}</svg>Thanh ${t}<small>${["", "ngang", "lên", "xuống-lên", "xuống"][t]}</small></button>`;
    }).join("");
    const d = today();
    body = `
    <div class="card fc-wrap" style="max-width:640px">
      <div class="row"><div class="seg">
        <button data-qmode="23" class="${q.mode === "23" ? "on" : ""}">Thanh 2 hay 3?</button>
        <button data-qmode="four" class="${q.mode === "four" ? "on" : ""}">Cả 4 thanh</button></div>
        <span class="spacer"></span><span class="pill">Hôm nay ${d.tone} câu</span><span class="pill hsk">Đúng ${q.ok}/${q.n}</span></div>
      <div style="text-align:center;margin-top:24px">
        <button class="btn jade" data-play style="font-size:17px;padding:14px 26px">${SPK.replace('<svg', '<svg style="width:20px;height:20px"')} Nghe</button>
        <div class="quiz-big">${q.answered != null ? esc(it.c) : "？"}</div>
        <div style="min-height:28px;font-size:22px;font-weight:600">${q.answered != null ? `<span class="tc${it.t}">${it.p}</span>` : ""}</div>
      </div>
      <div class="answers ${q.mode === "23" ? "two" : ""}" style="margin-top:14px">${ansBtns}</div>
      <div class="feedback" ${q.answered == null ? "" : "data-doc"}>${q.answered == null ? `<span class="muted small">Nghe và chọn thanh điệu. Bấm Nghe bao nhiêu lần cũng được.</span>` :
        q.answered === it.t ? `<span style="color:var(--jade)">Chính xác! ${TONE_HINT[it.t]}</span>` :
        `<span style="color:var(--seal-ink)">Chưa đúng. Đây là thanh ${it.t}: ${TONE_HINT[it.t]}</span>`}</div>
      ${q.answered != null ? `<div style="text-align:center"><button class="btn" data-next>Câu tiếp →</button></div>` : ""}
      ${buocTiepHTML()}
    </div>
    <div class="card" style="margin-top:18px;max-width:640px;margin-inline:auto">
      <p class="eyebrow">Phân biệt thanh 2 và thanh 3</p>
      <div class="small ink2">Thanh 2 (<span class="tc2">má</span>) bắt đầu ở <b>giữa</b> rồi đi thẳng lên, giọng nhẹ và ngắn. Thanh 3 (<span class="tc3">mǎ</span>) bắt đầu <b>thấp</b>, chìm xuống sâu hơn, giọng trầm và dài hơn. Mẹo: nếu nghe thấy "ồ ồ" trầm ở đầu thì là thanh 3. Đặt tốc độ 0.6x để nghe rõ đường đi của giọng.</div>
    </div>`;
  }

  if (tab === "pairs") {
    body = `<div class="grid g2">${CONFUSABLE.map((g, gi) => `
      <div class="card"><div class="row"><h3 style="font-size:22px">${g.nhom}</h3><span class="spacer"></span><button class="btn sm jade" data-pq="${gi}">Kiểm tra tai</button></div>
      <div class="small ink2" style="margin:6px 0 12px">${g.tip}</div>
      ${g.pairs.map(([a, pa, b, pb]) => `<div class="row" style="margin:8px 0">
        <button class="ans" data-say="${a}" style="flex:1;flex-direction:row;justify-content:center;gap:10px"><span class="zh">${a}</span><span class="tc${toneOf(pa)}">${pa}</span></button>
        <span class="muted">vs</span>
        <button class="ans" data-say="${b}" style="flex:1;flex-direction:row;justify-content:center;gap:10px"><span class="zh">${b}</span><span class="tc${toneOf(pb)}">${pb}</span></button></div>`).join("")}
      ${sub.pq && sub.pq.g === gi ? `<div class="ai-box" style="text-align:center">
          <div class="small muted">Máy vừa đọc một chữ. Chữ nào?</div>
          <div class="row" style="justify-content:center;margin-top:8px">
            <button class="btn sm ghost" data-pqplay>🔊 Nghe lại</button>
            ${sub.pq.opts.map(o => `<button class="btn sm ${sub.pq.ans ? (o.c === sub.pq.item.c ? "jade" : o.c === sub.pq.ans ? "seal" : "ghost") : "ghost"}" data-pqans="${o.c}"><span class="zh" style="font-size:20px">${o.c}</span> ${sub.pq.ans ? o.p : ""}</button>`).join("")}
          </div>${sub.pq.ans ? `<div class="small" data-doc style="margin-top:8px">${sub.pq.ans === sub.pq.item.c ? "✓ Đúng rồi!" : `Đáp án: ${sub.pq.item.c} ${sub.pq.item.p}`} <a href="#" data-pq="${gi}">Câu khác</a></div>` : ""}
        </div>` : ""}
      </div>`).join("")}</div>`;
  }

  if (tab === "sandhi") body = `<div class="grid g2">${SANDHI.map(s => `
    <div class="card"><h3 style="font-size:20px;font-family:var(--display)">${s.t}</h3><div class="small ink2" style="margin-bottom:10px">${s.d}</div>
    ${s.ex.map(([h, p, n]) => `<div class="row" style="padding:8px 0;border-top:1px dashed var(--line)">${speakBtn(h)}
      <span class="sent" style="font-size:24px">${rubyHTML(h, p)}</span><span class="spacer"></span><span class="small muted">${n}</span></div>`).join("")}
    </div>`).join("")}</div>`;

  return `<div class="tabs">${tabs.map(([k, t]) => `<button class="${tab === k ? "on" : ""}" data-ptab="${k}">${t}</button>`).join("")}</div>${body}`;
};

VIEWS.pinyin_after = v => {
  v.querySelectorAll("[data-ptab]").forEach(b => b.onclick = () => { sub.ptab = b.dataset.ptab; render(); });
  v.querySelectorAll("[data-qmode]").forEach(b => b.onclick = () => { sub.quiz.mode = b.dataset.qmode; newToneQ(); render(); });
  const play = v.querySelector("[data-play]");
  if (play) {
    play.onclick = () => speak(sub.quiz.item.c);
    if (sub.quiz.answered == null && !sub.quiz.autoplayed) { sub.quiz.autoplayed = true; setTimeout(() => speak(sub.quiz.item.c), 250); }
  }
  v.querySelectorAll("[data-tone]").forEach(b => b.onclick = () => {
    const q = sub.quiz, t = +b.dataset.tone, ok = t === q.item.t;
    q.answered = t; q.n++; if (ok) q.ok++;
    logActivity("tone"); skill("pinyin", ok);
    if (!ok) addMistake("tone", q.item.c, `${q.item.c} ${q.item.p} là thanh ${q.item.t}, bạn chọn thanh ${t}`);
    render(); speak(q.item.c);
    v.querySelector(".buoc-tiep")?.scrollIntoView({ block: "nearest" }); // vừa đủ 10 câu: nút hiện ở cuối thẻ, dễ khuất dưới thanh dưới
  });
  const nx = v.querySelector("[data-next]");
  if (nx) nx.onclick = () => { newToneQ(); sub.quiz.autoplayed = true; render(); speak(sub.quiz.item.c); }; // đọc ngay trong lượt bấm để iPhone/iPad cho phép phát tiếng
  v.querySelectorAll("[data-pq]").forEach(b => b.onclick = e => {
    e.preventDefault(); const g = CONFUSABLE[+b.dataset.pq];
    const pr = pick(g.pairs), opts = [{ c: pr[0], p: pr[1] }, { c: pr[2], p: pr[3] }];
    sub.pq = { g: +b.dataset.pq, opts: shuffle(opts), item: pick(opts), ans: null };
    render(); speak(sub.pq.item.c);
  });
  const pp = v.querySelector("[data-pqplay]"); if (pp) pp.onclick = () => speak(sub.pq.item.c);
  v.querySelectorAll("[data-pqans]").forEach(b => b.onclick = () => {
    if (sub.pq.ans) return;
    sub.pq.ans = b.dataset.pqans; const ok = sub.pq.ans === sub.pq.item.c;
    skill("pinyin", ok); logActivity("tone");
    if (!ok) addMistake("tone", sub.pq.item.c, `Nhầm ${CONFUSABLE[sub.pq.g].nhom}: nghe ${sub.pq.item.c} ${sub.pq.item.p}, chọn ${sub.pq.ans}`);
    render();
  });
};

