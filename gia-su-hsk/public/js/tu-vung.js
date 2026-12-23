/* Trang Từ vựng: danh sách, chi tiết từ (modal), đặt câu, flashcard ôn giãn cách. */

/* ============================================================
   TỪ VỰNG: danh sách, chi tiết từ, đặt câu (AI), flashcard
   ============================================================ */
function wordStatus(h) { return isMastered(h) ? "m" : S.words[h] ? "l" : ""; }
const PAGE = 60;
function filteredWords() {
  const tp = sub.topic || "all", lv = sub.lv || 0, q = norm(sub.q || "");
  return ALL_WORDS.filter(w => (tp === "all" || w.topic === tp) && (!lv || w.l === lv) &&
    (!q || [w.h, w.p, w.hv, w.n].some(x => norm(x).includes(q))));
}

VIEWS.vocab = () => {
  const tab = sub.vtab || "list";
  const tabs = [["list", "Danh sách từ"], ["flash", "Flashcard"], ["look", "Chữ dễ nhầm"]];
  let body = "";
  if (tab === "list") {
    const tp = sub.topic || "all", lv = sub.lv || 0, list = filteredWords(), lim = sub.vlimit || PAGE;
    const lvCount = l => { const ws = ALL_WORDS.filter(w => w.l === l); return `${ws.filter(w => isMastered(w.h)).length}/${ws.length}`; };
    body = `
      <div class="row">
        <div class="seg">${[0, 1, 2, 3, 4].map(l => `<button data-lv="${l}" class="${lv === l ? "on" : ""}">${l ? `HSK ${l} <span>${lvCount(l)}</span>` : `Mọi cấp`}</button>`).join("")}</div>
        <input type="search" id="vq" aria-label="Tìm từ" value="${esc(sub.q || "")}" placeholder="🔍 Tìm chữ Hán, pinyin, Hán Việt, nghĩa…" style="flex:1;min-width:200px">
      </div>
      <div class="topic-chips" style="margin-top:12px">
        <button class="tchip ${tp === "all" ? "on" : ""}" data-topic="all"><i>全</i>Tất cả</button>
        ${TOPICS.map(t => { const n = t.words.filter(w => isMastered(w.h)).length;
          return `<button class="tchip ${tp === t.id ? "on" : ""}" data-topic="${t.id}"><i>${t.icon}</i>${t.ten} <span class="small ink2">${n}/${t.words.length}</span></button>`; }).join("")}
        <button class="tchip ${tp === "hsk" ? "on" : ""}" data-topic="hsk"><i>册</i>Danh sách HSK</button>
      </div>
      <div class="row" style="margin-top:12px">
        <span class="small muted">${list.length} từ</span><span class="spacer"></span>
        <span class="small muted"><span class="pill">● chưa học</span> <span class="pill ok">● đang học</span> <span class="pill hsk">● đã thuộc</span></span>
        <button class="btn sm seal" data-flashtopic>Ôn nhóm này</button>
      </div>
      <div class="words">${list.slice(0, lim).map(w => `
        <button class="wcard" data-word="${w.h}">
          <span class="dot ${wordStatus(w.h)}"></span>
          <div class="h">${rubyHTML(w.h, w.p, { speakable: false })}</div>
          <div class="hv">${w.hv || ""}</div><div class="n">${w.n}</div>
          <div style="margin-top:8px"><span class="pill hsk">HSK ${w.l}</span> ${isDue(w.h) ? `<span class="pill due">đến hạn</span>` : ""}</div>
        </button>`).join("")}</div>
      ${list.length > lim ? `<div style="text-align:center;margin-top:16px"><button class="btn ghost" data-more>Xem thêm ${Math.min(PAGE, list.length - lim)} từ (còn ${list.length - lim})</button></div>` : ""}
      ${!list.length ? `<div class="empty">Không tìm thấy từ nào.</div>` : ""}`;
  }
  if (tab === "flash") body = flashHTML();
  if (tab === "look") body = `<p class="ink2 small" style="margin-top:0">Những chữ trông giống nhau hay bị nhầm. Bấm chữ để nghe.</p>
    <div class="grid g2">${LOOKALIKES.map(l => `<div class="card"><div class="look">
      ${l.set.map((c, i) => `<button class="tzg" data-say="${c}" style="cursor:pointer;padding:0"><span>${c}</span></button><div class="small" style="margin-right:6px"><b class="tc${toneOf(l.p[i])}">${l.p[i]}</b></div>`).join("")}
      </div><div class="small ink2" style="margin-top:12px">${l.note}</div></div>`).join("")}</div>`;
  return `<div class="tabs">${tabs.map(([k, t]) => `<button class="${tab === k ? "on" : ""}" data-vtab="${k}">${t}</button>`).join("")}</div>${body}`;
};

