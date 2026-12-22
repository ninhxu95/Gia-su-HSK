// Tự kiểm tab Luyện nét: ngưỡng sai, thứ tự chữ, cách đọc, không lộ chữ ở mức Viết nhớ,
// rồi chạy Hanzi Writer thật trên DOM giả để thử chấm nét, hoàn tác, ghi sổ lỗi.
// Chạy: node tools/kiem-tra-net.mjs

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const PUB = new URL('../gia-su-hsk/public/', import.meta.url);
const CO = 300; // cạnh ô viết giả

class El {
  constructor(tag = 'div') { Object.assign(this, { tagName: tag, nodeName: tag, con: [], nghe: {}, dataset: {}, clientWidth: CO, isConnected: true }); }
  style = { removeProperty() {} };
  classList = { toggle() {}, add() {}, remove() {} };
  setAttribute() {} setAttributeNS() {} removeAttribute() {} setPointerCapture() {} scrollIntoView() {} remove() {}
  appendChild(e) { this.con.push(e); e.parentNode = this; return e; }
  prepend(e) { this.appendChild(e); }
  removeChild(e) { this.con = this.con.filter((x) => x !== e); }
  contains(e) { return this.con.includes(e); }
  querySelector(s) { return this.con.find((e) => e.tagName === s) || null; }
  querySelectorAll() { return []; }
  addEventListener(k, f) { (this.nghe[k] ||= []).push(f); }
  dispatchEvent(e) { (this.nghe[e.type] || []).forEach((f) => f(e)); }
  getBoundingClientRect() { return { left: 40, top: -25, width: CO, height: CO }; } // khác 0: như khi trang đã cuộn
  getContext() { return new Proxy({}, { get: () => () => {}, set: () => true }); }
}
const o = {}, tim = (s) => s === '.net' ? (ctx.trongTab ? new El() : null) : (o[s] ||= new El());
const doc = Object.assign(new El('document'), { querySelector: tim, createElement: (t) => new El(t), createElementNS: (_, t) => new El(t), documentElement: new El(), body: new El(), head: new El() });
const ctx = {
  document: doc, console, URL, performance, devicePixelRatio: 2, trongTab: false,
  location: { hash: '', href: 'http://127.0.0.1/' }, navigator: {}, localStorage: { getItem: () => null, setItem() {} },
  addEventListener() {}, setInterval() {}, setTimeout: (f) => setImmediate(f), clearTimeout() {}, requestAnimationFrame: (f) => setImmediate(() => f(performance.now() + 1e5)), cancelAnimationFrame: clearImmediate,
  getComputedStyle: () => ({ getPropertyValue: () => ' #3f9a7c' }), matchMedia: () => ({ matches: false }), Path2D: class { moveTo() {} arc() {} lineTo() {} closePath() {} },
  MouseEvent: class { constructor(type, x) { Object.assign(this, { type, preventDefault() {} }, x); } },
};
ctx.window = ctx.self = ctx;
vm.createContext(ctx);
const chay = (s) => vm.runInContext(s, ctx);
const nap = (f) => vm.runInContext(readFileSync(new URL(f, PUB), 'utf8'), ctx, { filename: f });
for (const f of [...['tu-vung', 'phat-am', 'ngu-phap', 'ky-nang', 'ten-net', 'am-chu'].map((x) => `data/${x}.js`),
  'js/loi.js', 'js/luyen-net.js', 'js/viet.js']) nap(f);
chay('S = DEFAULT_STATE(); route = "writing"; function motionOK() { return true; }; var soLanVe = 0; render = () => { soLanVe++; };');
const mang = (s) => JSON.parse(chay(`JSON.stringify(${s})`));

