/* Tab "Luyện nét" của trang Viết: xem thứ tự nét, tô, viết nhớ. viet.js gọi netHTML() và netAfter(). */

/* ============================================================
   DỮ LIỆU: cấp của chữ, cách đọc, từ ví dụ, danh sách luyện (phần tính thuần, thử ở tools/kiem-tra-net.mjs)
   ============================================================ */
const CHU_LV = {};
ALL_WORDS.forEach(w => [...w.h].filter(isHan).forEach(c => CHU_LV[c] ??= w.l)); // ALL_WORDS xếp theo cấp: lần gặp đầu là cấp thấp nhất
const AM_CHU = {};
AM_CHU_RAW.trim().split("\n").forEach(line => { const [c, p, hv] = line.split("|").map(s => s.trim()); (AM_CHU[c] ||= []).push({ p, hv }); });

/* Mọi cách đọc của chữ [{p, hv}], âm của từ đơn đứng trước */
const cachDoc = x => [...(WORD[x] ? [{ p: WORD[x].p, hv: WORD[x].hv }] : []), ...(AM_CHU[x] || [])];
/* Từ cấp thấp nhất chứa chữ x mà ở đó x đọc đúng âm p; không có thì mới nhận từ đọc nhẹ của âm đó (桌子 cho zǐ) */
function viDu(x, p) {
  const tim = khop => ALL_WORDS.find(w => {
    const cs = [...w.h].filter(isHan), ss = syllables(w.p);
    return cs.length > 1 && cs.length === ss.length && cs.some((c, i) => c === x && khop(ss[i], p.toLowerCase()));
  });
  return tim((a, b) => a === b) || tim((a, b) => !toneOf(a) && sameSyl(a, b));
}
const nguongSai = soNet => Math.max(3, Math.ceil(soNet * 3 / 10));
const chuSoLoi = ds => ds.filter(m => m.type === "char" && !m.fixed && [...m.item].every(isHan)).flatMap(m => [...m.item]);
/* Chữ trong sổ lỗi (cấp ≤ lv) → chữ của cấp chưa viết nhớ → chữ đã viết */
function xepChu(lv, soLoi, daViet, co) {
  const cap = Object.keys(CHU_LV).filter(c => CHU_LV[c] === lv);
  return [...new Set([...chuSoLoi(soLoi).filter(c => CHU_LV[c] <= lv), ...cap.filter(c => !daViet[c]), ...cap.filter(c => daViet[c])])].filter(co);
}

/* ============================================================
   TẢI LƯỜI: thư viện + dữ liệu nét (~2,6MB) chỉ tải khi mở tab
   ============================================================ */
let netDangTai = false, netLoi = false;
/* Không tin onload: mất mạng mà chưa có bản lưu thì sw.js trả index.html, thẻ script vẫn báo onload */
const coThuVien = () => typeof HanziWriter !== "undefined", coNetChu = () => typeof NET_CHU !== "undefined";
const taiScript = src => new Promise(xong => {
  const s = document.createElement("script"); s.src = src;
  s.onload = s.onerror = () => { s.remove(); xong(); };
  document.head.appendChild(s);
});
async function taiNet() {
  if (netDangTai) return;
  netDangTai = true;
  // chỉ tải phần còn thiếu: nạp lại file đã chạy thì const NET_CHU báo trùng
  await Promise.all([coThuVien() || taiScript("/js/vendor/hanzi-writer.min.js"), coNetChu() || taiScript("/data/net-chu.js")]);
  netDangTai = false; netLoi = !(coThuVien() && coNetChu());
  if (route === "writing" && writingCtx().tab === "net") render();
}

/* ============================================================
   GIAO DIỆN. sub.net = { ds, x, muc, luot, ghi, but }: luot = bài viết dở theo "mức+chữ", ghi = chữ đã chấm lượt này
   ============================================================ */
