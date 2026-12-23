/* Trang Viết: sắp xếp từ, viết chữ Hán, viết theo tranh, đoạn văn 5 bước, luyện nét (js/luyen-net.js). */

/* ============================================================
   VIẾT: sắp xếp từ · viết câu theo tranh · đoạn văn từng bước
   ============================================================ */
function hintPrompt(task) {
  return `${TUTOR}
Học viên chuẩn bị viết: ${task}
Hãy đưa GỢI Ý để học viên tự viết. TUYỆT ĐỐI KHÔNG viết câu hoàn chỉnh hay đoạn văn mẫu.
Chỉ trả về JSON:
{"tu": [{"h": "từ", "p": "pinyin", "n": "nghĩa tiếng Việt"}], "cau_truc": [{"mau": "khung cấu trúc, ví dụ S + 正在 + V + O", "giai_thich": "dùng khi nào, bằng tiếng Việt"}], "y": "1 câu gợi ý nội dung bằng tiếng Việt"}
Gợi ý 3–5 từ ${phamVi(curLv())} và 2–3 cấu trúc phù hợp HSK ${curLv()}.`;
}
const hintHTML = r => `<div class="ai-box"><p class="eyebrow">Gợi ý của gia sư</p>
  ${r.y ? `<div class="small ink2" style="margin-bottom:8px">💡 ${esc(r.y)}</div>` : ""}
  <div class="row" style="gap:6px">${(r.tu || []).map(t => `<button class="pill ok zh" data-say="${esc(t.h)}" style="border:0;font-size:14px">${esc(t.h)} <span style="font-family:var(--ui)">${esc(t.p)} · ${esc(t.n)}</span></button>`).join("")}</div>
  ${(r.cau_truc || []).map(c => `<div class="err-item" style="border-color:var(--jade)"><b class="zh">${esc(c.mau)}</b><div class="small ink2">${esc(c.giai_thich)}</div></div>`).join("")}</div>`;

