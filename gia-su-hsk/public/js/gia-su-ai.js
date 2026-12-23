/* Gia sư AI: kết nối (khóa dán trên máy hoặc Worker gia-su-ai), gọi, chờ, báo lỗi, prompt sửa câu và chấm bài. */

/* ---------- Gia sư AI ----------
   Cách 1 — gọi thẳng: dán khóa vào app (lưu trên máy này). App tự nhận loại khóa:
     gsk_…        → Groq (nhanh, ~30 lượt/phút miễn phí)
     AQ.… / AIza… → Gemini
   Cách 2 — qua Cloudflare Worker (khóa giữ trên server). */
const DEFAULT_AI_URL = "https://gia-su-ai.ninhdang-radiology.workers.dev";
const PROVIDERS = {
  groq: { ten: "Groq", models: ["openai/gpt-oss-120b", "openai/gpt-oss-20b"],
    req: (m, prompt, key) => ["https://api.groq.com/openai/v1/chat/completions", {
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
      body: { model: m, messages: [{ role: "system", content: "Luôn trả lời bằng đúng một đối tượng JSON hợp lệ." }, { role: "user", content: prompt }],
        response_format: { type: "json_object" }, temperature: 0.6 } }],
    text: d => d.choices?.[0]?.message?.content || "",
    why: d => d.error?.message || d.choices?.[0]?.finish_reason },
  gemini: { ten: "Gemini", models: ["gemini-3.8-flash", "gemini-4-hydrogen"],
    req: (m, prompt, key) => [`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`, {
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: { contents: [{ role: "user", parts: [{ text: prompt }] }], generationConfig: { responseMimeType: "application/json" } } }],
    text: d => (d.candidates?.[0]?.content?.parts || []).filter(p => !p.thought && p.text).map(p => p.text).join(""),
    why: d => d.error?.message || d.candidates?.[0]?.finishReason }
};
const aiUrl = () => (S.settings.aiUrl || DEFAULT_AI_URL).trim();
const aiKey = () => (S.settings.aiKey || "").trim();
const aiProvider = () => PROVIDERS[/^gsk_/.test(aiKey()) ? "groq" : "gemini"];
let aiStatus = { state: "checking" }; // checking | nourl | ready | nokey | offline
async function checkAI() {
  if (aiKey()) { const p = aiProvider(); aiStatus = { state: "ready", chuaThu: true, model: `${p.ten} · ${p.models[0]} · gọi thẳng` }; } // chưa gọi thử: khóa chỉ lưu trên máy, chưa biết còn dùng được
  else if (!aiUrl()) aiStatus = { state: "nourl" };
  else {
    aiStatus = { state: "checking" };
    try {
      const d = await (await fetch(aiUrl(), { method: "GET" })).json();
      aiStatus = d.ready ? { state: "ready", model: d.model } : { state: "nokey" };
    } catch (e) { aiStatus = { state: "offline" }; }
  }
  render();
}
function aiStatusHTML() {
  const m = { checking: ["…", "Đang kiểm tra gia sư AI"],
    ready: aiStatus.chuaThu ? ["•", `Đã lưu khóa, chưa kiểm tra · ${esc(aiStatus.model)}`] : ["✓", `Gia sư AI đã kết nối · ${esc(aiStatus.model)}`],
    nourl: ["!", "Chưa kết nối gia sư AI (trang Tài liệu)"], nokey: ["!", "Worker chưa có khóa AI (GROQ_API_KEY)"],
    offline: ["✗", "Không kết nối được Worker (sai địa chỉ hoặc mất mạng)"] }[aiStatus.state];
  const cls = aiStatus.chuaThu ? "" : ` ai-${aiStatus.state}`; // chưa thử: không tô xanh như đã kết nối
  return `<span class="ai-pill${cls}"><b>${m[0]}</b> ${m[1]}</span>`;
}
/* Model này hết lượt (429), đang quá tải (5xx) hoặc đã ngừng thì chuyển sang model kế; hết danh sách thì chờ 2 giây thử lại một vòng
   (mọi model đều đã ngừng thì báo ngay). busyErr: lỗi 429/5xx gần nhất trong vòng, được ưu tiên báo hơn lỗi "model đã ngừng" */
