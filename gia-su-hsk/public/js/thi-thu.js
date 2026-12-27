/* Trang Thi thử theo cấp. */

/* ============================================================
   THI THỬ MINI THEO CẤP: 10 câu trộn nghe, thanh điệu, đọc, sắp xếp câu
   ============================================================ */
const MOCK_SCALE = { 1: [200, 120], 2: [200, 120], 3: [300, 180], 4: [300, 180] }; // [tổng điểm, điểm đạt] của đề thật
function buildMock(L) {
  const pool = shuffle(LV_WORDS(L).filter(w => w.n)), others = n => shuffle(pool).slice(0, n);
  const take = k => pool.splice(0, k);
  const opts = (w, key) => shuffle([w, ...others(12).filter((x, i, a) => x.h !== w.h && x[key] !== w[key] && a.findIndex(y => y[key] === x[key]) === i).slice(0, 3)]); // từ cùng nghĩa (哪儿, 哪里) chỉ hiện một lần
  const qs = [];
  take(3).forEach(w => qs.push({ k: "listen", w, o: opts(w, "n").map(x => x.n), a: w.n }));
  // Từ toàn thanh nhẹ không có phương án nhiễu nên không dùng cho câu thanh điệu
  const py = [];
  for (let i = 0; i < pool.length && py.length < 2;) if (pool[i].p.split(" ").some(toneOf)) py.push(...pool.splice(i, 1)); else i++;
  py.forEach(w => qs.push({ k: "py", w, o: shuffle([w.p, ...toneVariants(w.p)]), a: w.p }));
  take(3).forEach(w => qs.push({ k: "mean", w, o: opts(w, "n").map(x => x.n), a: w.n }));
  shuffle(GRAMMAR.filter(g => g.lv === L).flatMap(g => g.bt)).slice(0, 2).forEach(b => qs.push({ k: "order", b }));
  return { L, qs, ans: {}, done: false, score: 0 };
}
/* Số câu đã làm của đề chưa nộp; 0 là chưa bắt đầu hoặc đã nộp */
function cauDaLam() {
  const m = sub.mk;
  return !m || m.done ? 0 : m.qs.filter((q, i) => q.k === "order" ? sub.ow?.[`mk-${i}`]?.ans?.length : m.ans[i] != null).length;
}
/* Đề đang làm dở nằm ở S.drafts["thi-" + cấp] để tải lại trang vẫn còn đúng đề, đáp án và câu đang làm (cau).
   Gọi sau mỗi lần vẽ trang; chưa làm câu nào hoặc đã nộp thì xóa */
function luuDe() {
  const m = sub.mk, k = "thi-" + m.L;
  S.drafts = S.drafts || {};
  if (cauDaLam()) S.drafts[k] = { L: m.L, cau: m.cau || 0, ans: m.ans, qs: m.qs.map((q, i) => {
    const o = sub.ow?.[`mk-${i}`]; return q.k === "order" ? { k: q.k, dap: q.b.dap, order: o.order, ans: o.ans } : { k: q.k, h: q.w.h, o: q.o }; }) };
  else if (S.drafts[k]) delete S.drafts[k];
  else return;
  Store.save();
}
/* Dựng lại đề từ bản lưu; cũng dùng để kiểm file nhập (docSaoLuu). Sai khung hoặc từ, câu không còn trong dữ liệu thì trả null */
function moDe(x, L) {
  if (x?.L !== L || !Array.isArray(x.qs) || !x.qs.length) return null;
  const bt = GRAMMAR.filter(g => g.lv === L).flatMap(g => g.bt), ans = {}, ow = {};
  const qs = x.qs.map((q, i) => {
    if (q?.k === "order") {
      const b = bt.find(b => b.dap === q.dap), n = b?.words.length;
      if (!b || !laMa(q.order, n) || q.order.length !== n || !laMa(q.ans, n)) return null;
      ow[`mk-${i}`] = { order: [...q.order], ans: [...q.ans], res: null, msg: "" };
      return { k: "order", b };
    }
    const w = WORD[q?.h], a = q?.k === "py" ? w?.p : w?.n;
    if (!["listen", "py", "mean"].includes(q?.k) || w?.h !== q.h || !Array.isArray(q.o) || !q.o.every(o => typeof o === "string") || !q.o.includes(a)) return null;
    if (q.o.includes(x.ans?.[i])) ans[i] = x.ans[i];
    return { k: q.k, w, o: [...q.o], a };
  });
  return qs.every(Boolean) ? { de: { L, qs, ans, cau: Number.isInteger(x.cau) ? x.cau : 0, done: false, score: 0 }, ow } : null;
}
const MOCK_TITLE = { listen: "Nghe — chọn nghĩa đúng", py: "Thanh điệu — chọn pinyin đúng", mean: "Đọc — chọn nghĩa của từ", order: "Sắp xếp thành câu" };