const NET_MUC = [["xem", "Xem"], ["to", "Tô"], ["nho", "Viết nhớ"]];
const tenNet = (x, i) => TEN_NET[NET_CHU[x].t[i]] || ["", ""];
/* Bài đang viết: net = các nét đúng (điểm 0..1), sai = tổng số lần sai, saiNet = số lần sai từng nét */
const baiNet = () => { const n = sub.net; return n.luot[n.muc + n.x] ||= { net: [], sai: 0, saiNet: {}, xong: false, tin: "" }; };

/* Vào tab là một lượt mới: xếp lại danh sách, cho chấm lại; bài viết dở và số lần sai của nó được giữ */
function vaoNet() {
  const cu = sub.net || { luot: {}, ghi: {} }, ds = xepChu(curLv(), S.mistakes, S.net, c => c in NET_CHU);
  sub.net = { muc: cu.muc || "xem", ds, x: ds.includes(cu.x) && !(cu.x in cu.ghi) ? cu.x : ds[0], ghi: {}, but: false,
    luot: Object.fromEntries(Object.entries(cu.luot).filter(([, b]) => !b.xong)) };
}
/* an: mức Viết nhớ chưa xong, không được để lộ chữ */
function thongTinNet(x, an) {
  const che = s => an ? s.replaceAll(x, "＿") : s, d = NET_CHU[x], bo = BO_THU[d.b];
  return `<div class="card net-tt">
    ${an ? "" : `<div class="row"><span class="zh" style="font-size:34px;line-height:1.2">${x}</span><span class="small muted">${d.strokes.length} nét</span></div>`}
    ${cachDoc(x).map((c, i) => { const w = viDu(x, c.p), n = i === 0 && WORD[x]?.n; return `<div style="margin-top:6px">
      <div class="row">${pyHTML(c.p)}${!an && c.hv ? `<span class="pill hsk">Hán Việt: ${esc(c.hv)}</span>` : ""}
        <button class="speak" data-netnghe="${i}" title="Nghe" aria-label="Nghe ${esc(c.p)}">${SPK}</button>${n ? `<span>${esc(che(n))}</span>` : ""}</div>
      ${w ? `<div class="small ink2">Ví dụ: <span class="zh">${esc(che(w.h))}</span> (${esc(w.p)}) — ${esc(che(w.n))}</div>` : ""}</div>`; }).join("")}
    ${an || !bo ? "" : `<div class="small" style="margin-top:8px">Bộ thủ: <span class="zh">${bo[0]}</span> <b>${bo[1]}</b> (${bo[2]})${d.radStrokes ? " · nét màu hồng trong ô mẫu" : ""}</div>`}</div>`;
}
function netHTML() {
  if (!coThuVien() || !coNetChu()) return `<div class="card net-cho" role="status">${netLoi
    ? `<div>Chưa tải được dữ liệu nét chữ. Hãy kiểm tra mạng rồi thử lại.</div><button class="btn seal" data-netthu>Thử lại</button>`
    : `<div class="net-quay"></div><div>Đang tải dữ liệu nét chữ (khoảng 2,6MB, chỉ tải lần đầu)…</div>`}</div>`;
  if (!sub.net || !$(".net")) vaoNet();
  const { ds, x, muc } = sub.net, st = S.settings, xem = muc === "xem", b = !xem && baiNet(), an = muc === "nho" && !b.xong;
  const loi = new Set(chuSoLoi(S.mistakes)), bat = on => `class="chip-btn ${on ? "on" : ""}" aria-pressed="${!!on}"`;
  const cot = (vai, nhan, them = "", rong = "") => `<div class="net-cot" ${rong}><div class="small muted">${nhan}</div><div class="net-o" data-o="${st.oViet}" data-vai="${vai}">${them}</div></div>`;
  return `<div class="net${st.tayTrai ? " trai" : ""}">
    <div class="row"><div class="seg">${NET_MUC.map(([k, t]) => `<button data-netmuc="${k}" class="${k === muc ? "on" : ""}" aria-pressed="${k === muc}">${t}</button>`).join("")}</div><span class="spacer"></span>
      <div class="seg">${[["mi", "米", "Ô có đường chéo"], ["dien", "田", "Ô chữ thập"]].map(([k, t, n]) => `<button data-neto="${k}" class="${k === st.oViet ? "on" : ""}" aria-pressed="${k === st.oViet}" aria-label="${n}" title="${n}">${an && t === x ? "＿" : t}</button>`).join("")}</div>
      <button data-netcai="tayTrai" ${bat(st.tayTrai)}>Tay trái</button><button data-netcai="butLong" ${bat(st.butLong)}>Bút lông</button></div>
    ${thongTinNet(x, an)}
    <div class="net-khung">
      ${cot("mau", an ? "Mẫu (viết xong sẽ hiện)" : "Mẫu", "", xem ? `style="max-width:min(480px,calc(100dvh - 230px))"` : an ? "data-trong" : "")}
      ${xem ? "" : cot(muc, "Ô viết", `<canvas class="net-muc" role="img" aria-label="Ô viết tay"></canvas>`)}
      <div class="net-nut">${xem
        ? `<button class="btn sm ghost" data-netchay>▶ Chạy lại</button><button class="btn sm ghost" data-netbuoc="-1">‹ Nét trước</button><button class="btn sm ghost" data-netbuoc="1">Nét sau ›</button>`
        : `<button class="btn sm ghost" data-nethoan>↶ Hoàn tác nét</button><button class="btn sm ghost" data-netxoa>${b.xong ? "Viết lại" : "Xóa"}</button>`}
        <button class="btn sm seal" data-nettiep>Chữ sau →</button></div>
    </div>
    ${xem ? "" : `<div id="netTin" aria-live="polite" style="min-height:1.5em;text-align:center"></div>`}
    ${an ? "" : `<ol class="net-ten">${NET_CHU[x].strokes.map((_, i) => `<li><span class="zh">${tenNet(x, i)[0]}</span> ${tenNet(x, i)[1]}</li>`).join("")}</ol>`}
    <div class="small muted">Chọn chữ (HSK ${curLv()}): chữ trong sổ lỗi đứng đầu, rồi đến chữ chưa viết nhớ.</div>
    <div class="net-ds">${ds.map((c, i) => { const day = c === x, che = day && an;
      return `<button class="net-chu${day ? " on" : ""}${loi.has(c) ? " loi" : S.net[c]?.r ? " xong" : ""}" data-netchon="${i}" ${day ? 'aria-current="true"' : ""} ${che ? 'aria-label="Chữ đang viết"' : ""}>${che ? "＿" : c}</button>`; }).join("")}</div></div>`;
}