async function callDirect(prompt, huy, i = 0, round = 0, busyErr = null) {
  const p = aiProvider(), [url, o] = p.req(p.models[i], prompt, aiKey());
  let res;
  try { res = await fetch(url, { method: "POST", headers: o.headers, body: JSON.stringify(o.body), signal: huy }); }
  catch (e) { throw Object.assign(new Error("network"), { ten: p.ten }); }
  const d = await res.json().catch(() => ({}));
  const text = p.text(d);
  if (res.ok && text) return text;
  const busy = res.status === 429 || res.status >= 500;
  const gone = res.status === 404 || (res.status === 400 && /^model_(decommissioned|not_found)$/.test(d.error?.code));
  const e = new Error(res.status === 429 ? "rate" : busy ? "busy" : "upstream");
  e.ten = p.ten; e.detail = `${p.ten} ${p.models[i]} ${res.status}: ${p.why(d) || "không có nội dung"}`;
  if (!busy && !gone) throw e;
  if (busy) busyErr = e;
  if (i + 1 < p.models.length) return callDirect(prompt, huy, i + 1, round, busyErr);
  if (busyErr && round === 0) { await new Promise(r => setTimeout(r, 2000)); return callDirect(prompt, huy, 0, 1); }
  throw busyErr || e;
}
/* Quá 30 giây (tính cả lúc chuyển model và thử lại) thì hủy, để nút không bị khóa mãi */
async function callAI(prompt) {
  const huy = AbortSignal.timeout(30000);
  try { return await goiAI(prompt, huy); }
  catch (e) { throw huy.aborted ? Object.assign(new Error("timeout"), { ten: e.ten }) : e; }
}
async function goiAI(prompt, huy) {
  if (aiKey()) return callDirect(prompt, huy);
  if (!aiUrl()) throw new Error("no-url");
  let res;
  try {
    res = await fetch(aiUrl(), { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prompt }), signal: huy });
  } catch (e) { throw new Error("network"); }
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.text) { const e = new Error(/location/i.test(data.detail || "") ? "location" : data.error || "server"); e.detail = data.detail || `HTTP ${res.status}`; throw e; }
  return data.text;
}
function parseJSON(txt) {
  const m = String(txt).match(/\{[\s\S]*\}/);
  if (!m) throw new Error("bad-json");
  return JSON.parse(m[0]);
}
const loaderHTML = msg => `<div class="ai-box"><span class="loader"><i></i><i></i><i></i></span> <span class="muted small">${msg || "Gia sư đang đọc câu của bạn…"}</span></div>`;
function aiErrorHTML(err) {
  const ten = err && err.ten && esc(err.ten); // chỉ có khi gọi thẳng bằng khóa; qua Worker thì không biết chắc nhà cung cấp
  const msg = {
    "no-url": "Chưa nhập địa chỉ Worker. Vào trang Tài liệu → Kết nối gia sư AI để dán địa chỉ.",
    network: ten ? `Không kết nối được ${ten}. Kiểm tra mạng rồi thử lại nhé.` : "Không kết nối được Worker. Kiểm tra mạng hoặc địa chỉ Worker rồi thử lại nhé.",
    timeout: `${ten || "Gia sư"} chưa trả lời sau 30 giây nên app đã dừng chờ. Bài của bạn vẫn còn, bấm Thử lại nhé.`,
    "no-key": "Worker chưa có khóa AI. Thêm GROQ_API_KEY trong cài đặt của Worker.",
    "forbidden-origin": "Worker đang chặn trang này. Kiểm tra biến ALLOWED_ORIGIN của Worker.",
    "bad-json": "Gia sư trả lời chưa đúng định dạng. Bấm thử lại là được.",
    upstream: `${ten || "Máy chủ AI"} từ chối yêu cầu. Mở “Chi tiết lỗi” bên dưới để xem lý do.`,
    busy: "Máy chủ AI đang quá tải (thường chỉ vài phút). Chờ một lát rồi bấm Thử lại nhé.",
    rate: "Đã hết lượt hỏi miễn phí trong phút này. Chờ 1 phút rồi bấm Thử lại nhé.",
    location: "Gemini chặn vùng máy chủ của Worker. Vào trang Tài liệu → Kết nối gia sư AI, dán khóa Gemini để gọi thẳng từ máy này."
  }[err && err.message] || "Gia sư đang bận một chút. Đừng lo, câu của bạn vẫn còn đó.";
  return `<div class="ai-box err" data-doc><b>Gia sư AI chưa phản hồi được.</b>
    <div class="small ink2" style="margin-top:4px">${msg}</div>
    ${err && err.detail ? `<details class="small muted" style="margin-top:6px"><summary>Chi tiết lỗi (gửi cho người hỗ trợ)</summary><code style="white-space:pre-wrap;word-break:break-word">${esc(err.detail)}</code></details>` : ""}
    <button class="btn sm seal" data-retry style="margin-top:10px">Thử lại</button></div>`;
}

