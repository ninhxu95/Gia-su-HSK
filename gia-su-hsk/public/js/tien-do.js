/* Trang Tiến độ và sổ lỗi. */

/* ============================================================
   TIẾN ĐỘ
   ============================================================ */
const SKILL_LIST = [["pinyin", "Pinyin"], ["vocab", "Từ vựng"], ["grammar", "Ngữ pháp"], ["writing", "Viết"], ["speaking", "Nói"], ["listening", "Nghe"], ["reading", "Đọc"]];
const MTYPE = { tone: ["Thanh điệu", "ty-tone"], char: ["Chữ Hán", "ty-char"], gram: ["Ngữ pháp", "ty-gram"] };

/* ---------- Sao lưu tiến độ: xuất / nhập file JSON, hoàn tác lần nhập ---------- */
const KEY_TRUOC_NHAP = KEY + "_truoc_nhap"; // tiến độ ngay trước lần nhập gần nhất
/* Gói bản sao của S: bỏ khóa và địa chỉ AI, cả khi khóa bị dán nhầm vào ô viết bài */
function goiTienDo(ngay) {
  const khoa = aiKey();
  return JSON.stringify({ app: "giasu-hsk", v: 1, ngay, data: S }, (k, v) =>
    k === "aiKey" || k === "aiUrl" ? undefined : typeof v === "string" && khoa.length > 15 ? v.replaceAll(khoa, "") : v);
}
/* Đọc file nhập (dữ liệu ngoài, không tin). Sai khung thì ném Error có câu báo; mục lẻ sai kiểu thì bỏ và đếm vào `bo`.
   Chỉ nhận trường liệt kê ở đây (nhiều chỗ in thẳng ngày, số vào innerHTML): thêm trường vào DEFAULT_STATE thì thêm vào đây. */
