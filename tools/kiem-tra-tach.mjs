// Kiểm tra việc tách index.html: so bản gốc (tools/.goc/index.html) với bản đã tách
// (gia-su-hsk/public/index.html + app.css + các file JS theo đúng thứ tự nạp).
// Chạy: node tools/kiem-tra-tach.mjs            (đủ 5 bước, cần tools/.goc/index.html)
//       node tools/kiem-tra-tach.mjs --cau-truc (chỉ bước 4–5: SHELL trong sw.js, thư mục public/)
// Khác Gia-su-iels: code được chuyển chỗ giữa các file (gia sư AI nằm rải 4 nơi trong bản gốc), nên
// bước 3 so theo "đủ từng dòng" + chạy thử cả hai bản trong Node rồi so kết quả, không so theo thứ tự.

import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
// Tham số: [--cau-truc] [ban-goc.html] [ban-moi/index.html]
const ARGS = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const GOC = resolve(ARGS[0] || join(ROOT, 'tools/.goc/index.html'));
const MOI = resolve(ARGS[1] || join(ROOT, 'gia-su-hsk/public/index.html'));
const CHI_CAU_TRUC = process.argv.includes('--cau-truc') || !existsSync(GOC);
const PUB = dirname(MOI);

let loi = 0;
const ok = (m) => console.log('  ✔ ' + m);
const sai = (m) => { loi++; console.log('  ✘ ' + m); };
const luuY = (m) => console.log('  ⚠ ' + m);
const tieuDe = (m) => console.log('\n== ' + m);

// ---------- tiện ích ----------
const lines = (s) => s.replace(/\r\n/g, '\n').split('\n');
// Bỏ qua khoảng trắng: bỏ dòng trống và khoảng trắng cuối dòng.
const chuan = (arr) => arr.map((l) => l.replace(/\s+$/, '')).filter((l) => l !== '');
const coFile = (p) => { try { readFileSync(join(PUB, p)); return true; } catch { return false; } };

// Bỏ khối chú thích mới thêm ở đầu file: mọi thứ trước dòng trống đầu tiên, và phải toàn là chú thích.
function boDauFile(text, ten) {
  const ls = lines(text);
  const i = ls.findIndex((l) => l.trim() === '');
  const dau = i < 0 ? '' : ls.slice(0, i).join('\n').trim();
  const laChuThich = dau && (/^\/\*[\s\S]*\*\/$/.test(dau) && dau.indexOf('*/') === dau.length - 2 || ls.slice(0, i).every((l) => /^\s*\/\//.test(l)));
  if (!laChuThich) { sai(`${ten}: không thấy dòng chú thích mô tả ở đầu file (chú thích rồi một dòng trống)`); return ls; }
  return ls.slice(i + 1);
}

// Tìm các thẻ <style>/<script>/<link stylesheet> theo thứ tự xuất hiện.
function cacKhoi(html) {
  const re = /<style>([\s\S]*?)<\/style>|<link rel="stylesheet" href="([^"]+)">|<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g;
  const out = [];
  for (let m; (m = re.exec(html));) {
    if (m[1] != null) out.push({ loai: 'css', inline: true, text: m[1] });
    else if (m[2] != null) out.push({ loai: 'css', src: m[2] });
    else if (m[3] != null) out.push({ loai: 'js', src: m[3] });
    else out.push({ loai: 'js', inline: true, text: m[4] });
  }
  return out;
}

// Đọc nội dung từng khối; mỗi dòng nhớ file nguồn.
function docKhoi(khoi) {
  return khoi.map((k) => {
    if (k.inline) return { f: 'index.html (inline)', ls: lines(k.text) };
    if (!k.src.startsWith('/')) sai(`Đường dẫn không tuyệt đối: ${k.src}`);
    let text;
    try { text = readFileSync(join(PUB, k.src), 'utf8'); } catch { sai(`Không đọc được ${k.src}`); return { f: k.src, ls: [] }; }
    return { f: k.src, ls: boDauFile(text, k.src) };
  });
}