// ---------- tải lười ----------
let the = []; // thẻ script đã chèn
doc.head.appendChild = (e) => { the.push(e.src); setImmediate(() => { if (ctx.coMang) nap(e.src.slice(1)); e.onload(); }); };
const doiTai = () => new Promise((r) => setTimeout(r, 200));
chay('sub.wtab = "net"; netAfter(document.body); netAfter(document.body)'); await doiTai(); // bấm nhanh hai lần, mất mạng: onload vẫn chạy
assert.equal(the.length, 2); assert.ok(chay('netLoi && netHTML().includes("data-netthu")'));
the = []; ctx.coMang = true; chay('netLoi = false; netAfter(document.body)'); await doiTai();
assert.equal(the.length, 2); assert.equal(chay('netLoi || !coThuVien() || !coNetChu()'), false);
chay('soLanVe = 0');

// ---------- phần tính thuần ----------
assert.deepEqual(mang('[1, 10, 11, 20].map(nguongSai)'), [3, 3, 4, 6]);
assert.deepEqual(mang('cachDoc("介")'), [{ p: 'jiè', hv: 'giới' }]);
assert.equal(chay('viDu("介", "jiè").h'), '介绍');
assert.deepEqual(mang('[viDu("得", "dé").h, viDu("过", "guò").h, viDu("过", "guo") || null, viDu("子", "zǐ") ? 1 : 0]'), ['不得不', '过去', null, 1]); // không lẫn âm nhẹ với âm có thanh
assert.deepEqual(mang('cachDoc("乐").map(c => [c.p, viDu("乐", c.p).h])').sort(), [['lè', '快乐'], ['yuè', '音乐']]);
assert.equal(chay('cachDoc("长")[0].p === WORD["长"].p && cachDoc("长").length'), 2);
const thieu = mang('Object.keys(CHU_LV).filter(c => !(c in NET_CHU) || !cachDoc(c).length || !BO_THU[NET_CHU[c].b] || [...NET_CHU[c].t].some(t => !TEN_NET[t]) || NET_CHU[c].t.length !== NET_CHU[c].strokes.length)');
assert.deepEqual(thieu, [], 'chữ thiếu nét, cách đọc, bộ thủ hay tên nét');
const khongNghia = mang('Object.keys(CHU_LV).filter(c => !WORD[c] && !cachDoc(c).some(d => viDu(c, d.p)))');
if (khongNghia.length) console.log('  ⚠ Không có nghĩa hay từ ví dụ: ' + khongNghia.join(' '));

const [a1, a2] = mang('Object.keys(CHU_LV).filter(c => CHU_LV[c] === 1)'), c4 = chay('Object.keys(CHU_LV).find(c => CHU_LV[c] === 4)');
const loiGia = [{ type: 'char', item: `${a2}${c4}` }, { type: 'char', item: `${a1} → ${a2}` }, { type: 'char', item: a1, fixed: true }, { type: 'tone', item: a1 }];
const ds = mang(`xepChu(1, ${JSON.stringify(loiGia)}, { ${a1}: { r: 1, t: 1 } }, () => true)`);
assert.equal(ds[0], a2); assert.equal(ds.at(-1), a1); assert.ok(!ds.includes(c4)); assert.equal(new Set(ds).size, ds.length);

// ---------- không lộ chữ ở mức Viết nhớ (mọi chữ, mọi cấp) ----------
for (const lv of [1, 2, 3, 4]) {
  chay(`S.settings.level = ${lv}; delete sub.net; trongTab = false; sub.wtab = "net"; netHTML(); trongTab = true; sub.net.muc = "nho";`);
  for (const x of mang('sub.net.ds')) {
    chay(`sub.net.x = ${JSON.stringify(x)}`);
    assert.ok(!chay('netHTML()').includes(x), `lộ chữ ${x}`);
  }
}
chay('sub = {}; VIEWS.writing()'); // vẽ được với sub trống

// ---------- chấm nét bằng thư viện thật ----------
const cho = () => new Promise((r) => setTimeout(r, 25));
const net = (x, i, dao) => { // đường giữa nét i đổi sang 0..1 của ô (lề 6% như doiCo)
  const m = chay(`NET_CHU[${JSON.stringify(x)}].medians[${i}]`).map(([a, b]) => ({ x: 0.06 + a / 1024 * 0.88, y: 0.94 - (b + 124) / 1024 * 0.88 }));
  return dao ? m.reverse() : m;
};
const viet = async (pts) => { ctx.pts = pts; chay('chamNet(pts)'); await cho(); };
const vao = async (x, muc) => {
  Object.assign(ctx, { oViet: Object.assign(new El(), { dataset: { vai: muc } }), x });
  chay(`sub.net = { muc: "${muc}", ds: [x], x, ghi: {}, luot: {}, but: false }; netCanvas = document.createElement("canvas"); oViet.appendChild(netCanvas); ganMay(oViet, x); batQuiz();`);
  await cho();
};
const bai = () => mang('baiNet()');
const X = '介', N = 4;