VIEWS.vocab_after = v => {
  v.querySelectorAll("[data-vtab]").forEach(b => b.onclick = () => { sub.vtab = b.dataset.vtab; render(); });
  v.querySelectorAll("[data-topic]").forEach(b => b.onclick = () => { sub.topic = b.dataset.topic; sub.vlimit = PAGE; render(); });
  v.querySelectorAll("[data-lv]").forEach(b => b.onclick = () => { sub.lv = +b.dataset.lv; sub.vlimit = PAGE; render(); });
  v.querySelectorAll("[data-word]").forEach(b => b.onclick = () => openWord(b.dataset.word));
  const ft = v.querySelector("[data-flashtopic]"); if (ft) ft.onclick = () => startFlash("topic");
  const mo = v.querySelector("[data-more]"); if (mo) mo.onclick = () => { sub.vlimit = (sub.vlimit || PAGE) + PAGE; render(); };
  const q = v.querySelector("#vq");
  if (q) { // đang soạn chữ bằng bộ gõ thì chờ xong, render() sẽ thay ô nhập
    let t;
    const tim = () => {
      clearTimeout(t); sub.q = q.value; sub.vlimit = PAGE;
      t = setTimeout(() => {
        if (!q.isConnected) return; // đã chuyển trang hoặc đã vẽ lại
        const dangGo = document.activeElement === q, a = q.selectionStart, b = q.selectionEnd;
        render();
        if (dangGo) { const n = $("#vq"); n.focus(); n.setSelectionRange(a, b); }
      }, 300);
    };
    q.oninput = e => { if (!e.isComposing) tim(); };
    q.addEventListener("compositionstart", () => clearTimeout(t));
    q.addEventListener("compositionend", tim); // Chrome bắn input trước, Safari bắn sau
  }
  flashAfter(v);
};

