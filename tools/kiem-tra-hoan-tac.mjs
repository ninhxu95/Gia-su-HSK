// Tự kiểm Hoàn tác: chỉ trả lại đúng lần chấm gần nhất, lần sai mới (kể cả sai đúng lỗi vừa chấm) phải còn trong sổ lỗi.
// Chạy: node tools/kiem-tra-hoan-tac.mjs

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const PUB = new URL('../gia-su-hsk/public/', import.meta.url);
const nut = { matches: () => false }; // nút Hoàn tác
const the = new Proxy({}, { get: (_, k) => k === 'lastChild' ? nut : k === 'dataset' || k === 'style' ? {} : () => null, set: () => true });
const ctx = {
  document: { querySelector: (s) => s === '#title' ? the : null, createElement: () => the, addEventListener() {}, documentElement: the, body: the, activeElement: null },
  console, structuredClone, location: { hash: '' }, navigator: {}, localStorage: { getItem: () => null, setItem() {} },
  addEventListener() {}, setInterval() {}, setTimeout() {}, clearTimeout() {}, matchMedia: () => ({ matches: false }),
};
ctx.window = ctx;
vm.createContext(ctx);
const chay = (s) => vm.runInContext(s, ctx);
for (const f of ['data/tu-vung.js', 'data/phat-am.js', 'data/ngu-phap.js', 'data/ky-nang.js', 'js/loi.js', 'js/on-tap.js'])
  vm.runInContext(readFileSync(new URL(f, PUB), 'utf8'), ctx, { filename: f });
chay('render = docLen = () => {}; nhoFocus = () => null; route = "review";');
const S = () => JSON.parse(chay('JSON.stringify(S)'));
const moi = (loi = []) => chay(`S = DEFAULT_STATE(); sub = {}; S.mistakes = ${JSON.stringify(loi)}; today()`);
const cham = (the, g) => chay(`sub.rv = { queue: [${JSON.stringify(the)}], i: 0, flip: true, again: {}, stats: [0, 0, 0] }; rvGrade(${g})`);
const sai = (type, item, detail) => chay(`addMistake("${type}", "${item}", "${detail}")`);
const cu = (them) => ({ id: 7, type: 'char', item: '爱', detail: 'cũ', date: '2026-01-01', count: 2, fixed: false, box: 2, due: '2026-01-02', ...them });
const nay = chay('todayStr()');

// Không sai thêm: trả y hệt
moi([cu()]); let truoc = S(); cham({ h: '爱' }, 0); assert.equal(S().mistakes[0].count, 3); nut.onclick(); assert.deepEqual(S(), truoc);

// Chấm "Quên" (sổ lỗi +1), rồi sai lại đúng từ đó ở bài khác: bỏ lần chấm, giữ lần sai mới
moi([cu()]); cham({ h: '爱' }, 0); sai('char', '爱', 'mới'); nut.onclick();
assert.deepEqual(S().mistakes, [cu({ count: 3, detail: 'mới', date: nay, box: 0, due: nay })]); assert.deepEqual(S().words, {});

// Lỗi do chính lần chấm tạo ra, rồi sai lại: còn đúng một lần sai, giữ id để hàng đợi ôn vẫn tìm thấy
moi(); cham({ h: '爱' }, 0); const id = S().mistakes[0].id; sai('char', '爱', 'mới'); sai('char', '爱', 'mới 2'); nut.onclick();
assert.equal(S().mistakes.length, 1); assert.equal(S().mistakes[0].count, 2); assert.equal(S().mistakes[0].detail, 'mới 2'); assert.equal(S().mistakes[0].id, id);

// Chấm "Nhớ" làm lỗi thành đã sửa, rồi sai lại (thành mục mới): hoàn tác thì gộp về mục cũ, không thành hai
moi([cu({ box: 3 })]); cham({ id: 7 }, 2); assert.equal(S().mistakes[0].fixed, true); sai('char', '爱', 'mới'); assert.equal(S().mistakes.length, 2); nut.onclick();
assert.deepEqual(S().mistakes, [cu({ count: 3, detail: 'mới', date: nay, box: 0, due: nay })]);

// Sai lỗi khác: giữ nguyên cả id
moi([cu()]); cham({ id: 7 }, 1); sai('gram', '我是', 'khác'); const khac = S().mistakes[0]; nut.onclick(); assert.deepEqual(S().mistakes, [khac, cu()]);

// Chấm hai lần: chỉ trả lại lần sau, lần sai giữa hai lần chấm không bị ghi lại lần nữa
moi(); cham({ h: '爱' }, 0); sai('char', '爱', 'giữa'); truoc = S(); cham({ h: '八' }, 0); nut.onclick(); assert.deepEqual(S(), truoc);

console.log('ĐẠT');