VIEWS.mock = () => {
  const L = lvXem();
  if (sub.mk?.L !== L) {
    Object.keys(sub.ow || {}).forEach(k => { if (k.startsWith("mk-")) delete sub.ow[k]; }); // đề mới không dính bài làm cũ
    const cu = moDe(S.drafts?.["thi-" + L], L);
    sub.mk = cu ? { ...cu.de, moLai: true } : buildMock(L);
    if (cu) sub.ow = { ...sub.ow, ...cu.ow };
  }
  const m = sub.mk, [tot, pass] = MOCK_SCALE[L];
  m.qs.forEach((q, i) => { if (q.k === "order") orderCheck(`mk-${i}`, q.b.words, q.b.dap, { alt: q.b.alt }); });
  const body = m.qs.map((q, i) => {
    const a = m.ans[i], head = `<div class="small muted">Câu ${i + 1} · ${MOCK_TITLE[q.k]}</div>`;
    if (q.k === "order") return `<div class="qbox">${head}<div style="margin-top:8px">${owHTML(`mk-${i}`, q.b.words, { exam: true, done: m.done })}</div></div>`;
    const stem = q.k === "listen" ? `<button class="btn jade" data-say="${esc(q.w.h)}" style="margin-top:8px">▶ Nghe từ</button>${m.done ? ` <b class="zh">${esc(q.w.h)}</b> ${pyHTML(q.w.p)}` : ""}`
      : `<div class="zh" style="font-size:34px;margin-top:6px">${esc(q.w.h)}</div>${q.k === "mean" && m.done ? pyHTML(q.w.p) : ""}`;
    return `<div class="qbox">${head}${stem}<div class="answers two" style="margin-top:10px">${q.o.map(o => {
      const cls = !m.done ? (a === o ? "picked" : "") : o === q.a ? "right" : a === o ? "wrong" : "";
      return `<button class="ans ${cls}" data-mk="${i}" data-v="${esc(o)}" ${m.done ? "disabled" : ""}>${q.k === "py" ? pyHTML(o) : esc(o)}</button>`; }).join("")}</div></div>`;
  }).join("");
  const pct = m.done ? Math.round(m.score / m.qs.length * 100) : 0, pts = Math.round(pct / 100 * tot);
  // luôn có một dòng chú thích, để câu trả lời đầu tiên không đẩy trang xuống
  return `<div class="${cauDaLam() ? "khoa" : ""}">${lvBarHTML(cauDaLam() ? "🔒 Đang làm bài, cấp đã khóa" : S.mock[L] != null ? `Điểm cao nhất HSK ${L}: ${S.mock[L]}%` : "Trả lời câu đầu là khóa cấp")}</div>${doCapKhac("thi-")}
  <div class="card"><p class="eyebrow">Thi thử mini HSK ${L} · 10 câu · khoảng 5 phút</p>
    <div class="small ink2">Đề lấy ngẫu nhiên từ vựng và ngữ pháp HSK ${L}. Đề thật HSK ${L} tính trên ${tot} điểm, đạt từ ${pass} điểm (60%).</div>
    ${m.done ? `<div class="row" style="margin-top:12px"><div class="stat-n" style="color:var(--seal-ink)">${pts}<span class="small muted" style="font-family:var(--ui)"> / ${tot} quy đổi</span></div>
      <span data-doc class="pill ${pct >= 60 ? "hsk" : "due"}">${m.score}/${m.qs.length} câu · ${pct >= 60 ? "Đạt" : "Chưa đạt"}</span></div>
      <div class="small ink2" style="margin-top:6px">${pct >= 80 ? "Rất tốt! Bạn có thể chuyển dần sang cấp tiếp theo." : pct >= 60 ? "Đạt rồi. Ôn thêm các từ sai trong sổ lỗi rồi thi lại để chắc hơn." : "Chưa đạt. Ôn lại từ vựng và ngữ pháp của cấp này, từ sai đã được ghi vào sổ lỗi."}</div>` : ""}</div>
  <div class="card" style="margin-top:16px">${body}
    <div class="row" style="margin-top:14px">${m.done ? `<button class="btn seal" id="mkNew">Làm đề khác</button>` : `<button class="btn seal" id="mkSubmit">Nộp bài</button>${cauDaLam() ? `<button class="btn ghost" id="mkBo">Bỏ bài, làm đề khác</button>` : ""}`}</div></div>`;
};
VIEWS.mock_after = v => {
  const m = sub.mk;
  luuDe();
  if (m.moLai) { delete m.moLai; setTimeout(() => v.querySelectorAll(".qbox")[m.cau]?.scrollIntoView({ block: "center" }), 0); } // sau khi openRoute cuộn về đầu
  v.querySelectorAll("[data-mk]").forEach(b => b.onclick = () => { m.cau = +b.dataset.mk; m.ans[m.cau] = b.dataset.v; render(); });
  v.querySelectorAll('[data-ow^="mk-"]').forEach(b => b.onclick = () => { m.cau = +b.dataset.ow.slice(3); }); // ghép mảnh do loi.js xử lý sau đó
  const bo = v.querySelector("#mkBo");
  if (bo) bo.onclick = () => hoi({ ten: "Bỏ bài đang làm?", mo: `Bạn đã làm ${cauDaLam()}/${m.qs.length} câu. Bài này sẽ mất và app ra đề mới.`, ok: "Bỏ bài", huy: "Làm tiếp" },
    () => { delete S.drafts["thi-" + m.L]; Store.save(); sub.mk = null; render(); setTimeout(() => scrollTo({ top: 0 }), 100); }); // chờ history.back() của hộp hỏi: trình duyệt trả lại chỗ cuộn cũ
  const sb = v.querySelector("#mkSubmit");
  const nop = () => {
    m.score = m.qs.filter((q, i) => {
      if (q.k === "order") { // chấm khi nộp; chưa đủ mảnh thì sai, không ghi sổ lỗi
        const st = sub.ow[`mk-${i}`], ok = st.ans.length === q.b.words.length && OW_CHECK[`mk-${i}`](st.ans).ok;
        st.res = ok ? "ok" : "bad"; st.msg = `${ok ? "✓ Đúng" : "✗ Sai. Đáp án"}: ${q.b.dap}。`;
        return ok;
      }
      const ok = m.ans[i] === q.a;
      if (!ok) addMistake(q.k === "py" ? "tone" : "char", q.w.h, `Thi thử HSK ${m.L}: ${q.w.h} ${q.w.p} — ${q.w.n}`);
      return ok;
    }).length;
    m.done = true;
    const pct = Math.round(m.score / m.qs.length * 100);
    S.mock[m.L] = Math.max(S.mock[m.L] || 0, pct); logActivity("min", 0); render(); scrollTo({ top: 0 });
  };
  if (sb) sb.onclick = () => {
    const left = m.qs.filter((q, i) => q.k === "order" ? sub.ow[`mk-${i}`].ans.length < q.b.words.length : m.ans[i] == null).length;
    if (!left) return nop();
    hoi({ ten: "Nộp bài?", mo: `Còn ${left} câu chưa làm, sẽ tính là sai.`, ok: "Nộp bài", huy: "Làm tiếp" }, () => { nop(); setTimeout(() => scrollTo({ top: 0 }), 100); }); // chờ history.back() như nút Bỏ bài
  };
  const nw = v.querySelector("#mkNew");
  if (nw) nw.onclick = () => { sub.mk = null; render(); };
};
/* Cùng âm, khác thanh: đổi thanh ngẫu nhiên từng âm tiết để tạo 3 phương án nhiễu */
function retone(syl, t) {
  for (const k of [1, 2, 3, 4]) { const j = [...syl].findIndex(ch => TONE_MARKS[k].includes(ch));
    if (j >= 0) { const ch = [...syl][j], idx = TONE_MARKS[k].indexOf(ch); return [...syl].map((c, n) => n === j ? TONE_MARKS[t][idx] : c).join(""); } }
  return syl;
}
function toneVariants(p) {
  const out = new Set(), syls = p.split(" ");
  for (let n = 0; n < 40 && out.size < 3; n++) {
    const v = syls.map(s => { const t = toneOf(s); return t && Math.random() < 0.7 ? retone(s, pick([1, 2, 3, 4].filter(x => x !== t))) : s; }).join(" ");
    if (v !== p) out.add(v);
  }
  return [...out];
}

