/* Trang Nói (gõ câu trả lời, có đồng hồ). */

/* ============================================================
   NÓI (gõ câu trả lời, có đồng hồ)
   ============================================================ */
let spTimer = null;
VIEWS.speaking = () => {
  const list = byLv(SPEAKING), i = list.includes(SPEAKING[sub.spi]) ? sub.spi : SPEAKING.indexOf(list[0]), q = SPEAKING[i];
  sub.sp = sub.sp && sub.sp.i === i ? sub.sp : { i, text: S.drafts?.["sp-" + i] || "", start: null, used: null };
  const topics = [...new Set(list.map(s => s.chu))];
  return `
  ${lvBarHTML()}
  <div class="grid" style="grid-template-columns:minmax(0,260px) minmax(0,1fr);align-items:start" id="spGrid">
    <div class="card" style="padding:14px">${topics.map(t => `<p class="eyebrow" style="margin:10px 6px 6px">${t}</p>` +
      SPEAKING.map((s, k) => s.chu !== t || !list.includes(s) ? "" : `<button class="nav-item ${k === i ? "on" : ""}" data-spi="${k}"><span class="ic">${k + 1}</span><span class="zh small" style="line-height:1.4">${esc(s.q.h)}</span></button>`).join("")).join("")}</div>
    <div>
      <div class="card">
        <div class="row"><span class="pill">${q.chu}</span><span class="spacer"></span><span class="timer" id="timer">${fmtTime(q.t)}</span></div>
        <div style="margin-top:12px">${sentenceLine(q.q.h, q.q.p, q.q.n)}</div>
        <div class="info-block small"><span class="muted">Từ gợi ý nên dùng:</span> ${q.tu.map(t => `<span class="pill ok zh" style="font-size:14px">${esc(t)}</span>`).join(" ")}</div>
        <div class="small muted" style="margin:12px 0 8px">Trả lời 3–5 câu như đang nói với giám khảo (chữ Hán hoặc pinyin). Đồng hồ ${q.t} giây chạy khi bạn bắt đầu gõ.</div>
        <textarea id="spIn" rows="5" placeholder="我叫……">${esc(sub.sp.text)}</textarea>
        <div class="row" style="margin-top:10px"><button class="btn seal" id="spGo">Nộp bài, nhờ gia sư nhận xét</button><span class="small muted" id="spCount">${hanCount(sub.sp.text)} chữ</span></div>
        <div id="spOut">${aiCache["sp-" + i] || ""}</div>
      </div>
    </div>
  </div>`;
};
const fmtTime = s => `${s < 0 ? "+" : ""}${Math.floor(Math.abs(s) / 60)}:${String(Math.abs(s) % 60).padStart(2, "0")}`;
VIEWS.speaking_after = v => {
  const q = SPEAKING[sub.sp.i], inp = v.querySelector("#spIn");
  v.querySelectorAll("[data-spi]").forEach(b => b.onclick = () => { sub.spi = +b.dataset.spi; sub.sp = null; render(); });
  clearInterval(spTimer);
  const tick = () => {
    const el = $("#timer"); if (!el || !sub.sp.start) return;
    const left = q.t - Math.floor(((sub.sp.used ?? Date.now()) - sub.sp.start) / 1000);
    el.textContent = fmtTime(left); el.classList.toggle("over", left < 0);
  };
  spTimer = setInterval(tick, 500); tick();
  inp.oninput = () => { if (!sub.sp.start) sub.sp.start = Date.now(); sub.sp.text = inp.value; $("#spCount").textContent = `${hanCount(inp.value)} chữ`;
    // Lưu nháp theo từng câu; ô trống thì xóa khóa
    S.drafts = S.drafts || {};
    if (inp.value.trim()) S.drafts["sp-" + sub.sp.i] = inp.value; else delete S.drafts["sp-" + sub.sp.i];
    Store.save();
  };
  if ("matchMedia" in window && matchMedia("(max-width:900px)").matches) v.querySelector("#spGrid").style.gridTemplateColumns = "minmax(0,1fr)";
  v.querySelector("#spGo").onclick = () => {
    const txt = inp.value.trim(); if (!txt) return toast("Bạn hãy gõ câu trả lời trước nhé.");
    if (sub.sp.start && !sub.sp.used) sub.sp.used = Date.now();
    const secs = sub.sp.start ? Math.round((sub.sp.used - sub.sp.start) / 1000) : null;
    const prompt = gradePrompt(`Phần nói (học viên gõ câu trả lời). Câu hỏi: "${q.q.h}" (${q.q.n}). Từ gợi ý: ${q.tu.join(", ")}. Thời gian cho phép ${q.t} giây${secs != null ? `, học viên dùng ${secs} giây` : ""}. Tiêu chí "Mạch lạc" ở đây hiểu là độ trôi chảy, liên kết ý như khi nói.`, txt) +
      `\nThêm vào JSON trường "mau": {"h": "một câu trả lời mẫu trình độ HSK ${curLv()}, ${curLv() <= 2 ? "2–3 câu ngắn" : "4–6 câu"}, cùng ý chính với học viên nếu có thể", "p": "pinyin của mau.h", "n": "nghĩa tiếng Việt"}.`;
    aiRun(v.querySelector("#spOut"), prompt, r => {
      logActivity("sk_speaking"); skill("speaking", (+r.tong || 0) >= 60); logErrors(r.loi, "bài nói");
      return gradeHTML(r, txt) + (r.mau ? `<div class="ai-box"><p class="eyebrow">Câu trả lời mẫu HSK ${curLv()}</p>${sentenceLine(r.mau.h, r.mau.p, r.mau.n)}
        <button class="btn sm ghost" data-say="${esc(r.mau.h)}" style="margin-top:8px">🔊 Nghe mẫu</button></div>` : "");
    }, "Gia sư đang nghe câu trả lời của bạn…", "sp-" + sub.sp.i);
  };
};