/* ---------- Gia sư AI: gọi, chờ, báo lỗi, thử lại. Kết quả giữ trong aiCache để không mất khi vẽ lại trang ---------- */
const aiCache = {};
const aiBusy = new Set(); // lượt đang chờ: cacheKey, không có thì chính phần tử out (chặn bấm đúp)
async function aiRun(out, prompt, onResult, loadingMsg, cacheKey) {
  const lock = cacheKey || out;
  if (aiBusy.has(lock)) return toast("Gia sư đang trả lời, bạn chờ một chút nhé.");
  aiBusy.add(lock);
  // Ô chờ mang cacheKey và nằm cả trong aiCache: trang vẽ lại thì vẫn tìm được đúng chỗ để hiện kết quả
  const wait = cacheKey ? `<div data-ai="${cacheKey}">${loaderHTML(loadingMsg)}</div>` : loaderHTML(loadingMsg);
  const old = aiCache[cacheKey];
  if (cacheKey) aiCache[cacheKey] = wait;
  out.innerHTML = wait;
  const target = () => (cacheKey && document.querySelector(`[data-ai="${cacheKey}"]`)?.parentNode) || out;
  try { const html = onResult(parseJSON(await callAI(prompt))), el = target(); if (cacheKey) aiCache[cacheKey] = html; el.innerHTML = html; docMoi(); }
  catch (err) {
    console.error(err);
    const el = target();
    if (cacheKey) { if (old === undefined) delete aiCache[cacheKey]; else aiCache[cacheKey] = old; }
    el.innerHTML = aiErrorHTML(err); docMoi();
    el.querySelector("[data-retry]").onclick = () => aiRun(el, prompt, onResult, loadingMsg, cacheKey);
  }
  finally { aiBusy.delete(lock); }
}
const typeOf = loai => /thanh/i.test(loai) ? "tone" : /chữ/i.test(loai) ? "char" : "gram";
function logErrors(loi, where) { (loi || []).forEach(e => addMistake(typeOf(e.loai), `${e.sai} → ${e.sua}`, `${e.loai}: ${e.giai_thich} (${where})`)); }
const errListHTML = loi => (loi || []).map(e => `<div class="err-item"><span class="pill">${esc(e.loai)}</span> <s class="zh">${esc(e.sai)}</s> → <b class="zh">${esc(e.sua)}</b><div class="small ink2" style="margin-top:4px">${esc(e.giai_thich)}</div></div>`).join("");
/* Đánh dấu phần viết sai ngay trong bài của học viên */
function markErrors(text, loi) {
  // Dò trên bài gốc rồi mới chèn thẻ. Hai lỗi chồng chữ: tô cụm bắt đầu trước, cùng chỗ bắt đầu thì tô cụm dài hơn
  const t = String(text ?? ""), ds = (loi || []).filter(e => e?.sai).map(e => [String(e.sai), e.sua]).sort((a, b) => b[0].length - a[0].length);
  let h = "";
  for (let i = 0; i < t.length;) {
    const [s, sua] = ds.find(([s]) => s && t.startsWith(s, i)) || [];
    h += s ? `<mark title="${esc(sua)}">${esc(s)}</mark>` : esc(t[i]);
    i += s ? s.length : 1;
  }
  return h;
}
const sentenceLine = (h, p, n) => `<div class="row" style="align-items:flex-start">${speakBtn(h)}<div style="flex:1;min-width:0"><div class="sent">${rubyHTML(h || "", p || "")}</div>${n ? `<div class="small ink2">${esc(n)}</div>` : ""}</div></div>`;

