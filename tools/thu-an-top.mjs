// Giả lập cuộn để thử đầu trang ẩn/hiện (body.an-top) và ô tìm ở đầu trang, trong js/khoi-dong.js.
// Chạy: node tools/thu-an-top.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const lop = new Set(), nghe = {}, o = {}, rong = () => {};
const nut = (s) => (o[s] ||= { nghe: {}, addEventListener(t, f) { this.nghe[t] = f; } });
let dangGo = false, den = null;
const ctx = {
  scrollY: 0, innerHeight: 800, location: { protocol: 'http:' }, navigator: {}, IN_FRAME: false, KEY_XEM: '', PAGE: 60, WORD: {}, LV_GOAL: {},
  sessionStorage: { getItem: () => null }, Store: { load: rong }, mergeState: () => ({}), today: () => ({ chao: 1 }), hashRoute: () => 'home',
  document: { documentElement: { scrollHeight: 5000 }, querySelectorAll: () => [], addEventListener: rong,
    body: { classList: { add: (c) => lop.add(c), remove: (c) => lop.delete(c), toggle: rong } } },
  $: (s) => (s === '.tim :focus' ? dangGo : nut(s)), addEventListener: (t, f) => { nghe[t] = f; },
  go: (trang, opts) => { den = [trang, { ...opts }]; }, filteredWords: () => [],
  docLen: rong, updateTutor: rong, render: rong, checkAI: rong,
};
vm.runInNewContext(`var S, route, sub = {};${readFileSync(new URL('../gia-su-hsk/public/js/khoi-dong.js', import.meta.url), 'utf8')}`, ctx);
const cuon = (y) => { ctx.scrollY = y; nghe.scroll(); return lop.has('an-top'); };

assert.deepEqual([60, 100, 95, 90, 300].map(cuon), [false, true, true, false, true]); // sát đầu trang, nhích dưới 8px, cuộn lên
assert.deepEqual([4200, 4260, 4200].map(cuon), [true, true, true]); // iPhone nảy quá cuối trang
o['.topbar'].nghe.focusin();
assert.equal(lop.has('an-top'), false);
cuon(2000); dangGo = true;
assert.equal(cuon(2200), false); // đang gõ ở ô tìm
dangGo = false;
assert.deepEqual([2400, 0].map(cuon), [true, false]);

const q = { value: '你好', blur: rong };
o['.tim'].nghe.submit({ preventDefault: rong, target: { q } });
assert.deepEqual(den, ['vocab', { vtab: 'list', q: '你好', topic: 'all', lv: 0, vlimit: 60 }]);
assert.equal(q.value, '');
console.log('KẾT QUẢ: ĐẠT');