/* Dạng bài viết có ở cấp đang học */
const WTABS = [["sapxep", "Sắp xếp từ thành câu"], ["chuhan", "Viết chữ Hán theo pinyin"], ["tranh", "Viết câu theo tranh"], ["doan", "Đoạn văn 80–100 chữ"], ["net", "Luyện nét"]];
function writingCtx() {
  const tabs = WTABS.filter(([k]) => k === "net" || WRITING[k].some(d => d.lv === curLv())); // luyện nét có ở mọi cấp, không có đề trong WRITING
  const tab = tabs.some(([k]) => k === sub.wtab) ? sub.wtab : tabs[0][0];
  if (tab === "net") return { tabs, tab, set: [] };
  const set = WRITING[tab].filter(d => d.lv === curLv()), di = Math.min(sub.wde ?? 0, set.length - 1);
  return { tabs, tab, set, di, de: set[di] };
}
VIEWS.writing = () => {
  const { tabs, tab, set, di, de } = writingCtx();
  let body = "";
  if (tab === "sapxep") {
    de.items.forEach((it, i) => orderCheck(`w-${de.id}-${i}`, it.words, it.dap, { alt: it.alt, area: "writing", onOK: () => logActivity("sk_writing") }));
    body = `<div class="small muted" style="margin-bottom:10px">${curLv() >= 3 ? `Giống HSK ${curLv()} phần Viết 1: ghép` : "Ghép"} các mảnh thành một câu hoàn chỉnh.</div>
      <div class="grid g2">${de.items.map((it, i) => `<div class="card"><div class="small muted">Câu ${i + 1}</div>${owHTML(`w-${de.id}-${i}`, it.words)}</div>`).join("")}</div>`;
  }
  if (tab === "tranh") {
    sub.wt = sub.wt || {};
    body = `<div class="small muted" style="margin-bottom:10px">Giống HSK 4 phần Viết 2: nhìn tranh, dùng từ cho sẵn viết MỘT câu.</div>
      <div class="grid g3">${de.items.map((it, i) => { const k = `${de.id}-${i}`; return `<div class="card">
        <div class="scene">${it.tranh}</div><div class="small ink2" style="text-align:center;margin:6px 0 10px">${esc(it.mo)}</div>
        <div class="row" style="justify-content:center"><span class="sent" style="font-size:28px">${rubyHTML(it.tu, it.p)}</span>${speakBtn(it.tu)}</div>
        <textarea rows="2" data-wt="${k}" aria-label="Câu ${i + 1}: viết câu có ${it.tu}" placeholder="Viết một câu có「${it.tu}」">${esc(sub.wt[k] ?? nhap("tranh-" + k))}</textarea>
        <div class="row" style="margin-top:8px"><button class="btn sm ghost" data-whint="${k}">💡 Gợi ý</button><button class="btn sm seal" data-wgrade="${k}">Chấm câu</button></div>
        <div id="wo-${k}">${aiCache["wh-" + k] || ""}${aiCache["wg-" + k] || ""}</div></div>`; }).join("")}</div>`;
  }
  if (tab === "chuhan") {
    sub.wc = sub.wc || {};
    body = `<div class="small muted" style="margin-bottom:10px">Giống HSK 3 phần Viết 2: nhìn pinyin, viết chữ Hán vào chỗ trống. Gõ bằng bộ gõ tiếng Trung (pinyin) trên máy rồi chọn đúng chữ.</div>
      <div class="grid g2">${de.items.map((it, i) => { const k = `${de.id}-${i}`, ok = sub.wc[k + "_ok"]; return `<div class="card">
        <div class="small muted">Câu ${i + 1}</div>
        <div class="zh" style="font-size:22px;margin:6px 0">${esc(it.s).replace("___", `<span class="blank"><b class="tc${toneOf(it.p)}">${esc(it.p)}</b></span>`)}</div>
        <div class="small ink2">${esc(it.n)}</div>
        <div class="row" style="margin-top:8px"><input type="text" data-wc="${k}" aria-label="Câu ${i + 1}: chữ Hán của ${esc(it.p)}" value="${esc(sub.wc[k] || "")}" placeholder="Chữ Hán" style="max-width:130px" class="${ok == null ? "" : ok ? "in-ok" : "in-bad"}">
          <button class="btn sm seal" data-wccheck="${k}">Kiểm tra</button></div>
        ${ok != null ? `<div data-doc class="small ${ok ? "ok-t" : "bad-t"}" style="margin-top:6px">${ok ? "✓ Đúng" : `✗ Đáp án: ${esc(it.a)}`}${(it.hv || WORD[it.a]?.hv) ? ` · Hán Việt: ${esc(it.hv || WORD[it.a].hv)}` : ""} ${speakBtn(it.s.replace("___", it.a))}</div>` : ""}</div>`; }).join("")}</div>`;
  }
  if (tab === "doan") body = doanHTML(de);
  if (tab === "net") body = netHTML();
  return lvBarHTML() + `<div class="tabs">${tabs.map(([k, t]) => `<button class="${tab === k ? "on" : ""}" data-wtab="${k}">${t}</button>`).join("")}</div>
    ${set.length ? `<div class="seg" style="margin-bottom:14px">${set.map((d, i) => `<button data-wde="${i}" class="${i === di ? "on" : ""}">${d.ten}</button>`).join("")}</div>` : ""}${body}`;
};

