/* Lõi: hằng số, KEY + DEFAULT_STATE + Store (localStorage), pinyin, giọng đọc, ôn từ, ghép câu,
   điều hướng (NAV, go, render), câu hỏi Nghe/Đọc, cấp đang học. */

/* ============================================================
   LÕI ỨNG DỤNG: lưu trữ, pinyin, giọng đọc, gọi AI
   ============================================================ */
const KEY = "giasu_hsk4_v1";
const GOAL_WORDS = 1200;
const INTERVALS = [0, 1, 2, 4, 7, 15, 30, 60]; // ngày, theo hộp ôn tập
const MASTER_BOX = 4;
/* Từ chi tiết (TOPICS) + danh sách HSK 1–4. Trùng chữ thì giữ bản chi tiết. Sắp theo cấp HSK. */
const RICH_WORDS = TOPICS.flatMap(t => t.words.map(w => ({ ...w, topic: t.id })));
const RICH_SET = new Set(RICH_WORDS.map(w => w.h));
const LIST_WORDS = [1, 2, 3, 4].flatMap(l => (HSK_RAW[l] || "").trim().split("\n").map(line => {
  const [h, p, hv, n] = line.split("|").map(s => (s || "").trim());
  return { h, p, hv, n, l, topic: "hsk" };
}).filter(w => w.h && w.p && !RICH_SET.has(w.h)));
const ALL_WORDS = [...RICH_WORDS, ...LIST_WORDS].sort((a, b) => a.l - b.l);
const WORD = Object.fromEntries(ALL_WORDS.map(w => [w.h, w]));
const IN_FRAME = window.self !== window.top; // đang xem trong khung xem trước
const curLv = () => S.settings.level || 1; // cấp HSK đang học
const phamVi = l => l > 1 ? `HSK 1–${l}` : "HSK 1";

const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
const todayStr = (d = new Date()) => d.toLocaleDateString("en-CA");
const addDays = (n, d = new Date()) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random() * a.length)];

const DEFAULT_STATE = () => ({
  settings: { pinyin: true, color: true, rate: 0.8, theme: "light", aiUrl: "", aiKey: "", level: 1, dailyMin: 15, oViet: "mi", tayTrai: false, butLong: false },
  streak: { last: null, count: 0 },
  days: {},          // "YYYY-MM-DD": { min, tone, review, newWords, sentence }
  words: {},         // 汉字: { box, due, right, wrong, seen }
  mistakes: [],      // { id, type: tone|char|gram, item, detail, date, fixed, box?, due? } — box/due: lịch ôn, mục cũ chưa có thì đến hạn ngay
  drafts: {},        // bản nháp đoạn văn theo từng đề
  extra: {},         // ví dụ, bộ thủ, mẹo nhớ do gia sư tạo cho từ trong danh sách HSK
  road: {},          // bước lộ trình học viên tự đánh dấu xong
  done: {},          // bài đã hoàn thành: "g-<id>" ngữ pháp, id bài nghe/đọc → điểm
  mock: {},          // điểm thi thử cao nhất (%) theo cấp
  net: {},           // luyện nét, mức Viết nhớ: chữ → { r: số lần đạt, t: số lần viết }
  lastGreeting: null, // chỉ số câu LOI_CHAO vừa hiện, để lần mở sau không lặp
  skills: { pinyin: { r: 0, t: 0 }, vocab: { r: 0, t: 0 }, grammar: { r: 0, t: 0 }, writing: { r: 0, t: 0 }, speaking: { r: 0, t: 0 }, listening: { r: 0, t: 0 }, reading: { r: 0, t: 0 } }
});
let S = DEFAULT_STATE();

/* ---------- Lưu trữ: localStorage của trình duyệt ---------- */
const Store = {
  load() {
    try { const v = localStorage.getItem(KEY); if (v) return JSON.parse(v); } catch (e) {}
    return null;
  },
  _t: null,
  save() {
    clearTimeout(this._t);
    this._t = setTimeout(() => this.ghi(), 250);
  },
  ghi() {
    if (!this._t) return; // không có lượt chờ thì không ghi, kẻo đè tiến độ của tab khác
    clearTimeout(this._t); this._t = null;
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { baoLuuLoi(); }
  }
};
/* Không ghi được (đầy bộ nhớ, trình duyệt chặn): báo một lần mỗi lần mở app. Không dùng modal: có thể đang gõ dở hoặc đang mở modal khác */
let daBaoLuu = false;
function baoLuuLoi() {
  if (daBaoLuu) return; daBaoLuu = true;
  const o = document.createElement("div"); o.id = "luuLoi";
  o.innerHTML = `<div><b>Chưa lưu được tiến độ</b><div class="small">Trình duyệt hết chỗ hoặc chặn lưu trữ. Hãy xuất file sao lưu trước khi đóng app, kẻo mất phần vừa học.</div></div>
    <div class="row"><button class="btn sm" data-sl>Mở phần sao lưu</button><button class="btn sm" data-dong>Đóng</button></div>`;
  o.onclick = e => {
    if (!e.target.closest("button")) return;
    o.remove();
    if (e.target.closest("[data-sl]")) { if ($("#modal")) closeModal(); go("settings"); const x = $("[data-xuat]"); x.scrollIntoView({ block: "center" }); x.focus({ preventScroll: true }); }
  };
  document.body.append(o); docLen(o.firstChild.textContent);
}
/* Rời trang trước khi hết 250ms thì ghi ngay; cần cả hai vì iOS hay bỏ qua pagehide */
addEventListener("pagehide", () => Store.ghi());
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") Store.ghi(); });

/* Nháp dạng chuỗi trong S.drafts: "sp-" trang Nói, "tu-" câu ở thẻ từ, "tranh-" câu theo tranh. Bài làm dở là object: "thi-" (luuDe), "nghe-" và "doc-" (luuBai). Thêm tiền tố thì thêm vào docSaoLuu (tien-do.js) */
const nhap = k => S.drafts?.[k] || "";
function luuNhap(k, v) { // ô trống thì xóa khóa
  S.drafts = S.drafts || {};
  if (v.trim()) S.drafts[k] = v; else delete S.drafts[k];
  Store.save();
}
function xoaNhap(k, daNop) { if (nhap(k).trim() === daNop) luuNhap(k, ""); } // đã sửa tiếp trong lúc chờ chấm thì giữ bản mới

function mergeState(saved) {
  const d = DEFAULT_STATE();
  if (!saved) return d;
  return { ...d, ...saved, settings: { ...d.settings, ...saved.settings }, skills: { ...d.skills, ...saved.skills }, streak: { ...d.streak, ...saved.streak } };
}

