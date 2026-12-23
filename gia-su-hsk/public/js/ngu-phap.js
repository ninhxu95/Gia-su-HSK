/* Trang Ngữ pháp. */

/* ============================================================
   NGỮ PHÁP
   ============================================================ */
VIEWS.grammar = () => {
  const list = byLv(GRAMMAR), g = list.find(x => x.id === sub.gid) || list[0];
  g.bt.forEach((b, i) => orderCheck(`g-${g.id}-${i}`, b.words, b.dap, { alt: b.alt, onOK: () => { logActivity("sk_grammar");
    if (g.bt.every((_, k) => k === i || sub.ow?.[`g-${g.id}-${k}`]?.res === "ok")) { S.done["g-" + g.id] = 1; Store.save(); } } }));
  const done = g.bt.filter((_, i) => sub.ow?.[`g-${g.id}-${i}`]?.res === "ok").length;
  return `
  ${lvBarHTML(`${list.filter(x => S.done["g-" + x.id]).length}/${list.length} bài đã xong`)}
  <div class="topic-chips">${list.map(x => `<button class="tchip ${x.id === g.id ? "on" : ""}" data-gid="${x.id}"><i>${S.done["g-" + x.id] ? "✓" : x.tag}</i>${x.ten}</button>`).join("")}</div>
  <div class="grid g2" style="margin-top:16px;align-items:start">
    <div class="card">
      <p class="eyebrow">Cấu trúc</p>
      <h2 style="font-family:var(--display);margin:0 0 10px;font-size:26px">${g.ten}</h2>
      <div class="formula zh">${esc(g.ct)}</div>
      <div class="ink2" style="margin-top:12px;line-height:1.55">${g.gt}</div>
      <div class="info-block"><p class="eyebrow">Lưu ý hay sai</p><ul class="small ink2" style="margin:0;padding-left:18px;line-height:1.6">${g.luu.map(l => `<li>${esc(l)}</li>`).join("")}</ul></div>
      <div class="info-block"><p class="eyebrow">Ví dụ</p>${g.vd.map(v => `<div style="margin-bottom:10px">${sentenceLine(v.h, v.p, v.n)}</div>`).join("")}</div>
    </div>
    <div>
      <div class="card"><div class="row"><h3>Sắp xếp từ thành câu</h3><span class="spacer"></span><span class="pill hsk">${done}/${g.bt.length}</span></div>
        ${g.bt.map((b, i) => `<div class="info-block"><div class="small muted">Câu ${i + 1}</div>${owHTML(`g-${g.id}-${i}`, b.words)}</div>`).join("")}
      </div>
      <div class="card" style="margin-top:18px"><h3>Tự đặt câu với ${esc(g.tag === "补" ? "bổ ngữ" : g.tag)}</h3>
        <div class="small muted" style="margin-bottom:8px">Gõ chữ Hán hoặc pinyin. Gia sư sửa và giải thích, không viết hộ.</div>
        <textarea id="gIn" aria-label="Câu của bạn" rows="2" placeholder="Ví dụ dùng cấu trúc: ${esc(g.ct)}">${esc(sub.gtext?.[g.id] || "")}</textarea>
        <div class="row" style="margin-top:10px"><button class="btn seal" id="gGo">Nhờ gia sư sửa</button></div>
        <div id="gOut">${aiCache["g-" + g.id] || ""}</div></div>
    </div>
  </div>`;
};
VIEWS.grammar_after = v => {
  const list = byLv(GRAMMAR), g = list.find(x => x.id === sub.gid) || list[0];
  v.querySelectorAll("[data-gid]").forEach(b => b.onclick = () => { sub.gid = b.dataset.gid; render(); });
  const inp = v.querySelector("#gIn");
  inp.oninput = () => { sub.gtext = sub.gtext || {}; sub.gtext[g.id] = inp.value; };
  v.querySelector("#gGo").onclick = () => {
    const txt = inp.value.trim(); if (!txt) return toast("Bạn hãy viết một câu trước nhé.");
    aiRun(v.querySelector("#gOut"), correctPrompt(`Học viên luyện cấu trúc ngữ pháp "${g.ten}" (${g.ct}). Kiểm tra xem câu có dùng đúng cấu trúc này không.`, txt), r => {
      logActivity("sentence"); skill("grammar", !!r.dung); logErrors(r.loi, `cấu trúc ${g.tag}`);
      return correctionHTML(r);
    }, null, "g-" + g.id);
  };
};