/* ============================================================
   HANZI WRITER: mỗi vai (mau, to, nho) một writer dùng lại suốt phiên, chuyển <div> của nó sang khung mới sau mỗi lần vẽ.
   Tạo writer mới cho từng chữ sẽ dồn listener trên document vì thư viện không gỡ.
   ============================================================ */
const NET_TRONG = "rgba(0,0,0,0)";
const MAU_NET = { // Viết nhớ: nét của thư viện trong suốt, trên ô chỉ còn nét tay
  mau: { strokeColor: "--ink", radicalColor: "--seal", outlineColor: "--line" },
  to: { strokeColor: "--jade", radicalColor: "--jade", outlineColor: "--series-1b", highlightColor: "--gold" },
  nho: { strokeColor: "", radicalColor: "", highlightColor: "--gold" }
};
const mauCSS = ten => ten ? getComputedStyle(document.documentElement).getPropertyValue(ten).trim() : NET_TRONG;
const netMay = {}; // vai → { el, w, chu, co }
let netCanvas = null, netRO = null, netMO = null;

function ganMay(o, x) {
  const vai = o.dataset.vai;
  let m = netMay[vai];
  if (!m) {
    const el = document.createElement("div"); el.className = "net-hw"; el.setAttribute("aria-hidden", "true");
    m = netMay[vai] = { el, w: new HanziWriter(el, { width: 1, height: 1, padding: 0, charDataLoader: c => NET_CHU[c], drawingColor: NET_TRONG,
      showCharacter: false, showOutline: vai !== "nho", strokeFadeDuration: 0, drawingFadeDuration: 0, highlightOnComplete: false, showHintAfterMisses: false }) };
  }
  o.prepend(m.el);
  toMau(vai); doiCo(o);
  if (m.chu !== x) { m.chu = x; m.w.setCharacter(x); } else m.w.cancelQuiz();
  return m.w;
}
const toMau = vai => Object.entries(MAU_NET[vai]).forEach(([k, ten]) => netMay[vai].w.updateColor(k, mauCSS(ten), { duration: 0 }));
function doiCo(o) {
  const co = o.clientWidth, m = netMay[o.dataset.vai];
  if (!co) return; // khung đã bị gỡ
  if (m.co !== co) { m.co = co; m.w.updateDimensions({ width: co, height: co, padding: co * 0.06 }); }
  const px = Math.round(co * devicePixelRatio);
  if (o.contains(netCanvas) && (netCanvas.width !== px || netCanvas.height !== px)) { netCanvas.width = netCanvas.height = px; veMuc(); }
}