/* ---------- Đoạn văn: 5 bước ---------- */
const STEPS = ["Ý tưởng", "Gợi ý", "Viết từng câu", "Ghép đoạn", "Chấm bài"];
function draft(id) { S.drafts = S.drafts || {}; return S.drafts[id] = S.drafts[id] || { step: 0, ideas: [], sents: [], para: "" }; }
const ghepCau = d => d.sents.filter(Boolean).join("");
function doanHTML(de) {
  const d = draft(de.id), st = d.step;
  const head = `<div class="card"><div class="row"><div><p class="eyebrow">Đề bài</p><h3 style="font-family:var(--display);font-size:22px">${de.ten}</h3>
      <div class="zh ink2">${esc(de.de)}</div><div class="small muted" style="margin-top:4px">Nên dùng: ${de.tu.map(t => `<span class="pill ok zh">${t}</span>`).join(" ")}</div></div></div>
    <div class="stepper">${STEPS.map((s, i) => `<button class="${i === st ? "on" : ""} ${i < st ? "done" : ""}" data-step="${i}"><b>${i < st ? "✓" : i + 1}</b>${s}</button>`).join("")}</div></div>`;
  const ideas = de.y.map((q, k) => ({ q, v: d.ideas[k] || "" }));
  let body = "";
  if (st === 0) body = `<p class="ink2 small">Viết ý bằng <b>tiếng Việt</b>, ngắn thôi. Gia sư sẽ không viết hộ, chỉ giúp bạn tìm từ và cấu trúc.</p>
    ${ideas.map((x, k) => `<div style="margin-bottom:10px"><div class="small muted">Ý ${k + 1}: ${x.q}</div><input type="text" data-idea="${k}" aria-label="Ý ${k + 1}: ${esc(x.q)}" value="${esc(x.v)}" placeholder="Ví dụ: ..."></div>`).join("")}
    <button class="btn seal" data-step="1">Tiếp: xin gợi ý →</button>`;
  if (st === 1) body = `<p class="ink2 small">Gia sư gợi ý từ vựng và cấu trúc cho từng ý của bạn.</p>
    <div class="row"><button class="btn jade" id="dvHint">💡 Xin gợi ý cho các ý</button><button class="btn ghost" data-step="2">Bỏ qua, tự viết →</button></div>
    <div id="dvHintOut">${aiCache["dvh-" + de.id] || ""}</div>
    ${aiCache["dvh-" + de.id] ? `<button class="btn seal" data-step="2" style="margin-top:12px">Tiếp: viết từng câu →</button>` : ""}`;
  if (st === 2) body = `<p class="ink2 small">Mỗi ý viết 1–2 câu tiếng Trung, bấm "Sửa" để gia sư kiểm tra. Có thể giữ câu của mình hoặc dùng bản đã sửa.</p>
    ${ideas.map((x, k) => `<div class="info-block"><div class="small muted">Ý ${k + 1}: ${esc(x.v || x.q)}</div>
      <textarea rows="2" data-sent="${k}" aria-label="Câu tiếng Trung cho ý ${k + 1}">${esc(d.sents[k] || "")}</textarea>
      <div class="row" style="margin-top:6px"><button class="btn sm seal" data-fix="${k}">Sửa câu này</button>${d.fixed?.[k] ? `<button class="btn sm jade" data-use="${k}">Dùng bản sửa</button>` : ""}</div>
      <div id="dvs-${k}">${aiCache[`dvs-${de.id}-${k}`] || ""}</div></div>`).join("")}
    <button class="btn seal" data-step="3" style="margin-top:12px">Tiếp: ghép đoạn →</button>`;
  if (st === 3) {
    if (!d.para) d.para = ghepCau(d);
    const n = hanCount(d.para);
    body = `<p class="ink2 small">Đọc lại cả đoạn, thêm từ nối (首先, 然后, 而且, 所以, 最后…) cho mạch lạc.</p>
      <textarea rows="6" id="dvPara" aria-label="Đoạn văn" class="zh">${esc(d.para)}</textarea>
      <div class="row" style="margin-top:8px"><span class="pill ${n >= 80 && n <= 100 ? "hsk" : "due"}" id="dvCount">${n} chữ · cần 80–100</span>
        <button class="btn sm ghost" id="dvSay" data-say="${esc(d.para)}">🔊 Nghe đoạn văn</button><span class="spacer"></span><button class="btn seal" data-step="4">Tiếp: nộp chấm →</button></div>`;
  }
  if (st === 4) body = `<div class="zh mine">${esc(d.para) || '<span class="muted">Chưa có đoạn văn.</span>'}</div>
    <div class="row" style="margin-top:10px"><button class="btn seal" id="dvGrade" ${d.para ? "" : "disabled"}>Chấm theo 4 tiêu chí HSK</button><button class="btn ghost" data-step="3">← Sửa đoạn</button><button class="btn ghost" id="dvNew">Viết lại từ đầu</button></div>
    <div id="dvGradeOut">${aiCache["dvg-" + de.id] || ""}</div>`;
  return head + `<div class="card" style="margin-top:16px">${body}</div>`;
}