/* ---------- Chi tiết từ + đặt câu ---------- */
const topicName = w => TOPICS.find(t => t.id === w.topic)?.ten || `Danh sách HSK ${w.l}`;
function enrichPrompt(w) {
  return `${TUTOR}
Hãy soạn thẻ học cho từ "${w.h}" (${flatPy(w.p)}${w.hv ? `, Hán Việt: ${w.hv}` : ""}, nghĩa: ${w.n}, HSK ${w.l}).
Chỉ trả về JSON:
{"vd": {"h": "một câu ví dụ ngắn, tự nhiên, chỉ dùng từ vựng từ HSK ${Math.max(w.l, 2)} trở xuống", "p": "pinyin của câu", "n": "nghĩa tiếng Việt"},
 "cum": ["2–3 cụm từ hay đi kèm, dạng: 中文 — nghĩa tiếng Việt"],
 "bo": "tách bộ thủ từng chữ, dạng: 字 = 宀 (miên: mái nhà) + 子 (tử: con)",
 "meo": "một mẹo nhớ mặt chữ ngắn bằng tiếng Việt; nếu có chữ dễ nhầm thì nêu cách phân biệt"}`;
}
// Thiếu một trong các trường này là wordDetailHTML ném lỗi, thẻ không mở được
const theHienDuoc = x => ["h", "p", "n"].every(k => typeof x?.vd?.[k] === "string") && Array.isArray(x.cum);
function wordDetailHTML(w) {
  if (!w.vd) return `<div class="info-block" id="enrich"><p class="eyebrow">Ví dụ · bộ thủ · mẹo nhớ</p>
    <div class="small muted" style="margin-bottom:8px">Từ trong danh sách HSK chưa có ví dụ. Gia sư sẽ soạn và lưu lại cho lần sau.</div>
    <button class="btn jade" id="enrichGo">✨ Nhờ gia sư soạn thẻ</button><div id="enrichOut"></div></div>`;
  return `<div class="info-block"><p class="eyebrow">Ví dụ</p>
      <div class="row" style="align-items:flex-start">${speakBtn(w.vd.h)}<div style="flex:1;min-width:0"><div class="sent">${rubyHTML(w.vd.h, w.vd.p)}</div><div class="ink2 small">${esc(w.vd.n)}</div></div></div>
      <div class="row" style="margin-top:6px"><button class="btn sm ghost" data-sayslow="${esc(w.vd.h)}">🐢 Nghe chậm 0.6x</button></div>
    </div>
    <div class="info-block grid g2" style="gap:14px">
      <div><p class="eyebrow">Tách bộ thủ</p><div class="zh small" style="font-size:15px">${esc(w.bo)}</div></div>
      <div><p class="eyebrow">Mẹo nhớ chữ</p><div class="small" style="font-size:15px">${esc(w.meo)}</div></div>
    </div>
    <div class="info-block"><p class="eyebrow">Cụm từ hay đi kèm</p>
      ${(w.cum || []).map(c => { const [zh, vn] = String(c).split(/\s+[—-]\s+/); return `<div class="row" style="margin:4px 0">${speakBtn(zh)}<span class="zh" style="font-size:18px">${esc(zh)}</span><span class="small muted">${esc(vn || "")}</span></div>`; }).join("")}
    </div>`;
}
function openWord(h, focusPractice = false) {
  const w = WORD[h]; if (!w) return;
  closeModal();
  const bg = document.createElement("div"); bg.className = "modal-bg"; bg.id = "modal";
  const ws = S.words[h];
  bg.innerHTML = `<div class="modal" role="dialog" aria-modal="true" aria-label="${esc(w.h)}">
    <button class="xbtn" data-close aria-label="Đóng">×</button>
    <div class="wd-head">
      <div class="wd-tiles">${[...w.h].filter(isHan).map(c => `<button class="tzg" data-say="${esc(DA_AM.has(c) ? w.h : c)}" style="padding:0;cursor:pointer"><span>${c}</span></button>`).join("")}</div>
      <div>
        <div class="row"><span style="font-size:26px;font-weight:600">${pyHTML(w.p)}</span>${speakBtn(w.h)}</div>
        ${w.hv ? `<div class="small" style="color:var(--gold-ink);font-weight:700;letter-spacing:.6px;text-transform:uppercase;margin-top:4px">Hán Việt: ${w.hv}</div>` : ""}
        <div style="font-family:var(--display);font-size:22px;margin-top:2px">${w.n}</div>
        <div style="margin-top:8px"><span class="pill hsk">HSK ${w.l}</span> <span class="pill">${topicName(w)}</span>
          ${ws ? `<span class="pill ok">Hộp ôn ${ws.box}/${INTERVALS.length - 1} · ôn lại ${ws.due}</span>` : ""}</div>
      </div>
    </div>
    <div id="wdBody">${wordDetailHTML(w)}</div>
    <div class="info-block" id="practice"><p class="eyebrow">Tự đặt câu với 「${w.h}」</p>
      <div class="small muted" style="margin-bottom:8px">Gõ chữ Hán hoặc pinyin. Gia sư sẽ sửa và giải thích bằng tiếng Việt, không viết hộ bạn.</div>
      <textarea id="sentIn" aria-label="Câu của bạn với ${w.h}" rows="2" placeholder="Ví dụ: 我…${w.h}…">${esc(nhap("tu-" + w.h))}</textarea>
      <div class="row" style="margin-top:10px"><button class="btn seal" id="sentGo">Nhờ gia sư sửa</button><span class="small muted">Hôm nay: ${today().sentence || 0}/2 câu</span></div>
      <div id="sentOut">${aiCache["tu-" + w.h] || ""}</div>
    </div>
  </div>`;
  moModal(bg, true);
  bg.querySelector(".xbtn").focus();
  bg.onclick = e => { if (e.target === bg || e.target.closest("[data-close]")) closeModal(); };
  const bindDetail = () => {
    const sl = bg.querySelector("[data-sayslow]"); if (sl) sl.onclick = e => speak(e.currentTarget.dataset.sayslow, 0.6);
    const eg = bg.querySelector("#enrichGo");
    if (eg) eg.onclick = () => aiRun(bg.querySelector("#enrichOut"), enrichPrompt(w), r => {
      const x = { vd: r.vd, cum: r.cum, bo: r.bo, meo: r.meo };
      if (!theHienDuoc(x) || !x.cum.length || ![x.vd.h, x.vd.p, x.vd.n, x.bo, x.meo, ...x.cum].every(s => typeof s === "string" && s.trim())) throw new Error("bad-json");
      S.extra[w.h] = x; Object.assign(w, x); Store.save();
      setTimeout(() => { bg.querySelector("#wdBody").innerHTML = wordDetailHTML(w); bindDetail(); }, 0);
      return "";
    }, "Gia sư đang soạn thẻ từ…");
  };
  bindDetail();
  bg.querySelector("#sentIn").oninput = e => luuNhap("tu-" + w.h, e.target.value);
  bg.querySelector("#sentGo").onclick = () => checkSentence(w);
  if (focusPractice) setTimeout(() => { bg.querySelector("#practice").scrollIntoView({ behavior: "smooth" }); bg.querySelector("#sentIn").focus(); }, 200);
  else speak(w.h);
}
function closeModal() {
  const dangMo = $("#modal");
  goModal();
  if (dangMo?.dataset.muc && !dangLui && history.state?.them) { dangLui = true; history.back(); }
  if (!dangMo?.matches(".them-bg") && (route === "vocab" || route === "home")) render();
  if (dangMo) traFocus(moTu);
}