/* ---------- Mức Xem ---------- */
let netLuotXem = 0, netBuoc = 0;
function noiNet(i) {
  document.querySelectorAll(".net-ten li").forEach((li, k) => { li.classList.toggle("on", k === i); k === i ? li.setAttribute("aria-current", "step") : li.removeAttribute("aria-current"); });
}
async function veBuoc(i, tiep) {
  const luot = ++netLuotXem, { w, el, chu } = netMay.mau;
  netBuoc = i; noiNet(i);
  await w.quiz({ quizStartStrokeNum: i }); // mượn quiz để hiện trọn các nét trước i, kể cả nét bị cắt ngang khi đang chạy
  await w.animateStroke(i);
  if (!tiep || luot !== netLuotXem) return;
  await new Promise(r => setTimeout(r, 300));
  if (luot !== netLuotXem || !el.isConnected) return;
  if (i + 1 < NET_CHU[chu].strokes.length) veBuoc(i + 1, true); else noiNet(-1);
}

/* ============================================================
   NÉT BÚT: canvas phủ trên svg, chỉ dùng Pointer Events. Điểm lưu theo 0..1 để vẽ lại khi xoay màn hình.
   Nhấc bút mới phát lại cả nét cho thư viện, nên bỏ được nét dở (lòng bàn tay, pointercancel) mà không bị chấm.
   ============================================================ */
let netDang = null, netMo = [], netRaf = 0, netKQ = null; // nét đang vẽ, các nét đang mờ dần, kết quả chấm nét vừa phát
const MO_MS = 450;