function today() {
  const k = todayStr();
  S.days[k] = S.days[k] || { min: 0, tone: 0, review: 0, newWords: 0, sentence: 0 };
  return S.days[k];
}
function logActivity(field, n = 1) {
  const d = today(); d[field] = (d[field] || 0) + n;
  const t = todayStr();
  if (S.streak.last !== t) {
    S.streak.count = S.streak.last === todayStr(addDays(-1)) ? S.streak.count + 1 : 1;
    S.streak.last = t;
  }
  Store.save();
}
/* Chuỗi đang giữ: học hôm nay hoặc hôm qua; bỏ quá một ngày thì hiện 0 (bản lưu chỉ đổi khi học lại) */
const streakNow = () => [todayStr(), todayStr(addDays(-1))].includes(S.streak.last) ? S.streak.count : 0;
function skill(name, ok) { S.skills[name].t++; if (ok) S.skills[name].r++; Store.save(); }
function addMistake(type, item, detail, id = Date.now() + Math.random()) {
  const ex = S.mistakes.find(m => m.type === type && m.item === item && !m.fixed);
  if (ex) { ex.count = (ex.count || 1) + 1; ex.detail = detail; ex.date = todayStr(); ex.box = 0; ex.due = todayStr(); }
  else S.mistakes.unshift({ id, type, item, detail, date: todayStr(), count: 1, fixed: false });
  while (S.mistakes.length > 300) S.mistakes.splice(S.mistakes.map(m => !!m.fixed).lastIndexOf(true), 1); // bỏ mục đã sửa cũ nhất; không còn thì -1, tức mục cuối
  saiMoi?.push([type, item, detail, ex?.id ?? id]);
  Store.save();
}

/* Đếm thời gian học: mỗi phút có tương tác + tab đang mở */
let lastInteract = Date.now();
["pointerdown", "keydown"].forEach(ev => addEventListener(ev, () => lastInteract = Date.now(), { passive: true }));
setInterval(() => {
  if (document.visibilityState === "visible" && Date.now() - lastInteract < 120000) { logActivity("min"); if (route === "home") render(); }
}, 60000);

/* ---------- Pinyin ---------- */
const TONE_MARKS = { 1:"āēīōūǖĀĒĪŌŪǕ", 2:"áéíóúǘÁÉÍÓÚǗ", 3:"ǎěǐǒǔǚǍĚǏǑǓǙ", 4:"àèìòùǜÀÈÌÒÙǛ" };
function toneOf(syl) {
  for (const t of [1, 2, 3, 4]) if ([...syl].some(ch => TONE_MARKS[t].includes(ch))) return t;
  return 0;
}
const isHan = ch => /\p{Script=Han}/u.test(ch);
/* Pinyin liền từ: "jiāo ào" → "jiāo'ào" */
function flatPy(p) {
  return p.trim().split(/\s+/).reduce((acc, s, i) => acc + (i && /^[aeoāáǎàēéěèōóǒò]/i.test(s) ? "'" : "") + s, "");
}
function pyHTML(p) {
  return `<span class="py-flat">${p.trim().split(/\s+/).map(s => `<span class="tc${toneOf(s)}">${esc(s)}</span>`).join(" ")}</span>`;
}
/* Chữ đa âm (觉, 乐, 行…): đọc riêng dễ sai âm nên đọc cả từ chứa nó */
const syllables = p => p.toLowerCase().trim().split(/\s+/);
const toneless = s => s.normalize("NFD").replace(/[\u0300\u0301\u0304\u030c]/g, "");
const DA_AM = (() => {
  const am = {};
  ALL_WORDS.forEach(w => {
    const cs = [...w.h].filter(isHan), ss = syllables(w.p);
    if (cs.length === ss.length) cs.forEach((c, i) => (am[c] ||= new Set()).add(ss[i]));
  });
  return new Set(Object.keys(am).filter(c => {
    const co = [...am[c]].filter(toneOf), goc = co.map(toneless);
    const nhe = [...am[c]].filter(s => !toneOf(s) && !goc.includes(s)); // thanh nhẹ khác hẳn âm: 了 le / liǎo
    return !"一不".includes(c) && co.length + nhe.length > 1; // 一, 不 chỉ biến điệu
  }));
})();
const MAX_WORD = Math.max(...ALL_WORDS.map(w => [...w.h].length));
const sameSyl = (a, b) => a === b || (!!a && !!b && toneless(a) === toneless(b) && (!toneOf(a) || !toneOf(b)));
/* Chữ cần đọc khi bấm chữ đa âm chars[at] (âm syl): từ dài nhất phủ vị trí đó và khớp âm */
function sayFor(chars, at, syl) {
  if (chars.length <= 4 && chars.every(isHan)) return chars.join("");
  for (let len = Math.min(MAX_WORD, chars.length); len > 1; len--)
    for (let from = Math.max(0, at - len + 1); from <= Math.min(at, chars.length - len); from++) {
      const t = chars.slice(from, from + len).join("");
      if (WORD[t] && sameSyl(syllables(WORD[t].p)[chars.slice(from, at).filter(isHan).length], syl.toLowerCase())) return t;
    }
  return chars[at];
}
/* Chữ Hán có pinyin trên từng chữ (ruby). Bấm chữ để nghe. */
function rubyHTML(h, p, { speakable = true } = {}) {
  const chars = [...h], syls = p.trim().split(/\s+/);
  const hanCount = chars.filter(isHan).length;
  if (hanCount !== syls.length) return `<span class="zh">${esc(h)}</span><div class="py-hide">${pyHTML(p)}</div>`;
  let i = 0;
  return chars.map((ch, at) => {
    if (!isHan(ch)) return `<span>${esc(ch)}</span>`;
    const s = syls[i++];
    return `<ruby ${speakable ? `data-say="${esc(DA_AM.has(ch) ? sayFor(chars, at, s) : ch)}"` : ""}>${esc(ch)}<rt class="tc${toneOf(s)}">${esc(s)}</rt></ruby>`;
  }).join("");
}