function docSaoLuu(text) {
  const laObj = x => !!x && typeof x === "object" && !Array.isArray(x), laChuoi = x => typeof x === "string";
  const laSo = (x, max = 1e9) => Number.isFinite(x) && x >= 0 && x <= max;
  const laNgay = x => laChuoi(x) && /^\d{4}-\d\d-\d\d$/.test(x) && !isNaN(Date.parse(x));
  const laHop = x => Number.isInteger(x) && laSo(x, INTERVALS.length - 1);
  const laTu = h => WORD[h]?.h === h; // loại cả "__proto__", "constructor"
  const laNhap = x => laObj(x) && Number.isInteger(x.step) && laSo(x.step, STEPS.length - 1) && laChuoi(x.para)
    && [x.ideas, x.sents].every(a => Array.isArray(a) && a.every(c => c === null || laChuoi(c))) // null: ý bỏ trống ở giữa
    && (x.fixed === undefined || laObj(x.fixed) && Object.values(x.fixed).every(laChuoi));
  const chon = (x, ks) => Object.fromEntries(ks.filter(k => x[k] !== undefined).map(k => [k, x[k]]));

  let f;
  try { f = JSON.parse(text); } catch (e) { throw Error("File bị hỏng hoặc không phải file JSON."); }
  if (!laObj(f) || f.app !== "giasu-hsk" || !laSo(f.v)) throw Error("Đây không phải file sao lưu của Gia Sư Của Em.");
  if (f.v > 1) throw Error("File này do bản app mới hơn xuất ra. Hãy tải lại trang để cập nhật app rồi nhập lại.");
  const d = f.data, moi = DEFAULT_STATE();
  if (!laObj(d)) throw Error("File sao lưu không có dữ liệu tiến độ.");
  for (const k of Object.keys(moi)) if (k !== "lastGreeting" && d[k] !== undefined && !(Array.isArray(moi[k]) ? Array.isArray(d[k]) : laObj(d[k])))
    throw Error(`File sao lưu bị hỏng ở phần "${k}".`);

  let bo = 0;
  const loc = (phan, nhan) => { // nhan trả undefined: mục sai, bỏ
    const vao = Object.entries(d[phan] || {}), ra = vao.map(([k, v]) => [k, nhan(k, v)]).filter(x => x[1] !== undefined);
    bo += vao.length - ra.length; moi[phan] = Object.fromEntries(ra);
  };
  loc("words", (h, w) => laTu(h) && laObj(w) && laHop(w.box) && laNgay(w.due) && laNgay(w.seen) && laSo(w.right) && laSo(w.wrong)
    ? chon(w, ["box", "due", "right", "wrong", "seen"]) : undefined);
  loc("extra", (h, x) => laTu(h) && laObj(x) && laObj(x.vd) && [x.vd.h, x.vd.p, x.vd.n, x.bo, x.meo].every(laChuoi) && Array.isArray(x.cum) && x.cum.every(laChuoi)
    ? { vd: chon(x.vd, ["h", "p", "n"]), cum: x.cum, bo: x.bo, meo: x.meo } : undefined);
  loc("days", (k, x) => laNgay(k) && laObj(x) && Object.values(x).every(n => laSo(n)) ? { min: 0, tone: 0, review: 0, newWords: 0, sentence: 0, ...x } : undefined);
  loc("drafts", (k, x) => /^(sp|tu|tranh)-/.test(k) ? (laChuoi(x) ? x : undefined) : /^thi-[1-4]$/.test(k) ? (moDe(x, +k[4]) ? chon(x, ["L", "cau", "ans", "qs"]) : undefined) : /^(nghe|doc)-/.test(k) ? docBaiDo(x, (k[0] === "n" ? LISTENING : READING).find(b => b.id === k.slice(k.indexOf("-") + 1))) || undefined : laNhap(x) ? chon(x, ["step", "ideas", "sents", "para", "fixed"]) : undefined);
  loc("done", (k, x) => laSo(x) ? x : undefined);
  loc("road", (k, x) => typeof x === "boolean" ? x : undefined);
  loc("net", (k, x) => isHan(k) && [...k].length === 1 && laObj(x) && laSo(x.t) && laSo(x.r, x.t) ? chon(x, ["r", "t"]) : undefined);
  loc("mock", (k, x) => /^[1-4]$/.test(k) && laSo(x, 100) ? x : undefined);

  const ms = d.mistakes || [];
  moi.mistakes = ms.filter(m => laObj(m) && Object.keys(MTYPE).includes(m.type) && Number.isFinite(m.id) && laChuoi(m.item) && !(m.item in {}) && laChuoi(m.detail) && laNgay(m.date)
    && (m.count === undefined || laSo(m.count)) && (m.fixed === undefined || typeof m.fixed === "boolean") && (m.box === undefined || laHop(m.box)) && (m.due === undefined || laNgay(m.due)))
    .slice(0, 300).map(m => chon(m, ["id", "type", "item", "detail", "date", "count", "fixed", "box", "due"]));
  bo += ms.length - moi.mistakes.length;

  const sk = d.skills || {}, st = d.settings || {}, sr = d.streak;
  for (const k of Object.keys(moi.skills)) if (sk[k] !== undefined) { if (laObj(sk[k]) && laSo(sk[k].r) && laSo(sk[k].t)) moi.skills[k] = chon(sk[k], ["r", "t"]); else bo++; }
  const CHO = { pinyin: [true, false], color: [true, false], rate: [0.6, 0.8, 1], theme: ["light", "dark"], level: [1, 2, 3, 4], dailyMin: [10, 15, 20], oViet: ["mi", "dien"], tayTrai: [true, false], butLong: [true, false] };
  for (const k of Object.keys(CHO)) if (st[k] !== undefined) { if (CHO[k].includes(st[k])) moi.settings[k] = st[k]; else bo++; }
  if (sr) { if ((sr.last === null || laNgay(sr.last)) && laSo(sr.count)) moi.streak = chon(sr, ["last", "count"]); else bo++; }
  if (Number.isInteger(d.lastGreeting) && d.lastGreeting >= 0) moi.lastGreeting = d.lastGreeting;
  return { ngay: laNgay(f.ngay) ? f.ngay : "", data: moi, bo };
}
/* Thay toàn bộ S, giữ khóa và địa chỉ AI của máy. Ghi ngay vì Store.save hoãn 250ms và nuốt lỗi; không ghi được thì ném lỗi, S giữ nguyên.
   Gán S luôn: lỡ còn Store.save nào chạy trước khi trang tải lại thì cũng ghi bản mới. */