/* Cả nét là một hình kín tô một lần: vẽ từng đoạn thì chỗ nối bị đậm khi đang mờ */
function veNet(pts, mau, alpha = 1, dx = 0) {
  const ctx = netCanvas.getContext("2d"), co = netCanvas.width, longBut = S.settings.butLong, hinh = new Path2D();
  const diem = pts.map(p => ({ x: p.x * co + dx, y: p.y * co, r: co * (longBut ? 0.024 * p.w : 0.012) }));
  diem.forEach((b, i) => {
    hinh.moveTo(b.x + b.r, b.y); hinh.arc(b.x, b.y, b.r, 0, 2 * Math.PI);
    const a = diem[i - 1]; if (!a) return;
    const l = Math.hypot(b.x - a.x, b.y - a.y) || 1, nx = (b.y - a.y) / l, ny = (a.x - b.x) / l; // cùng chiều với arc, không thì chỗ chồng bị rỗng
    hinh.moveTo(a.x + nx * a.r, a.y + ny * a.r); hinh.lineTo(b.x + nx * b.r, b.y + ny * b.r);
    hinh.lineTo(b.x - nx * b.r, b.y - ny * b.r); hinh.lineTo(a.x - nx * a.r, a.y - ny * a.r); hinh.closePath();
  });
  ctx.globalAlpha = alpha; ctx.fillStyle = mauCSS(mau); ctx.fill(hinh);
}
function veMuc() {
  cancelAnimationFrame(netRaf);
  netCanvas.getContext("2d").clearRect(0, 0, netCanvas.width, netCanvas.width);
  if (sub.net?.muc === "nho") baiNet().net.forEach(pts => veNet(pts, "--ink"));
  const luc = performance.now(), rung = motionOK();
  netMo = netMo.filter(m => luc - m.t < MO_MS);
  netMo.forEach(m => { const con = Math.min(1, 1 - (luc - m.t) / MO_MS);
    veNet(m.pts, m.sai ? "--seal" : "--ink", con, m.sai && rung ? Math.sin((luc - m.t) / 25) * con * netCanvas.width * 0.012 : 0); });
  if (netDang) veNet(netDang.pts, "--ink");
  if (netMo.length) netRaf = requestAnimationFrame(veMuc);
}
/* w: độ đậm bút lông, chỉ để hiển thị. Luôn ghi để bật tắt bút lông giữa chừng vẫn vẽ lại được */
function themDiem(e, cuoi) {
  const r = netCanvas.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height, pts = netDang.pts, q = pts.at(-1);
  const kc = q ? Math.hypot(x - q.x, y - q.y) : 1;
  if (kc < (cuoi ? 0.0001 : 0.004)) return;
  const w = e.pointerType === "pen" && e.pressure ? 0.3 + 1.1 * e.pressure
    : q ? Math.max(0.35, 1.3 - 250 * kc / Math.max(1, e.timeStamp - q.t)) : 0.9; // ngón tay, chuột: vẽ nhanh thì mảnh
  pts.push({ x, y, t: e.timeStamp, w: q ? q.w * 0.7 + w * 0.3 : w });
}
function boNet(e) { if (e.pointerId === netDang?.id) { netDang = null; veMuc(); } }
function ganBut(cv) {
  cv.onpointerdown = e => {
    const n = sub.net, but = e.pointerType === "pen";
    if (but) n.but = true;
    if (e.button !== 0 || baiNet().xong || (n.but && e.pointerType === "touch")) return; // đã dùng bút thì chạm là lòng bàn tay
    if (netDang && netDang.id !== e.pointerId && (!but || netDang.but)) return; // cùng id: lần trước mất pointerup, bỏ nét cũ
    e.preventDefault();
    try { cv.setPointerCapture(e.pointerId); } catch (err) {}
    netDang = { id: e.pointerId, but, pts: [] };
    themDiem(e); veMuc();
  };
  cv.onpointermove = e => {
    if (e.pointerId !== netDang?.id) return;
    const tu = netDang.pts.length, gop = e.getCoalescedEvents?.() || [];
    (gop.length ? gop : [e]).forEach(p => themDiem(p));
    if (netDang.pts.length > tu) veNet(netDang.pts.slice(Math.max(0, tu - 1)), "--ink");
  };
  cv.onpointerup = e => {
    if (e.pointerId !== netDang?.id) return;
    themDiem(e, true);
    const { pts } = netDang; netDang = null;
    chamNet(pts);
  };
  cv.onpointercancel = cv.onlostpointercapture = boNet;
}

/* ============================================================
   CHẤM
   ============================================================ */