// Diff dòng (LCS) — dùng cho phần HTML ngắn.
function diff(a, b) {
  const n = a.length, m = b.length, dp = Array.from({ length: n + 1 }, () => new Int32Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--)
    dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const out = []; let i = 0, j = 0;
  while (i < n || j < m) {
    if (i < n && j < m && a[i] === b[j]) { i++; j++; }
    else if (j < m && (i === n || dp[i][j + 1] >= dp[i + 1][j])) out.push({ t: '+', l: b[j++] });
    else out.push({ t: '-', l: a[i++] });
  }
  return out;
}

// Chạy các đoạn JS trong Node với trình duyệt giả (mọi thuộc tính DOM trả về một đối tượng rỗng),
// rồi chụp lại trạng thái: dữ liệu, trang, cài đặt, kiểu của mọi tên khai báo.
function chayThu(doan, tenKhaiBao) {
  const gia = () => {
    const p = new Proxy(function () {}, {
      get: (t, k) => k === Symbol.toPrimitive ? () => '' : k === Symbol.iterator ? function* () {} : k === 'then' ? undefined : k === 'length' ? 0 : p,
      set: () => true, apply: () => p, construct: () => p,
    });
    return p;
  };
  // Tiến độ cũ giả lập dưới khóa thật: bản mới phải đọc và gộp y như bản gốc.
  const kho = { giasu_hsk4_v1: JSON.stringify({ settings: { level: 2, rate: 1, aiKey: 'khoa-thu' }, words: { 我: { box: 2, due: '2026-01-01', right: 3, wrong: 1, seen: 4 } }, mistakes: [{ id: 1, type: 'tone', item: '你', detail: 'nǐ', date: '2026-01-01' }] }) };
  const ctx = {
    document: gia(), navigator: gia(), speechSynthesis: gia(), SpeechSynthesisUtterance: gia(),
    location: { protocol: 'http:', hostname: '127.0.0.1', origin: 'http://127.0.0.1', href: 'http://127.0.0.1/' },
    localStorage: { getItem: (k) => kho[k] ?? null, setItem: (k, v) => { kho[k] = String(v); }, removeItem: (k) => { delete kho[k]; } },
    addEventListener() {}, removeEventListener() {}, matchMedia: gia(), requestAnimationFrame() {},
    setTimeout: () => 0, clearTimeout() {}, setInterval: () => 0, clearInterval() {},
    fetch: () => Promise.reject(new Error('không có mạng khi chạy thử')), AbortController: gia(), URL, console: { ...console, log() {}, info() {} },
  };
  ctx.window = ctx;
  vm.createContext(ctx);
  const loiChay = [];
  for (const d of doan) {
    try { new vm.Script(d.code, { filename: d.f }).runInContext(ctx); }
    catch (e) { loiChay.push(`${d.f}: ${e && e.message}`); }
  }
  // Script hỏng giữa chừng thì tên khai báo sau chỗ hỏng kẹt ở trạng thái chưa khởi tạo: typeof cũng ném lỗi.
  const anh = vm.runInContext(`try { JSON.stringify({
    VIEWS: Object.keys(typeof VIEWS === 'object' ? VIEWS : {}).sort(),
    kieu: ${JSON.stringify(tenKhaiBao)}.map((t) => { try { return t + ':' + eval('typeof ' + t); } catch (e) { return t + ':lỗi ' + e.message; } }),
    du_lieu: [typeof ALL_WORDS, typeof GRAMMAR].includes('undefined') ? null :
      { ALL_WORDS, GRAMMAR, WRITING, SPEAKING, LISTENING, READING, NAV, ROAD: ROAD.map((r) => r.steps ? r.steps().length : 0),
        HSK_DOCS, TONE_BANK, TUTOR, KEY, S }
  }) } catch (e) { JSON.stringify({ VIEWS: [], kieu: [], du_lieu: null, loi: e.message }) }`, ctx);
  return { loiChay, anh, kho };
}

const moi = readFileSync(MOI, 'utf8');
const goc = CHI_CAU_TRUC ? '' : readFileSync(GOC, 'utf8');
console.log(CHI_CAU_TRUC ? `Bản mới: ${MOI}\n(bỏ qua bước 1–3: ${existsSync(GOC) ? 'chạy với --cau-truc' : 'không có bản gốc ' + GOC})` : `Bản gốc: ${GOC}\nBản mới: ${MOI}`);