function thayTienDo(data) {
  const moi = mergeState(data);
  moi.settings.aiKey = S.settings.aiKey; moi.settings.aiUrl = S.settings.aiUrl;
  localStorage.setItem(KEY, JSON.stringify(moi));
  clearTimeout(Store._t); S = moi;
}
const LOI_GHI = "Trình duyệt hết chỗ hoặc chặn lưu trữ, nên chưa thay đổi gì. Tiến độ hiện tại vẫn nguyên.";
/* Hai hàm dưới trả câu báo lỗi, hoặc "" nếu xong */
function nhapTienDo(data) {
  let cu;
  try {
    cu = localStorage.getItem(KEY_TRUOC_NHAP);
    localStorage.setItem(KEY_TRUOC_NHAP, goiTienDo(new Date().toISOString())); // không lưu được bản hiện tại thì không nhập
    thayTienDo(data);
    return "";
  } catch (e) {
    try { if (cu) localStorage.setItem(KEY_TRUOC_NHAP, cu); else if (cu === null) localStorage.removeItem(KEY_TRUOC_NHAP); } catch (e2) {}
    return LOI_GHI;
  }
}
function banTruocNhap() {
  try { const t = JSON.parse(localStorage.getItem(KEY_TRUOC_NHAP)); return t?.data ? t : null; } catch (e) { return null; }
}
function hoanTacNhap() {
  const t = banTruocNhap(); if (!t) return "Không còn bản lưu để hoàn tác.";
  try { thayTienDo(t.data); localStorage.removeItem(KEY_TRUOC_NHAP); return ""; } catch (e) { return LOI_GHI; }
}
const tomTatTienDo = s => [Object.keys(s.words).length, Object.values(s.words).filter(w => w.box >= MASTER_BOX).length,
  s.mistakes.filter(m => !m.fixed).length, Object.values(s.days).reduce((a, d) => a + (d.min || 0), 0)];
function saoLuuHTML() {
  const { file, loi, hoi } = sub.saoLuu || {}, truoc = banTruocNhap();
  const a = file && tomTatTienDo(file.data), b = tomTatTienDo(S);
  return `<div class="card" style="margin-top:18px"><h3>Sao lưu tiến độ</h3>
    <div class="small muted" style="margin:4px 0 12px">Tiến độ chỉ nằm trong trình duyệt của máy này. Xuất file để cất giữ hoặc chuyển sang máy khác. File không chứa khóa gia sư AI.</div>
    <button class="btn sm seal" data-xuat>Xuất file sao lưu</button>
    <div class="info-block"><label class="small" for="slFile" style="display:block;margin-bottom:8px">Nhập từ file sao lưu (.json)</label>
      <input type="file" id="slFile" accept=".json,application/json" style="width:100%;border-width:1.5px;border-style:solid;border-radius:14px;padding:10px 12px"></div>
    ${loi ? `<div class="ai-box err small" role="alert">${esc(loi)}</div>` : ""}
    ${file ? `<div class="ai-box" id="slXem" tabindex="-1"><b>File xuất ngày ${file.ngay ? file.ngay.split("-").reverse().join("/") : "không rõ"}</b>
      <table class="dtable"><thead><tr><th></th><th>Trong file</th><th>Máy này</th></tr></thead>
        <tbody>${["Từ đã học", "Từ đã thuộc", "Lỗi trong sổ", "Tổng phút học"].map((t, i) => `<tr><td>${t}</td><td>${a[i]}</td><td>${b[i]}</td></tr>`).join("")}</tbody></table>
      ${file.bo ? `<div class="small bad-t" style="margin-top:8px">${file.bo} mục trong file bị sai định dạng hoặc quá giới hạn, sẽ bỏ qua.</div>` : ""}
      <div class="small ink2" style="margin:10px 0">Tiến độ trên máy này sẽ được thay toàn bộ, không trộn. App tự lưu lại bản hiện tại để bạn hoàn tác được${truoc ? ", thay cho bản lưu của lần nhập trước" : ""}. Khóa gia sư AI giữ nguyên.</div>
      <div class="row"><button class="btn sm seal" data-nhap>Thay tiến độ hiện tại</button><button class="btn sm ghost" data-nhaphuy>Hủy</button></div></div>` : ""}
    ${truoc ? `<div class="info-block"><div class="small ink2" style="margin-bottom:8px">Đã nhập file lúc ${esc(new Date(truoc.ngay).toLocaleString("vi-VN"))}. Hoàn tác sẽ đưa tiến độ về đúng lúc trước khi nhập; <b>những gì học sau khi nhập sẽ mất</b>.</div>
      <div class="row">${hoi ? `<button class="btn sm ghost" data-httthoi>Thôi, giữ nguyên</button><button class="btn sm seal" data-httchac>Bấm lần nữa để hoàn tác</button>` : `<button class="btn sm ghost" data-htt>Hoàn tác lần nhập</button>`}</div></div>` : ""}
  </div>`;
}
function saoLuuAfter(v) {
  const bam = (s, f) => { const b = v.querySelector(s); if (b) b.onclick = f; };
  const ve = (x, focus) => { sub.saoLuu = x; if (route !== "progress") return; render(); $(focus)?.focus(); };
  const xong = (loi, focus) => {
    if (loi) return ve({ loi }, focus);
    v.innerHTML = ""; // gỡ nút ngay: bấm đúp mà nhập hai lần thì bản lưu bị đè bằng tiến độ mới
    location.reload(); // để không sót hàng đợi ôn, phiên học, thẻ từ cũ trong bộ nhớ
  };
  bam("[data-xuat]", () => {
    const a = document.createElement("a"), ngay = todayStr();
    a.href = URL.createObjectURL(new Blob([goiTienDo(ngay)], { type: "application/json" })); a.download = `giasu-hsk-${ngay}.json`;
    a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  });
  v.querySelector("#slFile").onchange = async e => {
    const f = e.target.files[0]; if (!f) return;
    try {
      if (f.size > 5e6) throw Error("File quá lớn (trên 5 MB), không phải file sao lưu của app.");
      const text = await f.text().catch(() => { throw Error("Không đọc được file này."); });
      ve({ file: docSaoLuu(text) }, "#slXem");
    } catch (er) { ve({ loi: er.message }, "#slFile"); }
  };
  bam("[data-nhap]", () => xong(nhapTienDo(sub.saoLuu.file.data), "#slFile"));
  bam("[data-nhaphuy]", () => ve(null, "#slFile"));
  bam("[data-htt]", () => ve({ hoi: true }, "[data-httthoi]"));
  bam("[data-httthoi]", () => ve(null, "[data-htt]"));
  bam("[data-httchac]", () => xong(hoanTacNhap(), "[data-htt]"));
}