await vao(X, 'nho');
await viet(net(X, 0, true)); assert.equal(bai().sai, 1); assert.match(bai().tin, /ngược chiều/);
await viet([{ x: 0.5, y: 0.5 }, { x: 0.505, y: 0.5 }]); assert.equal(bai().sai, 1, 'chạm một điểm thì bỏ');
await viet(net(X, 0)); await viet(net(X, 1)); assert.equal(bai().net.length, 2);
chay('hoanTacNet()'); await cho(); assert.deepEqual([bai().net.length, bai().sai], [1, 1]);
assert.deepEqual(mang('Object.values(netMay.nho.w._renderState.state.character.main.strokes).map(s => s.opacity)'), [1, 0, 0, 0], 'hoàn tác giữ các nét trước');
chay('hoanTacNet(); hoanTacNet()'); await cho(); assert.deepEqual([bai().net.length, bai().sai], [0, 1]);
for (let i = 0; i < N; i++) await viet(net(X, i));
assert.ok(bai().xong); assert.deepEqual(mang('[S.net[x], S.skills.writing, S.mistakes.length]'), [{ r: 1, t: 1 }, { r: 1, t: 1 }, 0]);
assert.equal(chay('soLanVe'), 1);

// viết lại trong cùng lượt: không ghi thêm
chay('delete sub.net.luot[sub.net.muc + x]; batQuiz()'); await cho();
for (let i = 0; i < N; i++) await viet(net(X, i));
assert.deepEqual(mang('[bai = baiNet().xong, S.net[x]]'), [true, { r: 1, t: 1 }]);

// lượt mới, sai đủ ngưỡng: vào sổ lỗi
await vao(X, 'nho');
for (let i = 0; i < 3; i++) await viet(net(X, 0, true));
assert.match(bai().tin, /nét nháy/);
for (let i = 0; i < N; i++) await viet(net(X, i));
assert.deepEqual(mang('S.net[x]'), { r: 1, t: 2 });
assert.deepEqual(mang('S.mistakes.map(m => [m.type, m.item, m.detail])'), [['char', X, 'Viết nhớ sai 3 lần: jiè — ví dụ 介绍: ' + chay('WORD["介绍"].n')]]);

// Tô không ghi điểm
await vao(X, 'to');
for (let i = 0; i < N; i++) await viet(net(X, i));
assert.ok(bai().xong); assert.deepEqual(mang('[S.net[x].t, S.skills.writing.t]'), [2, 2]);

// ---------- con trỏ: bút thắng lòng bàn tay ----------
await vao(X, 'nho');
ctx.e = (id, pointerType, x, y) => ({ pointerId: id, pointerType, button: 0, pressure: 0.5, clientX: 40 + x * CO, clientY: -25 + y * CO, timeStamp: performance.now(), preventDefault() {} });
chay(`ganBut(netCanvas);
  netCanvas.onpointerdown(e(1, "touch", .9, .9)); netCanvas.onpointermove(e(1, "touch", .5, .9));
  netCanvas.onpointerdown(e(2, "pen", .3, .3)); netCanvas.onpointerup(e(1, "touch", .4, .9));`);
assert.deepEqual(mang('[netDang.id, netDang.pts.length, baiNet().sai]'), [2, 1, 0]);
chay('netCanvas.onpointercancel(e(2, "pen", .5, .5)); netCanvas.onpointerdown(e(3, "touch", .5, .5));');
assert.deepEqual(mang('[netDang, baiNet().sai]'), [null, 0]);

console.log('ĐẠT');
process.exit(0);