/* Tự đếm số lần sai: quiz khởi động lại (hoàn tác, vẽ lại trang) thì bộ đếm của thư viện về 0 */
function batQuiz() {
  netMay[sub.net.muc].w.quiz({ quizStartStrokeNum: baiNet().net.length,
    onCorrectStroke: () => netKQ = { dung: true }, onMistake: d => netKQ = { nguoc: d.isBackwards } });
}
function chamNet(pts) {
  const { muc, x } = sub.net, b = baiNet(), i = b.net.length, tong = NET_CHU[x].strokes.length, may = netMay[muc];
  if (!pts.some(p => Math.hypot(p.x - pts[0].x, p.y - pts[0].y) > 0.02)) return veMuc(); // chạm một điểm
  const r = netCanvas.getBoundingClientRect(), svg = may.el.querySelector("svg");
  const phat = (loai, p) => svg.dispatchEvent(new MouseEvent(loai, { clientX: r.left + p.x * r.width, clientY: r.top + p.y * r.height }));
  netKQ = null;
  phat("mousedown", pts[0]); pts.slice(1).forEach(p => phat("mousemove", p));
  document.dispatchEvent(new MouseEvent("mouseup")); // thư viện nghe mouseup trên document
  const kq = netKQ;
  if (!kq) return veMuc();
  if (kq.dung) {
    b.net.push(pts);
    if (muc === "to") netMo.push({ pts, t: performance.now() }); // đã có nét mẫu xanh thay
    if (b.net.length === tong) { xongChu(x, b, tong); render(); return hienTin(); }
    b.tin = `Đúng. ${muc === "to" ? `Tiếp theo, nét ${i + 2}/${tong}: ${tenNet(x, i + 1).join(" ")}` : `Đã viết ${i + 1} nét`}`;
  } else {
    b.sai++; b.saiNet[i] = (b.saiNet[i] || 0) + 1;
    netMo.push({ pts, sai: true, t: performance.now() });
    const goiY = b.saiNet[i] >= (muc === "to" ? 1 : 3);
    if (goiY) may.w.highlightStroke(i);
    // chỉ ghi tên Việt: tên Trung 点, 提… có thể chính là chữ đang viết nhớ
    b.tin = `Chưa đúng (đã sai ${b.sai} lần). ${kq.nguoc ? "Nét này bị ngược chiều. " : ""}${goiY ? `Nét ${i + 1} là nét ${tenNet(x, i)[1]}, xem nét nháy rồi viết lại.` : "Thử lại nét này."}`;
  }
  dongBoNet(); veMuc();
  if (!kq.dung) hienTin();
}
/* Điện thoại: thẻ thông tin và ô mẫu hiện ra đẩy dòng kết quả xuống dưới thanh dưới */
const hienTin = () => $("#netTin").scrollIntoView({ block: "nearest" });
function xongChu(x, b, tong) {
  const n = sub.net, nguong = nguongSai(tong), ok = b.sai < nguong;
  b.xong = true;
  if (n.muc === "to") return b.tin = `Tô xong, sai ${b.sai} lần. Thử mức Viết nhớ nhé.`;
  b.tin = `${ok ? "✓ Đạt" : "✗ Chưa đạt"}: sai ${b.sai} lần (từ ${nguong} lần là chưa đạt).`;
  if (x in n.ghi) return b.tin += " Chữ này đã chấm trong lượt này nên không ghi thêm.";
  n.ghi[x] = ok;
  const cu = S.net[x] || { r: 0, t: 0 };
  S.net[x] = { r: cu.r + (ok ? 1 : 0), t: cu.t + 1 };
  skill("writing", ok);
  if (ok) return logActivity("sk_writing");
  const doc = cachDoc(x), w = viDu(x, doc[0].p);
  addMistake("char", x, `Viết nhớ sai ${b.sai} lần: ${doc.map(c => c.p).join(" / ")} — ${WORD[x]?.n || (w ? `ví dụ ${w.h}: ${w.n}` : "")}`);
  b.tin += " Đã đưa chữ vào sổ lỗi.";
}
/* Cập nhật tại chỗ, không render(): vẽ lại trang giữa chừng làm giật ô viết */
function dongBoNet() {
  const { muc, x } = sub.net, b = baiNet(), i = b.net.length;
  $("[data-nethoan]").disabled = !i || b.xong;
  $("[data-netxoa]").disabled = !i;
  if (muc === "to") noiNet(b.xong ? -1 : i);
  const tin = b.tin || (muc === "to" ? `Nét 1/${NET_CHU[x].strokes.length}: ${tenNet(x, 0).join(" ")}` : "Viết chữ theo trí nhớ, đúng thứ tự nét.");
  setTimeout(() => { const o = $("#netTin"); if (o) o.textContent = tin; }, 50); // trình đọc màn hình chỉ đọc khi chữ đổi trong vùng aria-live đã có sẵn
}
function hoanTacNet(tatCa) {
  const b = baiNet();
  b.net = tatCa ? [] : b.net.slice(0, -1);
  b.tin = `${tatCa ? "Đã xóa." : "Đã hoàn tác một nét."}${b.sai ? ` Số lần sai vẫn là ${b.sai}.` : ""}`;
  netDang = null; batQuiz(); dongBoNet(); veMuc();
}