// updateTutor() đặt lúc khởi động và khi đổi cấp
let TUTOR = "";
const LOI_SCHEMA = `"loi": [{"loai": "ngữ pháp | từ vựng | chữ Hán | thanh điệu | trật tự từ", "sai": "phần sai, trích đúng nguyên văn từ bài học viên", "sua": "phần sửa", "giai_thich": "giải thích ngắn bằng tiếng Việt"}]`;

/* Sửa một câu (dùng cho Từ vựng, Ngữ pháp, Viết từng câu) */
function correctPrompt(ctx, txt) {
  return `${TUTOR}
Bối cảnh: ${ctx}
Câu của học viên: "${txt}"
Nhiệm vụ: sửa câu với ít thay đổi nhất, giữ đúng ý học viên. KHÔNG viết câu mới khác ý, KHÔNG viết hộ. Nếu câu đúng, khen ngắn và gợi ý một cách nâng cấp nhỏ (từ hoặc cấu trúc HSK ${lvXem()}).
Chỉ trả về JSON:
{"dung": true hoặc false, "cau_sua": "câu đúng bằng chữ Hán giản thể", "pinyin": "pinyin của cau_sua", "dich": "nghĩa tiếng Việt", ${LOI_SCHEMA}, "nhan_xet": "1–2 câu khích lệ", "diem": số nguyên 0-10}`;
}
function correctionHTML(r) {
  return `<div class="ai-box">
    <div class="row"><b data-doc class="${r.dung ? "ok-t" : "bad-t"}">${r.dung ? "✓ Câu đúng rồi!" : "Câu cần sửa một chút"}</b><span class="spacer"></span>${r.diem != null ? `<span class="pill ok">${esc(r.diem)}/10</span>` : ""}</div>
    <div style="margin-top:8px">${sentenceLine(r.cau_sua, r.pinyin, r.dich)}</div>
    ${errListHTML(r.loi)}
    <div class="small" style="margin-top:8px">💬 ${esc(r.nhan_xet)}</div>
    ${(r.loi || []).length ? `<div class="small muted" style="margin-top:6px">Lỗi đã được ghi vào sổ lỗi ở trang Tiến độ.</div>` : ""}</div>`;
}

/* Chấm bài viết theo 4 tiêu chí HSK */
function gradePrompt(task, txt) {
  return `${TUTOR}
Đề bài: ${task}
Bài làm của học viên: "${txt}"
Hãy chấm như giám khảo HSK ${lvXem()} (khắt khe vừa phải với trình độ này) theo 4 tiêu chí, mỗi tiêu chí 0–25 điểm: Hoàn thành yêu cầu, Ngữ pháp, Từ vựng, Mạch lạc. Chỉ rõ chữ viết sai và từ dùng sai. Bản sửa phải giữ nguyên ý và cách diễn đạt của học viên, chỉ sửa lỗi.
Chỉ trả về JSON:
{"tieu_chi": [{"ten": "Hoàn thành yêu cầu", "diem": 0, "nhan_xet": ""}, {"ten": "Ngữ pháp", "diem": 0, "nhan_xet": ""}, {"ten": "Từ vựng", "diem": 0, "nhan_xet": ""}, {"ten": "Mạch lạc", "diem": 0, "nhan_xet": ""}],
 "tong": tổng điểm 0-100, ${LOI_SCHEMA},
 "ban_sua": "bài đã sửa lỗi bằng chữ Hán", "ban_sua_pinyin": "pinyin của ban_sua", "dich": "nghĩa tiếng Việt của ban_sua",
 "nhan_xet": "nhận xét chung 2–3 câu", "nang_cap": ["1–3 gợi ý nâng cấp ngắn, chỉ nêu từ hoặc cấu trúc, không viết câu hoàn chỉnh"]}`;
}
function gradeHTML(r, txt) {
  const tc = r.tieu_chi || [];
  return `<div class="ai-box">
    <div class="row"><div data-doc class="stat-n" style="color:var(--seal-ink)">${esc(r.tong)}<span class="small muted" style="font-family:var(--ui)"> /100</span></div><span class="small ink2">điểm ước lượng</span></div>
    <div class="viz" style="margin:10px 0">${tc.map(t => `<div class="hbar-row" title="${esc(t.nhan_xet)}"><span>${esc(t.ten)}</span><div class="hbar-track"><i style="width:${(+t.diem || 0) / 25 * 100}%;background:var(--series-1)"></i></div><span class="v">${esc(t.diem)}/25</span></div>
      <div class="small muted" style="margin:-4px 0 8px">${esc(t.nhan_xet)}</div>`).join("")}</div>
    <p class="eyebrow">Bài của bạn (chỗ tô hồng là lỗi)</p><div class="zh mine">${markErrors(txt, r.loi)}</div>
    ${errListHTML(r.loi)}
    <p class="eyebrow" style="margin-top:12px">Bản đã sửa lỗi</p>${sentenceLine(r.ban_sua, r.ban_sua_pinyin, r.dich)}
    <div class="small" style="margin-top:8px">💬 ${esc(r.nhan_xet)}</div>
    ${(r.nang_cap || []).length ? `<div class="small" style="margin-top:6px">⬆️ Nâng cấp: ${r.nang_cap.map(esc).join(" · ")}</div>` : ""}</div>`;
}