/* ---------- Gỡ thẻ cao hơn cấp đang học khỏi lịch ôn ----------
   App không tự gỡ. Trước khi gỡ lưu cả bản hiện tại (kèm go: các từ đã gỡ); hoàn tác chỉ trả lại thẻ và lỗi đã gỡ, không đụng phần học sau đó */
const KEY_TRUOC_GO = KEY + "_truoc_go";
const theTrenCap = () => ALL_WORDS.filter(w => S.words[w.h] && w.l > curLv()).sort((a, b) => !!S.words[a.h].right - !!S.words[b.h].right); // chưa nhớ lần nào đứng trước
const laLoiQuen = (m, ds) => m.type === "char" && ds.includes(m.item) && m.detail.startsWith("Quên chữ ");
function banTruocGo() {
  try { const t = JSON.parse(localStorage.getItem(KEY_TRUOC_GO)); return t?.data?.words && Array.isArray(t.go) ? t : null; } catch (e) { return null; }
}
function goThe(ds) { // trả câu báo lỗi, hoặc "" nếu xong
  try { localStorage.setItem(KEY_TRUOC_GO, JSON.stringify({ ...JSON.parse(goiTienDo(new Date().toISOString())), go: ds })); } catch (e) { return LOI_GHI; }
  boHoanTac(); // bản chụp của lần chấm vừa rồi còn giữ các lỗi sắp gỡ
  ds.forEach(h => delete S.words[h]);
  S.mistakes = S.mistakes.filter(m => !laLoiQuen(m, ds));
  delete sub.rv; delete sub.fc; Store.save(); // hàng đợi ôn đang dở có thể còn thẻ vừa gỡ
  return "";
}
function hoanTacGo() {
  const t = banTruocGo(); if (!t) return;
  const ds = t.go.filter(h => t.data.words[h] && !S.words[h]), co = new Set(S.mistakes.map(m => m.id)); // từ đã học lại thì giữ bản mới
  ds.forEach(h => S.words[h] = t.data.words[h]);
  S.mistakes = [...S.mistakes, ...t.data.mistakes.filter(m => laLoiQuen(m, ds) && !co.has(m.id))];
  delete sub.rv; localStorage.removeItem(KEY_TRUOC_GO); Store.save();
}
function goTheHTML() {
  const ds = theTrenCap(), truoc = banTruocGo(), { chon, loi } = sub.goThe || {};
  if (!ds.length && !truoc) return "";
  return `<div class="card" style="margin-top:18px" id="goThe"><h3>Thẻ cao hơn cấp đang học</h3>
    ${ds.length ? `<div class="small muted" style="margin:4px 0 12px">Lịch ôn có ${ds.length} thẻ khó hơn HSK ${curLv()}. Gỡ thẻ thì từ đó trở về “chưa học”, bạn gặp lại khi lên cấp.</div>` : ""}
    ${loi ? `<div class="ai-box err small" role="alert" style="margin-bottom:12px">${esc(loi)}</div>` : ""}
    ${!ds.length ? "" : !chon ? `<button class="btn sm seal" data-gomo>Xem và gỡ thẻ</button>` : `
      <div class="small ink2">Đã chọn sẵn các thẻ mới chỉ bấm “Quên”. Bạn tự chọn thêm hoặc bỏ bớt.</div>
      <div class="go-ds" role="group" aria-label="Thẻ cao hơn cấp đang học">${ds.map(w => { const n = S.words[w.h].right;
        return `<label><input type="checkbox" data-gochon="${w.h}" ${chon.has(w.h) ? "checked" : ""}><span><b class="zh">${w.h}</b> ${esc(flatPy(w.p))} · ${esc(w.n)} <span class="small muted">HSK ${w.l} · ${n ? `đã nhớ ${n} lần` : "mới chỉ bấm Quên"}</span></span></label>`; }).join("")}</div>
      <div class="row"><button class="btn sm seal" data-gogo ${chon.size ? "" : "disabled"}>Gỡ ${chon.size} thẻ</button><button class="btn sm ghost" data-gothoi>Thôi</button></div>`}
    ${truoc ? `<div class="info-block row"><span class="small ink2" style="flex:1;min-width:180px">Đã gỡ ${truoc.go.length} thẻ lúc ${esc(new Date(truoc.ngay).toLocaleString("vi-VN"))}.</span><button class="btn sm ghost" data-gohoan>Hoàn tác</button></div>` : ""}
  </div>`;
}
function goTheAfter(v) {
  const bam = (s, f) => { const b = v.querySelector(s); if (b) b.onclick = f; };
  const ve = (x, focus) => { sub.goThe = x; render(); $(focus)?.focus({ preventScroll: true }); };
  bam("[data-gomo]", () => ve({ chon: new Set(theTrenCap().filter(w => !S.words[w.h].right).map(w => w.h)) }, "[data-gochon]"));
  bam("[data-gothoi]", () => ve(null, "[data-gomo]"));
  v.querySelectorAll("[data-gochon]").forEach(o => o.onchange = () => {
    const c = sub.goThe.chon, b = v.querySelector("[data-gogo]");
    if (o.checked) c.add(o.dataset.gochon); else c.delete(o.dataset.gochon);
    b.textContent = `Gỡ ${c.size} thẻ`; b.disabled = !c.size;
  });
  bam("[data-gogo]", () => {
    const ds = theTrenCap().map(w => w.h).filter(h => sub.goThe.chon.has(h)); if (!ds.length) return; // đổi cấp giữa chừng thì chỉ gỡ thẻ còn trên cấp
    const loi = goThe(ds); if (loi) return ve({ ...sub.goThe, loi }, "[data-gogo]");
    ve(null, "[data-gohoan]"); toast(`Đã gỡ ${ds.length} thẻ khỏi lịch ôn. Bấm Hoàn tác nếu muốn lấy lại.`);
  });
  bam("[data-gohoan]", () => { hoanTacGo(); ve(null, "[data-gomo]"); toast("Đã trả lại các thẻ vừa gỡ."); });
}