function checkSentence(w) {
  const txt = $("#sentIn").value.trim();
  if (!txt) { toast("Bạn hãy viết một câu trước nhé."); return; }
  aiRun($("#sentOut"), correctPrompt(`Học viên đặt câu với từ "${w.h}" (${flatPy(w.p)}${w.hv ? `, Hán Việt: ${w.hv}` : ""}, nghĩa: ${w.n}).`, txt), r => {
    logActivity("sentence"); skill("vocab", !!r.dung); logErrors(r.loi, `câu với 「${w.h}」`);
    xoaNhap("tu-" + w.h, txt);
    return correctionHTML(r);
  }, null, "tu-" + w.h); // giữ kết quả: đóng thẻ khi đang chờ thì mở lại vẫn thấy
}

/* ---------- Flashcard ôn giãn cách ---------- */
const FC_MODES = [["h2n", "Chữ → nghĩa"], ["n2h", "Nghĩa → chữ"], ["listen", "Nghe → chữ"]];
function startFlash(scope) {
  let q = [];
  if (scope === "due") q = dueList().map(w => w.h).slice(0, 20);
  if (scope === "new") { q = newList().slice(0, sub.newN || 5).map(w => w.h); delete sub.newN; } // newN: buổi học hôm nay đặt
  if (scope === "topic") q = shuffle(filteredWords().filter(w => sub.lv || w.l <= curLv()).map(w => w.h)).slice(0, 40); // chưa chọn cấp thì không lấy từ trên cấp đang học
  if (scope === "mistakes") q = [...new Set(S.mistakes.filter(m => !m.fixed && WORD[m.item]).map(m => m.item))];
  if (!q.length) {
    if (scope === "due") { toast("Không còn từ đến hạn. Học thêm 5 từ mới nhé!"); return startFlash("new"); }
    if (scope === "new") { toast("Bạn đã học hết từ mẫu. Ôn lại theo chủ đề nhé!"); return startFlash("topic"); }
    toast(scope === "topic" && filteredWords().length ? `Nhóm này chỉ có từ khó hơn HSK ${curLv()}. Vào Danh sách từ, chọn cấp cao hơn để ôn.` : "Chưa có từ nào trong nhóm này."); return;
  }
  if (scope !== "new") q = shuffle(q);
  const xem = scope === "new" ? q.length : 0; // từ mới: xem hết một lượt mặt sau rồi mới hỏi, lượt xem không chấm
  if (xem) q = [...q, ...shuffle(q)];
  sub.fc = { scope, xem, queue: q, i: 0, flip: false, mode: sub.fc?.mode || "h2n", again: {}, stats: [0, 0, 0, 0], pick: null };
  sub.vtab = "flash";
  closeModal(); go("vocab");
  if (xem) speak(q[0]);
}
const SCOPE_NAME = { due: "Từ đến hạn", new: "Từ mới", topic: "Theo chủ đề", mistakes: "Từ hay sai" };