// Bước 1–3 so với bản gốc: chỉ dùng cho lần tách file. Sau khi đã sửa code hay dữ liệu thì các bước này
// sẽ báo khác (đúng như mong đợi) — khi đó chạy với --cau-truc để chỉ kiểm tra bước 4–5.
if (!CHI_CAU_TRUC) {
// ---------- 1. HTML ngoài <style>/<script> ----------
tieuDe('1. HTML ngoài <style>/<script>');
const khung = (h) => lines(h.replace(/<style>[\s\S]*?<\/style>/g, '<style>\n</style>').replace(/<script>[\s\S]*?<\/script>/g, '<script>\n</script>'));
// Đổi đường dẫn tuyệt đối → tương đối để so với dòng gốc.
const doiDuongDan = (l) => l.replace(/href="\/(manifest\.webmanifest|icon\.svg|apple-touch-icon\.png)"/g, 'href="$1"');
const d = diff(khung(goc), khung(moi));
const bo = d.filter((x) => x.t === '-').map((x) => x.l), them = d.filter((x) => x.t === '+').map((x) => x.l);
const choPhepBo = new Set(['<style>', '</style>', '<script>', '</script>']);
for (const l of them) {
  const j = bo.indexOf(doiDuongDan(l));
  if (l !== doiDuongDan(l) && j >= 0) { bo.splice(j, 1); ok(`đổi đường dẫn tuyệt đối: ${l.trim()}`); }
  else if (l.trim() === '<link rel="stylesheet" href="/app.css">') ok(`thêm: ${l.trim()}`);
  else if (/^<script src="\/[^"]+"><\/script>$/.test(l.trim())) ok(`thêm: ${l.trim()}`);
  else sai(`dòng thêm không được phép: ${l}`);
}
for (const l of bo) {
  if (choPhepBo.has(l.trim())) ok(`bỏ: ${l.trim()} (nội dung đã chuyển ra file riêng)`);
  else sai(`dòng của bản gốc bị mất hoặc bị sửa: ${l}`);
}
if (!d.length) ok('giống hệt bản gốc');

// ---------- 2. CSS ----------
tieuDe('2. CSS');
const cssGoc = chuan(lines(goc.match(/<style>([\s\S]*?)<\/style>/)[1]));
const cssMoi = chuan(docKhoi(cacKhoi(moi).filter((k) => k.loai === 'css')).flatMap((k) => k.ls));
if (cssGoc.join('\n') === cssMoi.join('\n')) ok(`giống hệt (${cssGoc.length} dòng có nội dung)`);
else {
  const i = cssGoc.findIndex((l, k) => l !== cssMoi[k]);
  sai(`khác từ dòng nội dung thứ ${i + 1}:\n      gốc: ${cssGoc[i]}\n      mới: ${cssMoi[i]}`);
}

// ---------- 3. JavaScript ----------
tieuDe('3. JavaScript');
const jsGocText = goc.match(/<script>([\s\S]*?)<\/script>/)[1];
const fileMoi = docKhoi(cacKhoi(moi).filter((k) => k.loai === 'js'));
console.log('  Thứ tự nạp: ' + fileMoi.map((k) => k.f).join(' → '));

// Thay đổi được phép duy nhất: register("./sw.js") → register("/sw.js")
let soDoi = 0;
const quyVe = (l) => l.includes('register("/sw.js")') ? (soDoi++, l.replace('register("/sw.js")', 'register("./sw.js")')) : l;
const dongMoi = fileMoi.flatMap((k) => k.ls.map((l) => ({ l: quyVe(l).replace(/\s+$/, ''), f: k.f }))).filter((x) => x.l !== '');
if (soDoi === 1) ok('bỏ qua đúng 1 thay đổi được phép: register("./sw.js") → register("/sw.js")');
else if (soDoi === 0) console.log('  · chưa có register("/sw.js") (vẫn dùng đường dẫn cũ)');
else sai(`register("/sw.js") xuất hiện ${soDoi} lần`);

// 3a. Đủ từng dòng: mọi dòng có nội dung của bản gốc phải có đúng chừng ấy lần ở bản mới, không thừa dòng nào.
const dem = (arr) => arr.reduce((m, l) => m.set(l, (m.get(l) || 0) + 1), new Map());
const dongGoc = chuan(lines(jsGocText));
const mGoc = dem(dongGoc), mMoi = dem(dongMoi.map((x) => x.l));
const thieu = [...mGoc].filter(([l, n]) => (mMoi.get(l) || 0) < n);
const thua = [...mMoi].filter(([l, n]) => (mGoc.get(l) || 0) < n);
thieu.slice(0, 10).forEach(([l, n]) => sai(`dòng gốc bị mất hoặc bị sửa (gốc ${n} lần, mới ${mMoi.get(l) || 0}): ${l.slice(0, 110)}`));
thua.slice(0, 10).forEach(([l, n]) => sai(`dòng lạ trong bản mới (${dongMoi.find((x) => x.l === l).f}, ${n} lần): ${l.slice(0, 110)}`));
if (thieu.length > 10 || thua.length > 10) sai(`… tổng ${thieu.length} dòng thiếu, ${thua.length} dòng thừa`);
if (!thieu.length && !thua.length) ok(`đủ ${dongGoc.length} dòng có nội dung của bản gốc, không thừa dòng nào`);

// 3b. Mỗi hằng/hàm chỉ khai báo ở một nơi (các script thường dùng chung một phạm vi toàn cục).
const khaiBao = new Map();
for (const x of dongMoi) {
  const m = x.l.match(/^(?:const|let|var|function|async function|class)\s+([\w$]+)/);
  if (m) khaiBao.set(m[1], [...(khaiBao.get(m[1]) || []), x.f]);
}
const trung = [...khaiBao].filter(([, fs]) => fs.length > 1);
if (trung.length) trung.forEach(([t, fs]) => sai(`${t} khai báo ${fs.length} lần: ${fs.join(', ')}`));
else ok(`${khaiBao.size} tên khai báo ở cấp ngoài cùng, không trùng`);

// 3c. Chạy thử cả hai bản theo thứ tự nạp, so trạng thái sau khởi động.
const ten = [...khaiBao.keys()].sort();
const a = chayThu([{ f: 'gốc', code: jsGocText }], ten);
const b = chayThu(fileMoi.map((k) => ({ f: k.f, code: k.ls.join('\n') })), ten);
if (a.loiChay.length) luuY('bản gốc báo lỗi khi chạy thử (trình duyệt giả thiếu gì đó): ' + a.loiChay.join(' | '));
if (b.loiChay.join() !== a.loiChay.join().replace(/gốc: /g, '')) b.loiChay.forEach((e) => sai('lỗi khi chạy thử bản mới: ' + e));
if (a.anh === b.anh) ok(`chạy thử: dữ liệu, ${JSON.parse(b.anh).VIEWS.length} mục VIEWS, kiểu của ${ten.length} tên và trạng thái S giống hệt bản gốc`);
else {
  const x = JSON.parse(a.anh), y = JSON.parse(b.anh);
  for (const k of Object.keys(x)) if (JSON.stringify(x[k]) !== JSON.stringify(y[k])) sai(`chạy thử: ${k} khác bản gốc`);
  const khacKieu = x.kieu.filter((t, i) => t !== y.kieu[i]);
  khacKieu.slice(0, 10).forEach((t) => console.log(`      gốc ${t} — mới ${y.kieu[x.kieu.indexOf(t)]}`));
  if (khacKieu.length > 10) console.log(`      … tổng ${khacKieu.length} tên khác kiểu`);
}
const S = JSON.parse(b.anh).du_lieu?.S;
if (S?.settings?.level === 2 && S.words?.['我']?.box === 2) ok('đọc được tiến độ cũ đã lưu dưới khóa giasu_hsk4_v1');
else sai('không đọc được tiến độ cũ dưới khóa giasu_hsk4_v1');
if (JSON.stringify(a.kho) === JSON.stringify(b.kho)) ok(`localStorage sau khởi động giống bản gốc (khóa: ${Object.keys(b.kho).join(', ')})`);
else sai('localStorage sau khởi động khác bản gốc');

} // hết bước 1–3