/* ---------- Kết nối gia sư AI: khóa Gemini (gọi thẳng) hoặc địa chỉ Worker ---------- */
function aiConnectHTML() {
  return `<div class="card"><h3>🤖 Kết nối gia sư AI</h3>
    <p class="eyebrow">Cách 1 · Dán khóa riêng trên máy này</p>
    <div class="small ink2" style="margin-bottom:10px">Dán khóa <b>Groq</b> (console.groq.com/keys, bắt đầu bằng <span class="zh">gsk_</span>) hoặc khóa <b>Gemini</b> (aistudio.google.com, bắt đầu bằng <span class="zh">AQ.</span> / <span class="zh">AIza</span>). App tự nhận loại khóa. Khóa chỉ lưu trên máy này, mỗi máy (iPad, điện thoại) dán một lần. Đừng dùng cách này trên máy dùng chung.</div>
    <input type="password" id="aiKeyIn" aria-label="Khóa Groq hoặc Gemini" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(S.settings.aiKey || "")}" placeholder="gsk_… hoặc AQ.…">
    <p class="eyebrow" style="margin-top:16px">Cách 2 · Qua Cloudflare Worker — đồng bộ mọi máy (khuyên dùng)</p>
    <div class="small ink2" style="margin-bottom:10px">Khóa cất trong Worker nên iPad, điện thoại, laptop dùng chung, không phải dán từng máy. Để dùng cách này, hãy <b>để trống</b> ô khóa ở trên.</div>
    <input type="text" id="aiUrlIn" aria-label="Địa chỉ Cloudflare Worker" inputmode="url" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(S.settings.aiUrl || DEFAULT_AI_URL)}" placeholder="https://….workers.dev">
    <div class="row" style="margin-top:10px"><button class="btn seal" id="aiSave">Lưu và kiểm tra</button><button class="btn ghost" id="aiTest">Thử gia sư</button></div>
    <div class="info-block small">${aiStatusHTML()}<div id="aiTestOut" style="margin-top:8px"></div></div></div>`;
}

/* Gia sư AI nói theo trình độ học viên */
function updateTutor() {
  const L = lvXem();
  TUTOR = `Bạn là gia sư tiếng Trung thân thiện cho người Việt đang học HSK ${L}${L < 4 ? " (mục tiêu cuối là HSK 4)" : ""}. Luôn giải thích bằng tiếng Việt dễ hiểu, kèm pinyin và âm Hán Việt khi hữu ích. Khi ra ví dụ, gợi ý hay câu mẫu, chỉ dùng từ vựng và ngữ pháp trong phạm vi HSK 1–${L}; nếu buộc phải dùng từ khó hơn thì giải thích nghĩa ngay.${L <= 2 ? " Học viên mới bắt đầu: câu thật ngắn, giải thích từng bước, không dùng thuật ngữ khó." : ""} Học viên có thể gõ chữ Hán hoặc pinyin; nếu là pinyin thì hiểu ý và chuyển sang chữ Hán. Pinyin bạn trả về phải có dấu thanh, mỗi âm tiết cách nhau một dấu cách, không kèm dấu câu.`;
}