function netAfter(v) {
  const hang = v.querySelector(".tabs"); if (hang) hang.scrollLeft = hang.scrollWidth; // tab cuối hàng, màn hẹp thì bị khuất
  if (!coThuVien() || !coNetChu()) {
    const thu = v.querySelector("[data-netthu]");
    if (thu) thu.onclick = () => { netLoi = false; render(); }; else taiNet();
    return;
  }
  const n = sub.net, { x, ds, muc } = n, st = S.settings, xem = muc === "xem", tong = NET_CHU[x].strokes.length;
  const bam = (sel, f) => v.querySelectorAll(sel).forEach(b => b.onclick = () => f(b));
  const sangChu = c => { n.x = c; render(); };

  netRO?.disconnect(); cancelAnimationFrame(netRaf); netLuotXem++; netDang = null; netMo = [];
  netCanvas = v.querySelector(".net-muc");
  if (!netMO) { // nút sáng/tối không vẽ lại trang, mà canvas và svg của thư viện giữ màu cũ
    netMO = new MutationObserver(() => { Object.keys(netMay).forEach(toMau); if (netCanvas?.isConnected) veMuc(); });
    netMO.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  }
  const khung = [...v.querySelectorAll(".net-o")].filter(o => o.dataset.vai !== "mau" || muc !== "nho" || baiNet().xong);
  khung.forEach(o => { const w = ganMay(o, x); if (o.dataset.vai === "mau" ? !xem || !motionOK() : baiNet().xong) w.showCharacter({ duration: 0 }); });
  netRO = new ResizeObserver(es => es.forEach(e => doiCo(e.target)));
  khung.forEach(o => netRO.observe(o));
  const luoi = v.querySelector(".net-ds"), day = luoi.querySelector(".on");
  luoi.scrollTop = day.offsetTop - luoi.offsetTop - luoi.clientHeight / 2;

  bam("[data-netmuc]", b => { n.muc = b.dataset.netmuc; render(); });
  bam("[data-netchon]", b => { sangChu(ds[+b.dataset.netchon]); $(".net-khung").scrollIntoView({ block: "center" }); });
  bam("[data-nettiep]", () => sangChu(ds[(ds.indexOf(x) + 1) % ds.length]));
  bam("[data-netnghe]", b => { const doc = cachDoc(x), p = doc[+b.dataset.netnghe].p; speak(doc.length > 1 && viDu(x, p)?.h || x); }); // chữ đa âm đọc lẻ dễ sai âm
  bam("[data-neto]", b => {
    st.oViet = b.dataset.neto; Store.save();
    v.querySelectorAll(".net-o").forEach(o => o.dataset.o = st.oViet);
    v.querySelectorAll("[data-neto]").forEach(k => { k.classList.toggle("on", k === b); k.setAttribute("aria-pressed", k === b); });
  });
  bam("[data-netcai]", b => {
    const k = b.dataset.netcai; st[k] = !st[k]; Store.save();
    b.classList.toggle("on", st[k]); b.setAttribute("aria-pressed", st[k]);
    if (k === "tayTrai") v.querySelector(".net").classList.toggle("trai", st[k]); else if (netCanvas) veMuc();
  });
  if (xem) {
    bam("[data-netchay]", () => veBuoc(0, true));
    bam("[data-netbuoc]", b => veBuoc((netBuoc + +b.dataset.netbuoc + tong) % tong));
    if (motionOK()) veBuoc(0, true); else netBuoc = tong - 1;
    return;
  }
  bam("[data-nethoan]", () => hoanTacNet());
  bam("[data-netxoa]", () => { if (!baiNet().xong) return hoanTacNet(true); delete n.luot[muc + x]; render(); });
  ganBut(netCanvas);
  if (!baiNet().xong) batQuiz();
  veMuc(); dongBoNet();
}