// ---------- 4. SHELL trong sw.js ----------
tieuDe('4. SHELL trong sw.js');
let sw = '';
try { sw = readFileSync(join(PUB, 'sw.js'), 'utf8'); } catch { sai('Không đọc được sw.js'); }
const cache = (sw.match(/const CACHE = ["']([^"']+)["']/) || [])[1];
console.log('  CACHE = ' + cache);
const shellTxt = (sw.match(/const SHELL = \[([\s\S]*?)\]/) || [])[1];
if (shellTxt == null) sai('Không tìm thấy SHELL trong sw.js');
else {
  const shell = [...shellTxt.matchAll(/["']([^"']*)["']/g)].map((m) => m[1]);
  const dung = [...moi.matchAll(/<link [^>]*href="([^"]+)"/g), ...moi.matchAll(/<script src="([^"]+)"/g)].map((m) => m[1]);
  // File index.html trỏ tới mà không có: không đưa vào SHELL (addAll gặp 404 thì service worker cài hỏng).
  const vang = dung.filter((p) => !coFile(p));
  vang.forEach((p) => luuY(`index.html trỏ tới ${p} nhưng public/ không có file này (lỗi có sẵn, xem huong-dan/viec-con-lai.md)`));
  // Icon trong manifest: đường dẫn tương đối tính từ /manifest.webmanifest, tức là từ gốc.
  let icon = [];
  try { icon = JSON.parse(readFileSync(join(PUB, 'manifest.webmanifest'), 'utf8')).icons.map((i) => new URL(i.src, 'http://x/').pathname); } catch { sai('Không đọc được icons trong manifest.webmanifest'); }
  const can = new Set(['/', '/index.html', ...dung.filter((p) => !vang.includes(p)), ...icon]);
  const thieu = [...can].filter((p) => !shell.includes(p));
  const thua = shell.filter((p) => !can.has(p));
  const lap = shell.filter((p, i) => shell.indexOf(p) !== i);
  const tuongDoi = shell.filter((p) => !p.startsWith('/'));
  const khongCo = shell.filter((p) => p !== '/' && !coFile(p));
  if (thieu.length) sai('SHELL thiếu: ' + thieu.join(', '));
  if (thua.length) sai('SHELL thừa (index.html không dùng): ' + thua.join(', '));
  if (lap.length) sai('SHELL lặp: ' + lap.join(', '));
  if (tuongDoi.length) sai('SHELL có đường dẫn tương đối: ' + tuongDoi.join(', '));
  if (khongCo.length) sai('SHELL có file không tồn tại trong public/: ' + khongCo.join(', '));
  if (!thieu.length && !thua.length && !lap.length && !tuongDoi.length && !khongCo.length) ok(`SHELL khớp index.html: ${shell.length} mục, file nào cũng có`);
}
if (coFile('js/khoi-dong.js')) {
  if (readFileSync(join(PUB, 'js/khoi-dong.js'), 'utf8').includes('register("/sw.js")')) ok('js/khoi-dong.js đăng ký register("/sw.js")');
  else sai('js/khoi-dong.js phải đăng ký service worker bằng register("/sw.js")');
}

// ---------- 5. Thư mục output public/ (chỉ thư mục này được deploy) ----------
tieuDe('5. Thư mục output public/');
const tatCa = readdirSync(PUB, { recursive: true, withFileTypes: true }).filter((e) => e.isFile()).map((e) => join(e.parentPath ?? e.path, e.name).slice(PUB.length + 1));
const cam = tatCa.filter((f) => /\.md$/i.test(f) || /(^|\/)\.(dev\.vars|env)(\..*)?$/.test(f) || /(^|\/)\.wrangler\//.test(f));
if (cam.length) sai('public/ có file không được deploy (.md, khóa bí mật, .wrangler): ' + cam.join(', '));
else ok(`không có file .md, .dev.vars, .env hay .wrangler (${tatCa.length} file)`);

console.log(loi ? `\nKẾT QUẢ: ${loi} lỗi` : CHI_CAU_TRUC ? '\nKẾT QUẢ: ĐẠT (bước 4–5)' : '\nKẾT QUẢ: KHỚP với bản gốc');
process.exit(loi ? 1 : 0);