function flashHTML() {
  const f = sub.fc;
  const starter = `<div class="grid g4">
      <button class="card" data-scope="due" style="text-align:left"><p class="eyebrow">Ôn hôm nay</p><div class="stat-n">${dueList().length}</div><div class="small muted">từ đến hạn</div></button>
      <button class="card" data-scope="new" style="text-align:left"><p class="eyebrow">Từ mới</p><div class="stat-n">${Math.min(5, newList().length)}</div><div class="small muted">học tiếp 5 từ</div></button>
      <button class="card" data-scope="topic" style="text-align:left"><p class="eyebrow">Chủ đề đang chọn</p><div class="stat-n" style="font-size:22px">${sub.topic && sub.topic !== "all" ? TOPICS.find(t => t.id === sub.topic).ten : "Tất cả"}</div></button>
      <button class="card" data-scope="mistakes" style="text-align:left"><p class="eyebrow">Hay quên</p><div class="stat-n">${new Set(S.mistakes.filter(m => !m.fixed && WORD[m.item]).map(m => m.item)).size}</div><div class="small muted">từ trong sổ lỗi</div></button></div>`;
  if (!f) return `<p class="ink2">Chọn nhóm từ để bắt đầu. Ôn đúng lúc sắp quên giúp nhớ lâu: nhớ tốt thì lần ôn sau giãn ra (1 → 2 → 4 → 7 → 15 → 30 ngày).</p>${starter}`;
  const modeSeg = `<div class="seg">${FC_MODES.map(([k, t]) => `<button data-fcmode="${k}" class="${f.mode === k ? "on" : ""}">${t}</button>`).join("")}</div>`;
  if (f.i >= f.queue.length) {
    const [a, b, c, d] = f.stats, bt = buocTiepHTML();
    return `<div class="card fc-wrap" style="text-align:center"><div class="quiz-big">完成！</div>
      <h3 data-doc>Xong lượt ôn: ${SCOPE_NAME[f.scope]}</h3>
      <div class="row" style="justify-content:center;margin:14px 0"><span class="pill due">Quên ${a}</span><span class="pill ok">Khó ${b}</span><span class="pill hsk">Nhớ ${c}</span><span class="pill">Dễ ${d}</span></div>
      <div class="row" style="justify-content:center"><button class="btn ${bt ? "ghost" : "seal"}" data-scope="due">Ôn từ đến hạn</button><button class="btn ghost" data-scope="new">5 từ mới</button>${bt ? "" : `<button class="btn ghost" data-home>Về trang chủ</button>`}</div>${bt}</div>${"<div style='height:18px'></div>" + starter}`;
  }
  const w = WORD[f.queue[f.i]];
  let front = "", back = "";
  const backFull = `<div class="zh-big">${rubyHTML(w.h, w.p, { speakable: false })}</div>
      <div class="small" style="color:var(--gold-ink);font-weight:700;letter-spacing:.6px;text-transform:uppercase">${w.hv || ""}</div>
      <div class="mean">${w.n}</div>
      ${w.vd ? `<div class="small ink2 zh" style="margin-top:10px">${esc(w.vd.h)}</div><div class="small muted">${esc(w.vd.n)}</div>` : ""}
      ${w.meo ? `<div class="small muted" style="margin-top:8px">💡 ${esc(w.meo)}</div>` : ""}`;
  const dem = f.i < f.xem ? `Từ mới · xem trước ${f.i + 1}/${f.xem}` : f.xem ? `Từ mới · nhớ lại ${f.i + 1 - f.xem}/${f.queue.length - f.xem}` : `${SCOPE_NAME[f.scope]} · ${f.i + 1}/${f.queue.length}`;
  if (f.i < f.xem) return `<div class="fc-wrap">
    <div class="row" style="margin-bottom:12px"><span class="small ink2">Nghe, đọc to theo, nhớ mặt chữ</span><span class="spacer"></span><span class="small muted">${dem}</span></div>
    <div class="progress-line"><i style="width:${f.i / f.queue.length * 100}%"></i></div>
    <div class="fc" style="cursor:default"><div class="fc-inner"><div class="fc-face fc-back" style="transform:none">${backFull}</div></div></div>
    <div class="row" style="justify-content:center;margin-top:12px">${speakBtn(w.h)}<button class="btn sm ghost" data-openw="${w.h}">Xem chi tiết & đặt câu</button></div>
    <div style="text-align:center;margin-top:16px"><button class="btn" data-xemtiep>${f.i + 1 < f.xem ? "Từ kế →" : "Bắt đầu nhớ lại →"}</button></div>
  </div>`;
  if (f.mode === "h2n") { front = `<div class="zh-big" style="font-size:80px">${esc(w.h)}</div><div class="muted small">Nghĩa là gì? Đọc thế nào? Bấm để lật</div>`; back = backFull; }
  if (f.mode === "n2h") { front = `<div class="mean">${w.n}</div>${w.hv ? `<div class="small" style="color:var(--gold-ink);margin-top:6px">Hán Việt: ${w.hv}</div>` : ""}<div class="muted small" style="margin-top:14px">Hình dung chữ Hán trong đầu (hoặc viết ra giấy), rồi bấm để lật</div>`; back = backFull; }
  if (f.mode === "listen") {
    if (!f.opts || f.optsFor !== w.h) { const same = ALL_WORDS.filter(x => x.h !== w.h && x.h.length === w.h.length); f.opts = shuffle([w, ...shuffle(same).slice(0, 3)]); f.optsFor = w.h; f.pick = null; }
    return `<div class="fc-wrap">
      <div class="row" style="margin-bottom:12px">${modeSeg}<span class="spacer"></span><span class="small muted">${dem}</span></div>
      <div class="progress-line"><i style="width:${f.i / f.queue.length * 100}%"></i></div>
      <div class="card" style="text-align:center">
        <button class="btn jade" data-fcplay style="font-size:17px;padding:14px 26px">🔊 Nghe từ</button>
        <div class="answers" style="margin-top:18px">${f.opts.map(o => `<button class="ans ${f.pick ? (o.h === w.h ? "right" : o.h === f.pick ? "wrong" : "") : ""}" data-lpick="${o.h}" ${f.pick ? "disabled" : ""}><span class="zh">${o.h}</span>${f.pick ? `<small>${flatPy(o.p)} · ${o.n}</small>` : ""}</button>`).join("")}</div>
        ${f.pick ? `<div class="feedback" data-doc>${f.pick === w.h ? `<span style="color:var(--jade)">Đúng! ${w.h} ${flatPy(w.p)} — ${w.n}</span>` : `<span style="color:var(--seal-ink)">Đáp án: ${w.h} ${flatPy(w.p)} — ${w.n}</span>`}</div>
          <button class="btn" data-lnext>Tiếp →</button>` : `<div class="feedback muted small">Nghe và chọn chữ đúng</div>`}
      </div></div>`;
  }
  return `<div class="fc-wrap">
    <div class="row" style="margin-bottom:12px">${modeSeg}<span class="spacer"></span><span class="small muted">${dem}</span></div>
    <div class="progress-line"><i style="width:${f.i / f.queue.length * 100}%"></i></div>
    <div class="fc ${f.flip ? "flip" : ""}" id="fc"><div class="fc-inner">
      <div class="fc-face" ${f.flip ? 'aria-hidden="true"' : ""}>${front}</div>
      <div class="fc-face fc-back" ${f.flip ? "" : 'aria-hidden="true"'}>${back}</div></div></div>
    <div class="row" style="justify-content:center;margin-top:12px">${speakBtn(w.h)}<button class="btn sm ghost" data-openw="${w.h}">Xem chi tiết & đặt câu</button></div>
    ${f.flip ? `<div class="grade" role="group" aria-label="Chấm thẻ">
      <button class="g-0" data-g="0">Quên<small>ôn lại ngay</small></button>
      <button class="g-1" data-g="1">Khó<small>${nextDays(w.h, 1)} ngày</small></button>
      <button class="g-2" data-g="2">Nhớ<small>${nextDays(w.h, 2)} ngày</small></button>
      <button class="g-3" data-g="3">Dễ<small>${nextDays(w.h, 3)} ngày</small></button></div>` :
      `<div style="text-align:center;margin-top:16px"><button class="btn" data-flip>Lật thẻ (Space)</button></div>`}
  </div>`;
}
function fcXem() { // xong một thẻ xem trước
  const f = sub.fc; f.i++; render();
  if (f.i < f.xem || f.mode === "listen") speak(f.queue[f.i]);
}
function fcNext(g) {
  const f = sub.fc, h = f.queue[f.i], cu = structuredClone(f);
  coHoanTac(`${h}: ${["Quên", "Khó", "Nhớ", "Dễ"][g]}`, h, () => gradeWord(h, g), () => { if (sub.fc === f) sub.fc = cu; });
  f.stats[g]++;
  if (g === 0 && !f.again[h]) { f.again[h] = 1; f.queue.push(h); }
  f.i++; f.flip = false; f.pick = null;
  render();
  if (f.mode === "listen" && f.i < f.queue.length) speak(f.queue[f.i]);
}
function flashAfter(v) {
  v.querySelectorAll("[data-scope]").forEach(b => b.onclick = () => startFlash(b.dataset.scope));
  const hm = v.querySelector("[data-home]"); if (hm) hm.onclick = () => go("home");
  const f = sub.fc; if (!f || sub.vtab !== "flash") return;
  v.querySelectorAll("[data-fcmode]").forEach(b => b.onclick = () => { f.mode = b.dataset.fcmode; f.flip = false; render(); if (f.mode === "listen") speak(f.queue[f.i]); });
  const fc = v.querySelector("#fc"); if (fc) fc.onclick = () => { f.flip = !f.flip; render(); if (f.flip) speak(f.queue[f.i]); };
  const fl = v.querySelector("[data-flip]"); if (fl) fl.onclick = () => { f.flip = true; render(); speak(f.queue[f.i]); };
  v.querySelectorAll("[data-g]").forEach(b => b.onclick = () => fcNext(+b.dataset.g));
  const ow = v.querySelector("[data-openw]"); if (ow) ow.onclick = () => openWord(ow.dataset.openw);
  const xt = v.querySelector("[data-xemtiep]"); if (xt) xt.onclick = fcXem;
  const pl = v.querySelector("[data-fcplay]"); if (pl) pl.onclick = () => speak(f.queue[f.i]);
  v.querySelectorAll("[data-lpick]").forEach(b => b.onclick = () => { f.pick = b.dataset.lpick; render(); speak(f.queue[f.i]); });
  const ln = v.querySelector("[data-lnext]"); if (ln) ln.onclick = () => fcNext(f.pick === f.queue[f.i] ? 2 : 0);
}
addEventListener("keydown", e => {
  if (route !== "vocab" || sub.vtab !== "flash" || !sub.fc || $("#modal") || e.metaKey || e.ctrlKey || e.altKey || /textarea|input/i.test(e.target.tagName)) return;
  const f = sub.fc; if (f.i >= f.queue.length) return;
  if (f.i < f.xem) { if (e.code === "Space" && !e.target.closest("button,a,summary")) { e.preventDefault(); if (!e.repeat) fcXem(); } return; }
  if (f.mode === "listen") return;
  if (e.code === "Space" && !e.target.closest("button,a,summary")) { e.preventDefault(); f.flip = !f.flip; render(); if (f.flip) speak(f.queue[f.i]); }
  if (f.flip && !e.repeat && ["1", "2", "3", "4"].includes(e.key)) fcNext(+e.key - 1);
});