VIEWS.progress = () => {
  const mastered = Object.keys(S.words).filter(isMastered).length;
  const totalMin = Object.values(S.days).reduce((a, d) => a + (d.min || 0), 0);
  const studyDays = Object.values(S.days).filter(d => d.min + d.tone + d.review + d.newWords + d.sentence > 0).length;

  const skills = SKILL_LIST.map(([k, n]) => {
    const s = S.skills[k], pct = s.t ? Math.round(s.r / s.t * 100) : 0;
    const locked = !s.t;
    return `<div class="hbar-row ${locked ? "locked" : ""}" title="${n}: đúng ${s.r}/${s.t} lượt">
      <span>${n}</span><div class="hbar-track">${s.t ? `<i style="width:${pct}%;background:var(--series-1)"></i>` : ""}</div>
      <span class="v">${s.t ? pct + "%" : "—"}</span></div>`;
  }).join("");

  const levels = [1, 2, 3, 4].map(l => {
    const ws = ALL_WORDS.filter(w => w.l === l), m = ws.filter(w => isMastered(w.h)).length, lr = ws.filter(w => S.words[w.h] && !isMastered(w.h)).length;
    const tot = Math.max(ws.length, 1);
    return `<div class="hbar-row" title="HSK ${l}: ${m} đã thuộc, ${lr} đang học, ${ws.length} từ trong bộ mẫu">
      <span>HSK ${l}</span><div class="hbar-track">
        ${m ? `<i style="width:${m / tot * 100}%;background:var(--series-1);border-radius:4px 0 0 4px"></i>` : ""}
        ${lr ? `<i style="width:${lr / tot * 100}%;background:var(--series-1b)"></i>` : ""}</div>
      <span class="v">${m}/${ws.length}</span></div>`;
  }).join("");

  const days7 = [...Array(7)].map((_, i) => { const dt = addDays(i - 6); return { dt, d: S.days[todayStr(dt)] || { min: 0 } }; });
  const maxMin = Math.max(40, ...days7.map(x => x.d.min));
  const cols = days7.map(({ dt, d }) => `<div class="col"><span class="tip">${dt.toLocaleDateString("vi-VN", { weekday: "short", day: "numeric", month: "numeric" })}: ${d.min} phút</span><i style="height:${d.min / maxMin * 100}%"></i></div>`).join("");

  const filt = sub.mfilt || "all", lim = sub.mlimit || PAGE;
  const ms = S.mistakes.filter(m => !m.fixed && (filt === "all" || m.type === filt));
  const counts = Object.fromEntries(Object.keys(MTYPE).map(k => [k, S.mistakes.filter(m => !m.fixed && m.type === k).length]));

  return `
  <div class="grid g4">
    <div class="card"><p class="eyebrow">Đã thuộc</p><div class="stat-n">${mastered}</div><div class="small muted">/ ${GOAL_WORDS} từ HSK 4</div></div>
    <div class="card"><p class="eyebrow">Đang học</p><div class="stat-n">${Object.keys(S.words).length - mastered}</div><div class="small muted">từ trong vòng ôn</div></div>
    <div class="card"><p class="eyebrow">Chuỗi</p><div class="stat-n streak-n">${streakNow()}</div><div class="small muted">ngày liên tiếp · ${studyDays} ngày đã học</div></div>
    <div class="card"><p class="eyebrow">Thời gian</p><div class="stat-n">${totalMin}</div><div class="small muted">phút tổng cộng</div></div>
  </div>
  <div class="grid g2" style="margin-top:18px">
    <div class="card"><h3>Độ chính xác theo kỹ năng</h3><div class="small muted" style="margin-bottom:8px">Tỉ lệ trả lời đúng. Kỹ năng ghi “—” là chưa luyện lần nào.</div><div class="viz">${skills}</div></div>
    <div class="card"><h3>Số từ đã thuộc theo cấp HSK</h3><div class="small muted" style="margin-bottom:8px">Theo danh sách HSK 2.0 chính thức (${ALL_WORDS.length} từ)</div>
      <div class="legend"><span><i style="background:var(--series-1)"></i>Đã thuộc</span><span><i style="background:var(--series-1b)"></i>Đang học</span></div>
      <div class="viz">${levels}</div></div>
  </div>
  <div class="card" style="margin-top:18px"><div class="row"><h3>Thời gian học 7 ngày qua</h3><span class="spacer"></span><span class="small muted">phút / ngày</span></div>
    <div class="viz" style="margin-top:22px"><div class="cols">${cols}
      <div class="target-line" style="bottom:${S.settings.dailyMin / maxMin * 100}%"><span>mục tiêu ${S.settings.dailyMin}′</span></div></div>
    <div class="col-labels">${days7.map(({ dt }) => `<span>${["CN", "T2", "T3", "T4", "T5", "T6", "T7"][dt.getDay()]}</span>`).join("")}</div></div>
  </div>
  <h2 class="sec">Sổ lỗi hay mắc</h2>
  <div class="card">
    <div class="row">
      <div class="seg"><button data-mf="all" class="${filt === "all" ? "on" : ""}">Tất cả</button>
        ${Object.entries(MTYPE).map(([k, [n]]) => `<button data-mf="${k}" class="${filt === k ? "on" : ""}">${n} (${counts[k]})</button>`).join("")}</div>
      <span class="spacer"></span>
      <button class="btn sm seal" data-revmist>Ôn chữ hay quên</button>
      <button class="btn sm ghost" data-revtone>Luyện lại thanh sai</button>
    </div>
    <div style="margin-top:10px">${ms.length ? ms.slice(0, lim).map(m => `
      <div class="mist"><span class="ty ${MTYPE[m.type][1]}">${MTYPE[m.type][0]}</span>
        <div style="flex:1;min-width:0"><b class="zh" style="font-size:17px">${esc(m.item)}</b> ${m.count > 1 ? `<span class="pill due">×${m.count}</span>` : ""}
          <div class="small ink2">${esc(m.detail)}</div><div class="small muted">${m.date}</div></div>
        ${[...m.item].some(isHan) && m.item.length <= 4 ? speakBtn(m.item) : ""}
        ${WORD[m.item] ? `<button class="btn sm ghost" data-openw="${esc(m.item)}">Xem</button>` : ""}
        <button class="btn sm ghost" data-fix="${m.id}" title="Đánh dấu đã nhớ">✓ Đã nhớ</button></div>`).join("") :
      `<div class="empty">Chưa có lỗi nào ở mục này. Lỗi khi luyện thanh, ôn flashcard hoặc đặt câu sẽ tự động vào đây.</div>`}</div>
    ${ms.length > lim ? `<div style="text-align:center;margin-top:16px"><button class="btn ghost" data-mmore>Xem thêm ${Math.min(PAGE, ms.length - lim)} lỗi (còn ${ms.length - lim})</button></div>` : ""}
  </div>
  ${goTheHTML()}
  ${saoLuuHTML()}
  <div class="row" style="margin-top:18px"><span class="spacer"></span><button class="btn sm ghost" data-reset>Xóa toàn bộ tiến độ</button></div>`;
};
VIEWS.progress_after = v => {
  saoLuuAfter(v); goTheAfter(v);
  v.querySelectorAll("[data-mf]").forEach(b => b.onclick = () => { sub.mfilt = b.dataset.mf; sub.mlimit = PAGE; render(); });
  const mm = v.querySelector("[data-mmore]"); if (mm) mm.onclick = () => { sub.mlimit = (sub.mlimit || PAGE) + PAGE; render(); };
  v.querySelectorAll("[data-fix]").forEach(b => b.onclick = () => { const m = S.mistakes.find(x => String(x.id) === b.dataset.fix); if (!m) return; coHoanTac(`Đã nhớ: ${m.item}`, "", () => { m.fixed = true; Store.save(); }); render(); });
  v.querySelectorAll("[data-openw]").forEach(b => b.onclick = () => openWord(b.dataset.openw));
  v.querySelector("[data-revmist]").onclick = () => startFlash("mistakes");
  v.querySelector("[data-revtone]").onclick = () => { sub.quiz = { mode: "four", n: 0, ok: 0 }; go("pinyin", { ptab: "quiz" }); };
  v.querySelector("[data-reset]").onclick = () => { if (confirm("Xóa toàn bộ tiến độ, từ đã học và sổ lỗi? Không hoàn tác được.")) { boHoanTac(); const st = S.settings; S = DEFAULT_STATE(); S.settings = st; sub = {}; Store.save(); render(); localStorage.removeItem(KEY_TRUOC_GO); } };
};