VIEWS.writing_after = v => {
  const { tab, de } = writingCtx();
  v.querySelectorAll("[data-wtab]").forEach(b => b.onclick = () => { sub.wtab = b.dataset.wtab; sub.wde = 0; render(); });
  v.querySelectorAll("[data-wde]").forEach(b => b.onclick = () => { sub.wde = +b.dataset.wde; render(); });
  if (tab === "net") return netAfter(v);
  if (tab === "chuhan") {
    v.querySelectorAll("[data-wc]").forEach(i => i.oninput = () => sub.wc[i.dataset.wc] = i.value);
    v.querySelectorAll("[data-wccheck]").forEach(b => b.onclick = () => {
      const k = b.dataset.wccheck, it = de.items[+k.split("-").pop()], val = (sub.wc[k] || "").trim();
      if (!val) return toast("Bạn hãy gõ chữ Hán trước nhé.");
      const ok = norm(val) === norm(it.a);
      if (sub.wc[k + "_ok"] == null) skill("writing", ok);
      sub.wc[k + "_ok"] = ok;
      if (ok) logActivity("sk_writing"); else addMistake("char", it.a, `Viết chữ theo pinyin ${it.p}: ${it.s.replace("___", it.a)} (bạn viết ${val})`);
      render();
    });
    return;
  }
  if (tab === "tranh") {
    v.querySelectorAll("[data-wt]").forEach(t => t.oninput = () => { sub.wt[t.dataset.wt] = t.value; luuNhap("tranh-" + t.dataset.wt, t.value); });
    const item = k => de.items[+k.split("-").pop()];
    v.querySelectorAll("[data-whint]").forEach(b => b.onclick = () => { const k = b.dataset.whint, it = item(k);
      aiRun($(`#wo-${k}`), hintPrompt(`một câu miêu tả tranh "${it.mo}" và bắt buộc dùng từ 「${it.tu}」 (${it.p})`), r => hintHTML(r), "Đang tìm từ gợi ý…", "wh-" + k); });
    v.querySelectorAll("[data-wgrade]").forEach(b => b.onclick = () => { const k = b.dataset.wgrade, it = item(k), txt = (sub.wt[k] ?? nhap("tranh-" + k)).trim();
      if (!txt) return toast("Bạn hãy viết câu trước nhé.");
      aiRun($(`#wo-${k}`), gradePrompt(`HSK 4 phần Viết 2: nhìn tranh (${it.mo}) và dùng từ 「${it.tu}」 viết MỘT câu. Không dùng từ này thì "Hoàn thành yêu cầu" tối đa 5 điểm.`, txt), r => {
        logActivity("sk_writing"); skill("writing", (+r.tong || 0) >= 60); logErrors(r.loi, `viết câu với ${it.tu}`);
        delete aiCache["wh-" + k]; sub.wt[k] ??= txt; xoaNhap("tranh-" + k, txt); return gradeHTML(r, txt);
      }, "Gia sư đang chấm câu…", "wg-" + k); });
  }
  if (tab !== "doan") return;
  const d = draft(de.id);
  // Xét một lần lúc vẽ, không xét mỗi lần gõ: đang gõ, câu ghép có thể tình cờ trùng đoạn đã sửa tay
  const suaTay = d.para !== ghepCau(d);
  v.querySelectorAll("[data-step]").forEach(b => b.onclick = () => {
    const to = +b.dataset.step;
    if (to >= 1 && d.ideas.filter(x => x && x.trim()).length < 2) return toast("Hãy viết ít nhất 2 ý bằng tiếng Việt trước nhé.");
    d.step = to; Store.save(); render();
  });
  v.querySelectorAll("[data-idea]").forEach(i => i.oninput = () => { d.ideas[+i.dataset.idea] = i.value; Store.save(); });
  v.querySelectorAll("[data-sent]").forEach(t => t.oninput = () => { d.sents[+t.dataset.sent] = t.value; if (!suaTay) d.para = ""; Store.save(); });
  const hb = v.querySelector("#dvHint");
  if (hb) hb.onclick = () => aiRun($("#dvHintOut"), hintPrompt(`đoạn văn 80–100 chữ, đề: ${de.de} (${de.ten}). Các ý bằng tiếng Việt của học viên: ${d.ideas.filter(Boolean).map((x, k) => `(${k + 1}) ${x}`).join("; ")}. Nên dùng các từ: ${de.tu.join(", ")}.`),
    r => { setTimeout(render, 0); return hintHTML(r); }, "Đang chuẩn bị gợi ý…", "dvh-" + de.id);
  v.querySelectorAll("[data-fix]").forEach(b => b.onclick = () => { const k = +b.dataset.fix, txt = (d.sents[k] || "").trim();
    if (!txt) return toast("Bạn hãy viết câu cho ý này trước nhé.");
    aiRun($(`#dvs-${k}`), correctPrompt(`Học viên đang viết đoạn văn "${de.ten}". Đây là câu cho ý: "${d.ideas[k] || de.y[k]}".`, txt), r => {
      d.fixed = d.fixed || {}; d.fixed[k] = r.cau_sua; Store.save();
      logActivity("sentence"); skill("writing", !!r.dung); logErrors(r.loi, `đoạn văn ${de.ten}`);
      setTimeout(render, 0); return correctionHTML(r);
    }, null, `dvs-${de.id}-${k}`); });
  v.querySelectorAll("[data-use]").forEach(b => b.onclick = () => { const k = +b.dataset.use; d.sents[k] = d.fixed[k]; if (!suaTay) d.para = ""; Store.save(); render(); });
  const para = v.querySelector("#dvPara");
  if (para) para.oninput = () => { d.para = para.value; Store.save(); v.querySelector("#dvSay").dataset.say = para.value; const n = hanCount(para.value), c = $("#dvCount");
    c.textContent = `${n} chữ · cần 80–100`; c.className = `pill ${n >= 80 && n <= 100 ? "hsk" : "due"}`; };
  const gb = v.querySelector("#dvGrade");
  if (gb) gb.onclick = () => aiRun($("#dvGradeOut"), gradePrompt(`Viết đoạn văn 80–100 chữ. Đề: ${de.de} (${de.ten}). Bài có ${hanCount(d.para)} chữ Hán; ngoài khoảng 80–100 thì trừ điểm "Hoàn thành yêu cầu".`, d.para), r => {
    logActivity("sk_writing"); skill("writing", (+r.tong || 0) >= 60); logErrors(r.loi, `đoạn văn ${de.ten}`);
    return gradeHTML(r, d.para);
  }, "Gia sư đang chấm đoạn văn…", "dvg-" + de.id);
  const nw = v.querySelector("#dvNew");
  if (nw) nw.onclick = () => hoi({ ten: "Viết lại từ đầu?", mo: "Các ý, câu và đoạn văn bạn đã viết cho đề này sẽ mất.", ok: "Xóa nháp, viết lại", huy: "Giữ lại" }, () => { delete S.drafts[de.id];
    Object.keys(aiCache).filter(k => k.includes(de.id)).forEach(k => delete aiCache[k]); Store.save(); render(); });
};