/* ---------- Giọng đọc ---------- */
let zhVoice = null, hetCho = false; // hetCho: đã chờ 3 giây; nhiều máy nạp danh sách giọng chậm, chưa hết chờ thì chưa kết luận là thiếu
function pickVoice() {
  if (!("speechSynthesis" in window)) return;
  const vs = speechSynthesis.getVoices();
  zhVoice = vs.find(v => /zh[-_]CN/i.test(v.lang)) || vs.find(v => /^zh/i.test(v.lang) && !/HK|TW/i.test(v.lang)) || vs.find(v => /^zh/i.test(v.lang)) || null;
  veGiong();
}
if ("speechSynthesis" in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; setTimeout(() => { hetCho = true; pickVoice(); }, 3000); }
const giongTT = () => !("speechSynthesis" in window) ? "khong" : zhVoice ? "co" : hetCho ? "thieu" : "cho";
function veGiong() { const o = $("#lsGiong"); if (o) o.innerHTML = giongHTML(); } // sửa tại chỗ, không render(): người học có thể đang gõ câu trả lời
let warnedVoice = false;
function speak(text, rate) {
  if (!("speechSynthesis" in window)) { toast("Trình duyệt này không hỗ trợ đọc to."); return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "zh-CN"; if (zhVoice) u.voice = zhVoice;
  u.rate = rate ?? S.settings.rate;
  if (giongTT() === "thieu" && !warnedVoice) { warnedVoice = true; toast("Chưa thấy giọng tiếng Trung trên máy. Mở trang Nghe để xem cách cài."); }
  speechSynthesis.speak(u);
}
const SPK = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M11 5 6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>`;
const speakBtn = (text, title = "Nghe") => `<button class="speak" data-say="${esc(text)}" title="${title}">${SPK}</button>`;

/* ---------- Thông báo nhỏ ----------
   #thongBao có sẵn trong index.html, ngoài #app (bị inert khi mở modal): trình đọc màn hình chỉ đọc chắc khi vùng role="status" có từ trước */
function toast(msg) {
  const t = document.createElement("div"); t.className = "toast"; t.textContent = msg;
  $("#thongBao").replaceChildren(t); setTimeout(() => t.remove(), 3200);
}

/* Đọc cho trình đọc màn hình qua vùng ẩn #docLen (có sẵn trong index.html, ngoài #app). Gộp các câu gọi sát nhau;
   xóa trước rồi mới ghi, để hai lần liền cùng một câu vẫn được đọc */
let choDoc = [], henDoc;
function docLen(s) {
  choDoc.push(s.replace(/\s+/g, " ").trim()); $("#docLen").textContent = "";
  clearTimeout(henDoc); henDoc = setTimeout(() => { $("#docLen").textContent = choDoc.join(". "); choDoc = []; }, 100);
}
/* Kết quả đúng/sai, nút Bước tiếp: gắn data-doc cho phần tử, sau mỗi lần vẽ đọc phần mới hiện. Vừa đổi trang thì chỉ ghi nhớ, không đọc */
let daDoc = [];
function docMoi(doiTrang) {
  const ds = [...document.querySelectorAll("#view [data-doc],#modal [data-doc]")].map(e => e.innerText.trim()).filter(Boolean), cu = daDoc;
  daDoc = [...ds];
  if (doiTrang) return;
  const moi = ds.filter(x => { const i = cu.indexOf(x); if (i >= 0) cu.splice(i, 1); return i < 0; });
  if (moi.length) docLen(moi.join(". "));
}

/* ---------- Từ vựng: trạng thái ôn ---------- */
function isDue(h) { const w = S.words[h]; return w && w.due <= todayStr(); }
function isMastered(h) { const w = S.words[h]; return w && w.box >= MASTER_BOX; }
function dueList() { return ALL_WORDS.filter(w => isDue(w.h)); }
/* Từ mới theo cấp đang chọn; học hết cấp đó thì lấy sang cấp kế */
function newList() {
  const lv = sub.lv || curLv(), fresh = ALL_WORDS.filter(w => !S.words[w.h]);
  const at = fresh.filter(w => w.l === lv);
  return at.length ? at : fresh.filter(w => w.l > lv);
}
/* Hộp và ngày ôn kế tiếp. Chỉ lên hộp khi từ mới hoặc đã đến hạn, để bấm dồn trong ngày không thành "đã thuộc". */
function nextSched(h, g) { // g: 0 quên, 1 khó, 2 nhớ, 3 dễ
  const w = S.words[h] || { box: 0, due: todayStr() }, denHan = w.due <= todayStr();
  const hen = box => ({ box, due: todayStr(addDays(INTERVALS[box])) });
  if (g === 0) return hen(0);
  if (!denHan) { // chưa đến hạn: không đẩy lịch lùi ra, "Khó" có thể kéo lại gần
    const kho = hen(Math.max(1, w.box)).due;
    return { box: w.box, due: g === 1 && kho < w.due ? kho : w.due };
  }
  return hen(g === 1 ? Math.max(1, w.box) : Math.min(INTERVALS.length - 1, w.box + (g === 3 ? 2 : 1)));
}
/* Số ngày ghi dưới nút chấm (cả hai chuỗi YYYY-MM-DD đều đọc là UTC nên hiệu không lệch múi giờ) */
const nextDays = (h, g) => (Date.parse(nextSched(h, g).due) - Date.parse(todayStr())) / 864e5;
function gradeWord(h, g) { // g: 0 quên, 1 khó, 2 nhớ, 3 dễ
  let w = S.words[h];
  if (!w) { w = S.words[h] = { box: 0, due: todayStr(), right: 0, wrong: 0, seen: todayStr() }; logActivity("newWords"); }
  else logActivity("review");
  if (g === 0) { w.wrong++; addMistake("char", h, `Quên chữ ${h} (${flatPy(WORD[h].p)}) — ${WORD[h].n}`); }
  else w.right++;
  Object.assign(w, nextSched(h, g));
  skill("vocab", g >= 2);
}

/* ---------- Sổ lỗi: lịch ôn theo hộp như từ vựng; lên tới MASTER_BOX thì tính là đã sửa ---------- */
const isMistDue = m => !m.fixed && (m.due || "") <= todayStr();
function gradeMistake(m, g) { // g: 0 quên, 1 khó, 2 nhớ
  const b = m.box || 0;
  m.box = g === 0 ? 0 : g === 1 ? Math.max(1, b) : Math.min(INTERVALS.length - 1, b + 1);
  m.due = todayStr(addDays(INTERVALS[m.box]));
  if (m.box >= MASTER_BOX) m.fixed = true;
  Store.save();
}

/* ============================================================
   THÀNH PHẦN DÙNG CHUNG: ghép mảnh câu, gia sư sửa câu, chấm bài
   ============================================================ */
const norm = s => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/gi, "d").replace(/[\s，。！？、,.!?：:；;“”"'…]/g, "").toLowerCase();
const hanCount = s => [...String(s || "")].filter(isHan).length;

/* ---------- Ghép mảnh thành câu ---------- */
const OW_CHECK = {}, OW_DAP = {};
function owState(key, n) {
  sub.ow = sub.ow || {};
  if (!sub.ow[key]?.order) { // sau "Làm lại" chỉ còn tried/logged/wrong
    let order = [...Array(n).keys()];
    if (n > 1) do { order = shuffle(order); } while (order.every((v, i) => v === i));
    sub.ow[key] = { ...sub.ow[key], order, ans: [], res: null, msg: "" };
  }
  return sub.ow[key];
}
/* exam: chỉ chấm khi nộp bài (không Kiểm tra, không Xem đáp án); done: đã nộp, khóa mảnh */
function owHTML(key, tokens, { sep = "", exam = false, done = false } = {}) {
  const st = owState(key, tokens.length), pool = st.order.filter(i => !st.ans.includes(i));
  const off = done ? "disabled" : "";
  return `<div class="ow ${st.res ? "ow-" + st.res : ""}">
    <div class="ow-ans">${st.ans.length ? st.ans.map(i => `<button class="owc zh on" data-ow="${key}" data-owi="${i}" ${off}>${esc(tokens[i])}</button>`).join(sep) : `<span class="muted small">Bấm các mảnh bên dưới theo đúng thứ tự</span>`}</div>
    <div class="ow-pool">${pool.map(i => `<button class="owc zh" data-ow="${key}" data-owi="${i}" ${off}>${esc(tokens[i])}</button>`).join("")}</div>
    <div class="row" style="margin-top:8px">
      ${exam ? "" : `<button class="btn sm seal" data-owcheck="${key}" ${st.ans.length < tokens.length ? "disabled" : ""}>Kiểm tra</button>`}
      ${done ? "" : `<button class="btn sm ghost" data-owreset="${key}">Làm lại</button>`}
      ${!exam && st.wrong >= 2 && !st.shown && st.res !== "ok" ? `<button class="btn sm ghost" data-owshow="${key}">Xem đáp án</button>` : ""}
      <span data-doc class="small ${st.res === "ok" ? "ok-t" : "bad-t"}">${st.msg}</span></div>
    ${st.shown ? `<div class="small ink2" style="margin-top:6px">Đáp án: <span class="zh">${esc(OW_DAP[key] ?? tokens.join(""))}</span></div>` : ""}</div>`;
}
document.addEventListener("click", e => {
  const c = e.target.closest("[data-owi]");
  if (c) { const st = sub.ow[c.dataset.ow], i = +c.dataset.owi; if (st.res === "ok") return;
    st.res = null; st.msg = ""; st.ans = st.ans.includes(i) ? st.ans.filter(x => x !== i) : [...st.ans, i]; render(); return; }
  const k = e.target.closest("[data-owcheck]");
  if (k) { const st = sub.ow[k.dataset.owcheck]; if (st.res === "ok") return; const r = OW_CHECK[k.dataset.owcheck](st.ans); st.res = r.ok ? "ok" : "bad"; st.msg = r.msg; if (!r.ok) st.wrong = (st.wrong || 0) + 1; render(); return; }
  const sh = e.target.closest("[data-owshow]");
  if (sh) { sub.ow[sh.dataset.owshow].shown = true; render(); return; }
  const rs = e.target.closest("[data-owreset]");
  if (rs) { const { tried, logged, wrong } = sub.ow[rs.dataset.owreset]; sub.ow[rs.dataset.owreset] = { tried, logged, wrong }; render(); }
});
/* Bài sắp xếp từ: so với đáp án; lần kiểm tra đầu tính vào kỹ năng, sai thì ghi lỗi ngữ pháp */
function orderCheck(key, words, dap, { alt = [], area = "grammar", onOK } = {}) {
  OW_DAP[key] = dap;
  OW_CHECK[key] = ans => {
    const st = sub.ow[key], s = ans.map(i => words[i]).join(""), ok = [dap, ...alt].some(d => norm(d) === norm(s));
    if (!st.tried) { st.tried = true; skill(area, ok); }
    if (!ok && !st.logged) { st.logged = true; addMistake("gram", s, `Sắp xếp sai. Đáp án: ${dap}`); }
    if (ok) onOK?.();
    return { ok, msg: ok ? `✓ Đúng: ${dap}。` : "Chưa đúng, thử đổi vị trí xem nhé." };
  };
}

/* ---------- Hoàn tác lần chấm gần nhất ----------
   Chạy lam() rồi hiện nút đến lần chấm kế tiếp, tối đa 30 giây; bấm nút hoặc phím Z. Bản chụp chỉ nằm trong bộ nhớ, không vào S. h: từ được chấm ("" nếu chỉ là mục sổ lỗi);
   veLai: trả lại hàng đợi thẻ. Bộ đếm thì trừ đúng phần lam() đã cộng; sổ lỗi thì về bản chụp rồi ghi lại các lần sai sau đó (saiMoi), kể cả sai đúng lỗi vừa chấm.
   Hàm khác sửa S.mistakes ngoài addMistake thì phải gọi boHoanTac() */
let henHoanTac, saiMoi = null; // saiMoi: tham số các lần addMistake kể từ lúc hiện nút
function boHoanTac() { clearTimeout(henHoanTac); saiMoi = null; $("#hoanTac")?.remove(); }
function coHoanTac(chu, h, lam, veLai) {
  const ngay = todayStr(), d = today(), sk = S.skills.vocab, dem = () => [{ ...d }, { ...sk }];
  const trang = route, m = nhoFocus();
  const tu = S.words[h] && { ...S.words[h] }, loi = S.mistakes.map(m => ({ ...m })), chuoi = { ...S.streak }, truoc = dem();
  lam();
  const sau = dem();
  boHoanTac(); saiMoi = [];
  const o = document.createElement("div"); o.id = "hoanTac";
  o.innerHTML = `<span>${esc(chu)}</span><button class="btn sm" aria-label="Hoàn tác" aria-keyshortcuts="z">↶ <i>Hoàn tác</i> <kbd>Z</kbd></button>`;
  o.lastChild.onclick = () => {
    const phim = o.lastChild.matches(":focus-visible"), sai = saiMoi;
    boHoanTac();
    if (tu) S.words[h] = tu; else delete S.words[h];
    S.mistakes = loi; sai.forEach(x => addMistake(...x));
    if (Object.keys(sau[0]).every(k => S.days[ngay][k] === sau[0][k])) S.streak = chuoi; // đã học thêm việc khác thì chuỗi ngày vẫn tính
    [S.days[ngay], S.skills.vocab].forEach((x, i) => Object.keys(sau[i]).forEach(k => x[k] -= sau[i][k] - (truoc[i][k] || 0)));
    Store.save(); veLai?.();
    if (["vocab", "review", "home", "progress"].includes(route)) render();
    docLen("Đã hoàn tác");
    if (!phim) return; // nút vừa bấm đã bị gỡ: đưa focus về chỗ vừa chấm
    if (route === trang) traFocus(m);
    if (document.activeElement === document.body) { const g = $(".grade"); if (g) { g.tabIndex = -1; g.focus(); } }
  };
  const het = Date.now() + 30000, hen = () => { clearTimeout(henHoanTac); henHoanTac = setTimeout(boHoanTac, Math.max(5000, het - Date.now())); };
  ["pointerenter", "focusin"].forEach(t => o.addEventListener(t, () => clearTimeout(henHoanTac))); // đang nhắm tới nút thì đừng ẩn
  ["pointerleave", "focusout"].forEach(t => o.addEventListener(t, hen));
  $("#title").after(o); hen(); docLen(`${chu}. Có nút Hoàn tác, phím Z`);
}
addEventListener("keydown", e => {
  if (e.key.toLowerCase() !== "z" || e.repeat || e.metaKey || e.ctrlKey || e.altKey || $("#modal") || /textarea|input/i.test(e.target.tagName)) return;
  $("#hoanTac button")?.click();
});

/* ---------- Đọc hội thoại nhiều giọng ----------
   Trả false nếu không đọc được. Danh sách giọng trống hẳn thì vẫn thử: có máy đọc được mà không liệt kê giọng */
function speakSeq(lines, { onLine, onEnd } = {}) {
  if (!("speechSynthesis" in window)) { toast("Trình duyệt này không hỗ trợ đọc to."); return false; }
  if (giongTT() === "thieu" && speechSynthesis.getVoices().length) { toast("Máy chưa có giọng tiếng Trung nên chưa nghe được."); return false; }
  speechSynthesis.cancel();
  lines.forEach((l, i) => {
    const u = new SpeechSynthesisUtterance(l.h);
    u.lang = "zh-CN"; if (zhVoice) u.voice = zhVoice;
    u.rate = S.settings.rate; u.pitch = l.ai === "nam" ? 0.75 : 1.25;
    u.onstart = () => onLine?.(i);
    if (i === lines.length - 1) u.onend = () => onEnd?.();
    speechSynthesis.speak(u);
  });
  return true;
}

/* ============================================================
   KHUNG GIAO DIỆN + TRANG CHỦ
   ============================================================ */
/* Biểu tượng menu: SVG nét, màu theo chữ. Khóa là id trong NAV, thêm "them" cho nút Thêm, "mau" cho nút Màu thanh điệu */
const sv = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const ICON = {
  home: sv('<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>'),
  review: sv('<path d="M3 12a9 9 0 1 0 2.6-6.4L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/>'),
  roadmap: sv('<circle cx="6" cy="19" r="3"/><circle cx="18" cy="5" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/>'),
  pinyin: sv('<path d="M4 11v2M8 8v8M12 5v14M16 8v8M20 11v2"/>'),
  vocab: sv('<rect x="3" y="6" width="13" height="15" rx="2"/><path d="M8 3h11a2 2 0 0 1 2 2v13"/>'),
  docs: sv('<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>'),
  grammar: sv('<rect x="3" y="3" width="8" height="6" rx="1.5"/><rect x="13" y="15" width="8" height="6" rx="1.5"/><path d="M7 9v6a3 3 0 0 0 3 3h3"/>'),
  writing: sv('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>'),
  speaking: sv('<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v5"/>'),
  listening: sv('<path d="M11 5L6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>'),
  reading: sv('<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>'),
  mock: sv('<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M9 14l2 2 4-4"/>'),
  progress: sv('<path d="M5 20V11M11 20V5M17 20v-6M2 20h20"/>'),
  settings: sv('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>'),
  mau: sv('<path d="M12 2a10 10 0 0 0 0 20c1 0 1.7-.8 1.7-1.7 0-.4-.2-.8-.4-1.1-.3-.3-.4-.7-.4-1.1a1.7 1.7 0 0 1 1.7-1.7h2a5.4 5.4 0 0 0 5.4-5.4c0-5-4.5-9-10-9z"/><path d="M7 12.5h.01M8.5 7.5h.01M13.5 6.5h.01M17.5 10.5h.01"/>'),
  them: sv('<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>')
};
const NAV = [
  { id: "home", ten: "Trang chủ", ic: ICON.home, bottom: 1 },
  { id: "review", ten: "Ôn hôm nay", ic: ICON.review },
  { id: "roadmap", ten: "Lộ trình học", ic: ICON.roadmap },
  { id: "pinyin", ten: "Pinyin & thanh điệu", short: "Pinyin", ic: ICON.pinyin, bottom: 1 },
  { id: "vocab", ten: "Từ vựng", ic: ICON.vocab, bottom: 1 },
  { id: "docs", ten: "Tài liệu HSK 1–4", ic: ICON.docs },
  { sep: "Kỹ năng" },
  { id: "grammar", ten: "Ngữ pháp", ic: ICON.grammar, mo: "Cấu trúc theo từng cấp, sắp xếp câu" },
  { id: "writing", ten: "Viết", ic: ICON.writing, mo: "Sắp xếp câu, viết chữ, viết theo tranh" },
  { id: "speaking", ten: "Nói (gõ)", ic: ICON.speaking, mo: "Câu hỏi theo cấp, có đồng hồ" },
  { id: "listening", ten: "Nghe", ic: ICON.listening, mo: "Hội thoại, chọn đáp án, điền từ" },
  { id: "reading", ten: "Đọc", ic: ICON.reading, mo: "Bấm chữ xem nghĩa, 4 dạng câu hỏi" },
  { id: "mock", ten: "Thi thử", ic: ICON.mock, mo: "10 câu theo cấp, quy đổi điểm HSK" },
  { sep: "" },
  { id: "progress", ten: "Tiến độ", ic: ICON.progress, bottom: 1, phu: "Thống kê, sổ lỗi" },
  { id: "settings", ten: "Cài đặt", ic: ICON.settings, phu: "Gia sư AI, hiển thị, sao lưu" }
];
const TEN_APP = "<b>Gia Sư Của Em</b><small>Chấm điểm bằng tim</small>";
const SKILL_ROUTES = ["grammar", "writing", "speaking", "listening", "reading"];
let route = "home";
let sub = {}; // trạng thái con của từng trang
const VIEWS = {};

/* Địa chỉ trang: #<id trong NAV>. Hash trống hoặc lạ thì về Trang chủ. */
const hashRoute = () => NAV.find(n => "#" + n.id === location.hash)?.id || "home";
/* xem: mở bài của cấp khác mà không đổi cấp của app; chuyển trang kiểu thường thì về cấp đang học */
const lvXem = () => sub.xem || curLv();
const KEY_XEM = KEY + "_xem"; // sessionStorage: "trang:cấp" đang xem, để tải lại trang vẫn ở bài của cấp đó (khoi-dong.js)
function openRoute(r, xem) {
  window.speechSynthesis?.cancel();
  sub.xem = xem === curLv() ? undefined : xem; updateTutor();
  route = r; render(); scrollTo({ top: 0 });
}
function go(r, opts = {}) {
  const them = $(".them-bg"), m = them && moTu;
  if (them && r === route) return closeModal(); // chọn trang đang mở trong bảng "Thêm"
  goModal();
  // mục lịch sử của modal được thay bằng trang vừa chọn, để Back không phải bấm hai lần; đang chờ lùi thì popstate sẽ ghi
  if (!dangLui && r !== hashRoute()) try { history[history.state?.them ? "replaceState" : "pushState"](null, "", "#" + r); } catch (e) {} // khung xem trước có thể cấm; vẫn chuyển trang
  Object.assign(sub, opts); openRoute(r, opts.xem); traFocus(m, true);
}
/* Back, Forward, sửa hash trên thanh địa chỉ. Cùng trang: chỉ là mục lịch sử của modal, đóng nó như bấm nút ×.
   Khác trang: gỡ modal trực tiếp vì closeModal() sẽ vẽ thêm một lần */
let dangLui = false; // closeModal() đã gọi history.back() nhưng popstate chưa đến
addEventListener("popstate", () => {
  const r = hashRoute();
  if (dangLui) { // không phải người học bấm Back: giữ trang và modal vừa mở trong lúc chờ, giờ mới ghi mục lịch sử cho chúng
    dangLui = false;
    if (r !== route) history.pushState(null, "", "#" + route);
    if ($("#modal")?.dataset.muc) ghiMuc();
    return;
  }
  if (r === route) return $("#modal")?.dataset.muc ? closeModal() : goModal();
  const m = $("#modal") && moTu; goModal();
  openRoute(r); traFocus(m, true);
});

/* Modal: khóa nền bằng inert. Mọi đường gỡ #modal phải qua goModal(), sót inert là app không bấm được */
let moTu = null; // chỗ đã mở modal, ghi trước khi inert làm mất focus
function moModal(bg, muc) { // muc: có mục lịch sử riêng để nút Back chỉ đóng modal
  moTu = nhoFocus(); document.body.appendChild(bg); $("#app").inert = true;
  if (muc) { bg.dataset.muc = 1; ghiMuc(); }
}
function ghiMuc() { if (!history.state?.them) try { history.pushState({ them: 1 }, ""); } catch (e) {} }
function goModal() { $("#modal")?.remove(); $("#app").inert = false; }
/* Hộp hỏi thay cho confirm(). Đóng bằng Esc, Back, bấm ra ngoài đều là không đồng ý */
function hoi({ ten, mo, ok, huy }, xong) {
  const bg = document.createElement("div"); bg.className = "modal-bg"; bg.id = "modal";
  bg.innerHTML = `<div class="modal hoi" role="alertdialog" aria-modal="true" aria-labelledby="hoiTen" aria-describedby="hoiMo">
    <h3 id="hoiTen">${esc(ten)}</h3><p id="hoiMo" class="ink2">${esc(mo)}</p>
    <div class="row"><button class="btn ghost" data-close>${esc(huy)}</button><button class="btn seal" data-ok>${esc(ok)}</button></div></div>`;
  moModal(bg, true);
  bg.querySelector("[data-close]").focus();
  bg.onclick = e => {
    if (e.target.closest("[data-ok]")) { closeModal(); xong(); }
    else if (e.target === bg || e.target.closest("[data-close]")) closeModal();
  };
}

/* render() thay cả khung nên nút đang focus bị xóa: ghi cách tìm lại trước khi vẽ.
   Chỉ giữ focus kiểu bàn phím (:focus-visible); focus do bấm chuột thì để mất như cũ, không thì Space không còn lật thẻ */
const FOCUSABLE = "button,a[href],input,select,textarea,summary,[tabindex]";
const khoaData = e => e.tagName + JSON.stringify({ ...e.dataset });
function nhoFocus() {
  const el = document.activeElement;
  if (!el || el === document.body) return null;
  const khung = ["#side", "#bottom", "#view"].find(s => $(s).contains(el));
  if (!khung || !el.matches(":focus-visible")) return null;
  const all = [...$(khung).querySelectorAll(FOCUSABLE)], data = Object.keys(el.dataset).length ? khoaData(el) : "";
  return { khung, id: el.id, data, nth: data ? all.filter(e => khoaData(e) === data).indexOf(el) : -1,
    tag: el.tagName, i: all.indexOf(el), a: el.selectionStart, b: el.selectionEnd,
    cham: !!el.closest(".grade"), lat: el.matches("[data-flip],[data-rvflip]") };
}
function timFocus(goc, m) {
  const all = [...goc.querySelectorAll(FOCUSABLE)];
  let x = (m.id && all.find(e => e.id === m.id)) || (m.data && all.filter(e => khoaData(e) === m.data)[m.nth]);
  // flashcard: chấm xong về nút lật; lật xong về nhóm nút chấm, không đặt sẵn vào một nút (Space sẽ chấm nhầm)
  if (!x && m.cham) return goc.querySelector("[data-flip],[data-rvflip]");
  if (!x && m.lat) { const g = goc.querySelector(".grade"); if (g) g.tabIndex = -1; return g; }
  if (!x && all[m.i]?.tagName === m.tag && !all[m.i].matches("[data-g],[data-rg]")) x = all[m.i];
  if (x?.disabled) { const i = all.indexOf(x); x = all.slice(i + 1).find(e => !e.disabled) || all.slice(0, i).reverse().find(e => !e.disabled); }
  return x;
}
function traFocus(m, doiTrang) {
  if (!m) return;
  let x;
  if (doiTrang && m.khung === "#view") { x = $("#title"); x.tabIndex = -1; } // sang trang mới: đọc tên trang
  else x = timFocus($(m.khung), m);
  if (!x) return;
  x.focus({ preventScroll: true });
  if (m.a != null) try { x.setSelectionRange(m.a, m.b); } catch (e) {}
}
function renderNav() {
  $("#side").innerHTML = NAV.map(n => n.sep != null ? `<div class="side-sep">${n.sep}</div>` :
      `<button class="nav-item ${route === n.id ? "on" : ""}" ${route === n.id ? 'aria-current="page"' : ""} data-go="${n.id}" aria-label="${n.ten}"><span class="ic">${n.ic}</span><span>${n.ten}</span></button>`).join("");
  const bottom = NAV.filter(n => n.bottom);
  $("#bottom").innerHTML = bottom.map(n => `<button class="${route === n.id ? "on" : ""}" ${route === n.id ? 'aria-current="page"' : ""} data-go="${n.id}" aria-label="${n.short || n.ten}">${n.ic}<span>${n.short || n.ten}</span></button>`).join("") +
    `<button class="${bottom.some(n => n.id === route) ? "" : "on"}" data-them aria-haspopup="dialog" aria-label="Thêm">${ICON.them}<span>Thêm</span></button>`;
}
/* Bảng "Thêm" trên điện thoại: mọi trang của menu trái */
function moThem() {
  const bg = document.createElement("div"); bg.className = "modal-bg them-bg"; bg.id = "modal";
  bg.innerHTML = `<div class="modal them" role="dialog" aria-modal="true" aria-label="Tất cả trang">
    <div class="them-dau"><img class="avt" src="/icon.svg" alt=""><div>${TEN_APP}</div><button class="xbtn" data-close aria-label="Đóng">×</button></div>
    <div class="them-ds">${NAV.map(n => n.sep != null ? `<div class="side-sep">${n.sep}</div>` :
      `<button class="them-i" data-go="${n.id}" ${route === n.id ? 'aria-current="page"' : ""}>${n.ic}<span>${n.ten}${n.phu ? `<small>${n.phu}</small>` : ""}</span></button>`).join("")}</div>
    <button class="them-i" data-mau>${ICON.mau}<span>Màu thanh điệu</span><small></small></button>
  </div>`;
  moModal(bg, true);
  applySettings(); // ghi Bật/Tắt cho nút màu
  bg.querySelector(".xbtn").focus();
  bg.onclick = e => {
    if (e.target === bg || e.target.closest("[data-close]")) closeModal();
    else if (e.target.closest("[data-mau]")) doiMau(); // không đóng bảng
  };
}
/* Báo nút đang chọn cho trình đọc màn hình, theo class đang hiện. Câu đã chấm (nút bị khóa) thì bỏ qua: lúc đó class là đúng/sai */
const NUT_CHON = ".topic-chips button,.tabs button,.seg button,.stepper button,.tok,#spGrid .nav-item,#pyBtn,#colorBtn,.ans[data-q]:enabled,.ans[data-mk]:enabled";
function ghiNutChon() { document.querySelectorAll(NUT_CHON).forEach(b => b.setAttribute("aria-pressed", b.matches(".on,.picked"))); }
function applySettings() {
  const st = S.settings;
  document.documentElement.dataset.theme = st.theme;
  document.body.classList.toggle("nopy", !st.pinyin);
  document.body.classList.toggle("nocolor", !st.color);
  $("#pyBtn").classList.toggle("on", st.pinyin);
  $("#colorBtn").classList.toggle("on", st.color);
  const mau = $("[data-mau]");
  if (mau) { mau.setAttribute("aria-pressed", st.color); mau.querySelector("small").textContent = st.color ? "Đang bật" : "Đang tắt"; }
  document.querySelectorAll("[data-cd]").forEach(b => b.classList.toggle("on", String(st[b.dataset.cd]) === b.dataset.v)); // trang Cài đặt
  $("#themeBtn").textContent = st.theme === "dark" ? "☀" : "☾";
  document.querySelectorAll("#rateSeg button").forEach(b => b.classList.toggle("on", +b.dataset.r === st.rate));
  $("#rateCycle").textContent = `🔊 ${st.rate}x`;
  $('meta[name="theme-color"]').content = st.theme === "dark" ? "#231B1E" : "#F1CDCC"; // khớp --nen trong app.css
  ghiNutChon();
}
/* Hàng cuộn ngang (chủ đề, bài học, tab): vẽ lại mà danh sách như cũ thì giữ chỗ cuộn.
   Danh sách hoặc mục đang chọn đổi thì cuộn riêng hàng đó cho thấy mục đang chọn */
function nhoHang() {
  return [...$("#view").querySelectorAll(".topic-chips,.tabs")].map(h => { const nut = [...h.children];
    return { h, x: h.scrollLeft, ds: nut.map(khoaData).join(), on: nut.findIndex(b => b.matches(".on")) }; });
}
function traHang(cu) {
  nhoHang().forEach(({ h, ds, on }, i) => {
    const c = cu[i]?.ds === ds ? cu[i] : null, nut = h.children[on];
    if (c) h.scrollLeft = c.x;
    if (!nut || c?.on === on) return;
    const k = h.getBoundingClientRect(), r = nut.getBoundingClientRect(), thay = Math.min(r.right, k.right) - Math.max(r.left, k.left);
    if (thay < (c ? 1 : r.width - 1)) h.scrollLeft += r.left - k.left - (k.width - r.width) / 2; // danh sách cũ: vừa bấm mục ló một nửa thì để yên
  });
}
let trangDaVe; // trang của lần vẽ trước
function render() {
  const doiTrang = route !== trangDaVe, m = nhoFocus(), hang = doiTrang ? [] : nhoHang();
  trangDaVe = route;
  renderNav(); applySettings();
  const n = NAV.find(x => x.id === route);
  $("#title").textContent = n.ten; document.title = `${n.ten} · Gia Sư Của Em`;
  try { sessionStorage.setItem(KEY_XEM, sub.xem ? `${route}:${sub.xem}` : ""); } catch (e) {}
  const v = $("#view");
  v.innerHTML = `<div class="view${doiTrang ? " moi" : ""}">${VIEWS[route]()}</div>`;
  ghiNutChon();
  traHang(hang);
  VIEWS[route + "_after"]?.(v);
  if (!document.activeElement || document.activeElement === document.body) traFocus(m, doiTrang); // _after đã đặt focus thì thôi
  docMoi(doiTrang);
}

/* ============================================================
   NGHE & ĐỌC
   ============================================================ */
function lessonChips(list, cur, attr) {
  return `<div class="topic-chips">${list.map((l, i) => `<button class="tchip ${l.id === cur.id ? "on" : ""}" data-${attr}="${l.id}"><i>${i + 1}</i>${l.ten} <span class="small ink2">${l.chu}</span></button>`).join("")}</div>`;
}
/* Một câu hỏi: mc / tf / word / fill. st = {ans, done}; key = mã câu */
function questionHTML(q, key, st) {
  const a = st.ans[key], done = st.done;
  const cls = (val, right) => !done ? (a === val ? "picked" : "") : right ? "right" : a === val ? "wrong" : "";
  const qText = q.q.p ? `<div class="sent" style="font-size:20px">${rubyHTML(q.q.h, q.q.p)}</div>` : q.q.h ? `<div class="zh" style="font-size:20px">${esc(q.q.h)}</div>` : "";
  let opts = "";
  if (q.k === "mc") opts = `<div class="answers two">${q.o.map(([h, p], i) => `<button class="ans ${cls(i, i === q.a)}" data-q="${key}" data-v="${i}" ${done ? "disabled" : ""}><span class="sent" style="font-size:19px;line-height:1.9">${"ABCD"[i]}. ${rubyHTML(h, p, { speakable: false })}</span></button>`).join("")}</div>`;
  if (q.k === "tf") opts = `<div class="answers two">${[[true, "✓ Đúng"], [false, "✗ Sai"]].map(([v, t]) => `<button class="ans ${cls(v, v === q.a)}" data-q="${key}" data-v="${v}" ${done ? "disabled" : ""}>${t}</button>`).join("")}</div>`;
  if (q.k === "word") opts = `<div class="row">${q.o.map((w, i) => `<button class="ans ${cls(i, i === q.a)}" style="flex:1;min-width:80px" data-q="${key}" data-v="${i}" ${done ? "disabled" : ""}><span class="zh">${w}</span></button>`).join("")}</div>`;
  if (q.k === "fill") opts = `<input type="text" data-fill="${key}" aria-label="Câu ${+key.split("-").pop() + 1}: ${esc(q.q.h || "điền từ")}" value="${esc(a || "")}" ${done ? "disabled" : ""} placeholder="Gõ chữ Hán hoặc pinyin" class="${done ? (fillOK(q, a) ? "in-ok" : "in-bad") : ""}">`;
  const ok = q.k === "fill" ? fillOK(q, a) : a === q.a;
  return `<div class="qbox">${qText}${q.q.n && done ? `<div class="small muted">${esc(q.q.n)}</div>` : ""}
    <div style="margin-top:10px">${opts}</div>
    ${done ? `<div class="small ${ok ? "ok-t" : "bad-t"}" style="margin-top:8px">${ok ? "✓ Đúng." : `✗ Đáp án: ${esc(q.k === "fill" ? q.a[0] : q.k === "tf" ? (q.a ? "Đúng" : "Sai") : q.k === "word" ? q.o[q.a] : q.o[q.a][0])}.`} <span class="ink2">${esc(q.gt)}</span></div>` : ""}</div>`;
}
const fillOK = (q, a) => q.a.some(x => norm(x) === norm(a));
function scoreQuestions(qs, st, area, keyOf, where) {
  let n = 0;
  qs.forEach((q, i) => {
    if (q.k === "order") return;
    const a = st.ans[keyOf(i)], ok = q.k === "fill" ? fillOK(q, a) : a === q.a;
    skill(area, ok); if (ok) n++;
    if (!ok && (q.k === "fill" || q.k === "word")) addMistake("char", q.k === "fill" ? q.a[0] : q.o[q.a], `${where}: ${q.gt}`);
  });
  return n;
}
/* Gọi sau mỗi lần vẽ trang Nghe, Đọc. st.cau: câu đang làm, để tải lại trang thì cuộn về đúng chỗ */
function bindQuestions(v, st, tt) {
  const cau = k => st.cau = +k.split("-").pop();
  luuBai(tt, st);
  if (st.moLai) { delete st.moLai; setTimeout(() => v.querySelectorAll(".qbox")[st.cau]?.scrollIntoView({ block: "center" }), 0); } // sau khi openRoute cuộn về đầu
  v.querySelectorAll("[data-q]").forEach(b => b.onclick = () => { cau(b.dataset.q); const raw = b.dataset.v; st.ans[b.dataset.q] = raw === "true" ? true : raw === "false" ? false : +raw; render(); });
  v.querySelectorAll("[data-fill]").forEach(i => i.oninput = () => { cau(i.dataset.fill); st.ans[i.dataset.fill] = i.value; luuBai(tt, st); });
}

/* ============================================================
   CẤP ĐANG HỌC + LỘ TRÌNH CHO NGƯỜI MỚI BẮT ĐẦU
   ============================================================ */
const LV_WORDS = l => ALL_WORDS.filter(w => w.l === l);
const LV_GOAL = { 1: 150, 2: 300, 3: 600, 4: 1200 }; // số từ cộng dồn theo chuẩn HSK 2.0
/* Lấy bài đúng cấp; cấp đó chưa có bài thì lấy cấp gần nhất */
function byLv(list) {
  const L = lvXem(), exact = list.filter(x => x.lv === L);
  if (exact.length) return exact;
  const lvs = [...new Set(list.map(x => x.lv))].sort((a, b) => Math.abs(a - L) - Math.abs(b - L) || a - b);
  return list.filter(x => x.lv === lvs[0]);
}
function lvBarHTML(note = "") {
  const L = curLv();
  return `<div class="row lvbar"><span class="small muted">Đang học</span>
    <div class="seg">${[1, 2, 3, 4].map(l => `<button data-setlv="${l}" class="${l === L ? "on" : ""}">HSK ${l}</button>`).join("")}</div>
    ${note ? `<span class="small muted">${note}</span>` : ""}
    ${sub.xem ? `<span class="small ink2">Đang xem bài HSK ${sub.xem}. Cấp của bạn vẫn là HSK ${L}.</span><button class="btn sm ghost" data-vecap>Về bài HSK ${L}</button>` : ""}</div>`;
}
function setLevel(l) {
  const doi = l !== curLv();
  S.settings.level = l; delete S.road.phatAm; delete sub.xem; Store.save(); updateTutor(); // chọn cấp là thôi chế độ tự chọn học phát âm (lo-trinh.js)
  if (doi) {
    ["gid", "lid", "rid", "spi", "wde", "sp", "lv", "net"].forEach(k => delete sub[k]);
    BAI_LAM().forEach(([ds, list]) => Object.keys(ds).forEach(id => { if (list.find(x => x.id === id)?.lv !== l) delete ds[id]; }));
    if (sub.mk?.L !== l) delete sub.mk;
  }
  toast(doi ? `Đã chuyển sang HSK ${l}. Bài học, từ mới và gia sư AI đều theo cấp này.` : `Bài học theo HSK ${l}.`); render();
}
/* Bài nghe, bài đọc đang làm: mỗi bài một trạng thái theo id, xem bài khác rồi quay lại vẫn còn */
const BAI_LAM = () => [[sub.nghe ||= {}, LISTENING, "bài nghe", "nghe-"], [sub.docBai ||= {}, READING, "bài đọc", "doc-"]];
const cauBai = st => Object.values(st.ans).filter(a => a != null && a !== "").length + (sub.ow?.[`r-${st.id}-order`]?.ans?.length ? 1 : 0); // số câu đã làm
/* Bài làm dở nằm ở S.drafts[tt + id] = { cau, plays, ans, ow } (tt: "nghe-", "doc-"); chưa làm câu nào hoặc đã nộp thì xóa.
   Ghi lại thì đưa xuống cuối, để baiMo biết bài làm gần nhất */
function luuBai(tt, st) {
  const k = tt + st.id, o = sub.ow?.[`r-${st.id}-order`], co = S.drafts?.[k];
  const moi = !st.done && cauBai(st) ? { cau: st.cau || 0, plays: st.plays || 0, ans: { ...st.ans }, ...(o && { ow: { order: o.order, ans: o.ans } }) } : null;
  if (!moi && !co) return;
  S.drafts = S.drafts || {}; delete S.drafts[k]; if (moi) S.drafts[k] = moi;
  Store.save();
}
const laMa = (a, n) => Array.isArray(a) && new Set(a).size === a.length && a.every(v => Number.isInteger(v) && v >= 0 && v < n); // các mảnh khác nhau, trong khoảng 0..n-1
/* Kiểm bản lưu (cũng dùng cho file nhập, docSaoLuu): bỏ đáp án không hợp với câu hỏi, sai khung thì trả null */
function docBaiDo(x, bai) {
  if (!bai || !x?.ans || typeof x.ans !== "object") return null;
  const ans = {}, n = bai.qs.find(q => q.k === "order")?.s.length, so = v => Number.isInteger(v) && v >= 0 ? v : 0;
  bai.qs.forEach((q, i) => {
    const k = `${bai.id}-${i}`, a = x.ans[k];
    if (q.k === "tf" ? typeof a === "boolean" : q.k === "fill" ? typeof a === "string" : q.o && Number.isInteger(a) && a >= 0 && a < q.o.length) ans[k] = a;
  });
  const ow = n && laMa(x.ow?.order, n) && x.ow.order.length === n && laMa(x.ow.ans, n) ? { order: [...x.ow.order], ans: [...x.ow.ans] } : null;
  return { cau: so(x.cau), plays: so(x.plays), ans, ...(ow && { ow }) };
}
/* Lượt làm của một bài: mở lại bản lưu nếu có. Lượt mới thì bỏ câu sắp xếp cũ, kẻo lộ đáp án */
function moBai(tt, bai) {
  const { ow, ...cu } = docBaiDo(S.drafts?.[tt + bai.id], bai) || {}, k = `r-${bai.id}-order`;
  if (sub.ow) delete sub.ow[k];
  if (ow) (sub.ow ||= {})[k] = { ...ow, res: null, msg: "" };
  return { id: bai.id, ans: {}, done: false, plays: 0, score: 0, ...cu, moLai: "cau" in cu };
}
/* Bài đang chọn → bài đang mở → bài làm dở gần nhất → bài đầu */
function baiMo(list, tt, chon, dang) {
  const co = id => list.find(x => x.id === id), k = Object.keys(S.drafts || {}).filter(k => k.startsWith(tt) && co(k.slice(tt.length))).pop();
  return co(chon) || co(dang) || (k && co(k.slice(tt.length))) || list[0];
}
/* Báo bài làm dở của cấp khác (mở từ Lộ trình): trang chỉ hiện bài của cấp đang xem nên không tự thấy được */
function doCapKhac(tt) {
  const bai = BAI_LAM().find(x => x[3] === tt)?.[1];
  const lvs = Object.keys(S.drafts || {}).filter(k => k.startsWith(tt)).map(k => bai ? bai.find(x => tt + x.id === k)?.lv : +k.slice(tt.length));
  return [1, 2, 3, 4].filter(l => lvs.includes(l) && l !== lvXem() && l !== curLv()).map(l =>
    `<div class="row" style="margin-top:10px"><span class="small ink2">Bạn có bài HSK ${l} làm dở.</span><button class="btn sm ghost" data-mocap="${l}">Mở bài HSK ${l}</button></div>`).join("");
}
/* Tên các bài làm dở sẽ mất nếu đổi sang cấp l */
function baiDo(l) {
  const ra = [], n = cauDaLam();
  if (n && sub.mk.L !== l) ra.push(`đề thi thử HSK ${sub.mk.L} (${n}/${sub.mk.qs.length} câu)`);
  BAI_LAM().forEach(([ds, list, ten]) => Object.values(ds).forEach(st => {
    const bai = list.find(x => x.id === st.id), k = cauBai(st);
    if (!st.done && k && bai.lv !== l) ra.push(`${ten} “${bai.ten}” (${k}/${bai.qs.length} câu)`);
  }));
  return ra;
}
/* Mọi nút đổi cấp đi qua đây: còn bài làm dở thì hỏi trước */
function doiCap(l) {
  const ds = l === curLv() ? [] : baiDo(l);
  if (!ds.length) return setLevel(l);
  hoi({ ten: "Bỏ bài đang làm?", mo: `Bạn đang làm dở ${ds.join(", ")}. Đổi sang HSK ${l} thì phần đã làm sẽ mất.`, ok: "Bỏ bài, đổi cấp", huy: "Làm tiếp" }, () => {
    if (cauDaLam() && sub.mk.L !== l) delete S.drafts?.["thi-" + sub.mk.L];
    BAI_LAM().forEach(([ds, list, , tt]) => Object.keys(ds).forEach(id => { if (list.find(x => x.id === id).lv !== l) delete S.drafts?.[tt + id]; }));
    setLevel(l);
  });
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-setlv]"); if (b) return doiCap(+b.dataset.setlv);
  if (e.target.closest("[data-vecap]")) openRoute(route);
  const m = e.target.closest("[data-mocap]"); if (m) openRoute(route, +m.dataset.mocap);
});

