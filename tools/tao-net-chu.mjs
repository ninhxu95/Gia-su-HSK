#!/usr/bin/env node
// Sinh gia-su-hsk/public/data/net-chu.js. Chạy: node tools/tao-net-chu.mjs
// Lấy nguồn trước (script không tải mạng), giải nén rồi đặt vào tools/.nhap/net/ (không commit):
//   npm pack hanzi-writer-data@2.0.1  → tools/.nhap/net/hanzi-writer-data/  (các <chữ>.json)
//   npm pack cnchar-order@3.2.6       → tools/.nhap/net/cnchar-order/       (cnchar.order.min.js)
//   https://www.unicode.org/Public/UCD/latest/ucd/Unihan.zip → tools/.nhap/net/unihan/
import fs from "node:fs";
import vm from "node:vm";
import zlib from "node:zlib";

const R = new URL("..", import.meta.url).pathname;
const N = R + "tools/.nhap/net/";
const OUT = R + "gia-su-hsk/public/data/net-chu.js";
const doc = f => fs.readFileSync(f, "utf8");
const loi = [];

// Danh sách chữ: gộp như đầu js/loi.js (RICH_WORDS, LIST_WORDS)
const ctx = vm.createContext({});
vm.runInContext(doc(R + "gia-su-hsk/public/data/tu-vung.js") + ";this.T=TOPICS;this.H=HSK_RAW", ctx);
const rich = ctx.T.flatMap(t => t.words.map(w => w.h));
const list = [1, 2, 3, 4].flatMap(l => (ctx.H[l] || "").trim().split("\n")
  .map(x => x.split("|").map(s => s.trim())).filter(([h, p]) => h && p).map(([h]) => h));
const CHU = [...new Set([...rich, ...list].join("").match(/\p{Script=Han}/gu))];

const od = doc(N + "cnchar-order/cnchar.order.min.js");
const lay = tu => { const i = od.indexOf("JSON.parse('", tu) + 12, j = od.indexOf("')", i); return [JSON.parse(od.slice(i, j)), j]; };
const [MA, het] = lay(0);
const [TEN] = lay(het);
const HOP_LE = new Set([..."abBcoOrfgjklsnziqtphmuEeYyVvWwXx"]);

const BO = {};
for (const m of doc(N + "unihan/Unihan_IRGSources.txt").matchAll(/^U\+([0-9A-F]+)\tkRSUnicode\t(\d+)/gm))
  BO[String.fromCodePoint(parseInt(m[1], 16))] = +m[2];

/* ---------- Tách mã gộp hai nét bằng hình học medians (trục y hướng lên) ---------- */
const dai = m => m.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - m[i][0], p[1] - m[i][1]), 0);
const TACH = {
  // 横撇 e / 横钩 E: phần sau góc trên-phải ngắn hơn nhiều so với phần ngang thì là móc
  e(m) {
    let g = 0; m.forEach((p, i) => { if (p[0] + p[1] > m[g][0] + m[g][1]) g = i; });
    return dai(m.slice(g)) < 0.45 * Math.hypot(m[g][0] - m[0][0], m[g][1] - m[0][1]) ? "E" : "e";
  },
  // 斜钩 y (cao) / 卧钩 Y (bè ngang)
  y(m) { const x = m.map(p => p[0]), y = m.map(p => p[1]); return Math.max(...x) - Math.min(...x) > 1.2 * (Math.max(...y) - Math.min(...y)) ? "Y" : "y"; },
  // 横折弯 V kết thúc đi ngang, 横折折 v kết thúc đi xuống
  v(m) { const a = m.at(-3), b = m.at(-1); return Math.abs(b[0] - a[0]) > Math.abs(b[1] - a[1]) ? "V" : "v"; },
  // 横折折折钩 w đi xa về bên phải điểm đầu, 横撇弯钩 W (阝) thì không
  w(m) { return m.at(-1)[0] - m[0][0] > 110 ? "w" : "W"; },
  // 竖折撇 x kết thúc đi xuống, 竖折折 X kết thúc đi ngang
  x(m) { const a = m.at(-2), b = m.at(-1); return a[1] - b[1] > 0 ? "x" : "X"; },
  // nguồn gộp 竖折 với 竖弯, 横折弯钩 với 横斜钩: nhóm còn lại đều ít, liệt kê (tra theo chữ + số nét)
  b(m, k) { return "四4 西5 酒8 酸5 醒5 尊7".split(" ").includes(k) ? "b" : "B"; },
  o(m, k) { return "飞1 气4 汽7 风2".split(" ").includes(k) ? "o" : "O"; },
};
// Chỗ hình học sai: "chữ + số thứ tự nét (từ 1)" → mã. Đều là 横钩 có phần xuống dài: 欠, 饣, 尔.
const NGOAI_LE = Object.fromEntries(
  "欢4 资4 次4 款10 歌12 饮5 羡10 歉12 嗽12 饭2 馆2 饱2 饺2 饼2 饿2 饮2 你4 您4".split(" ").map(k => [k, "E"]).concat([["牙2", "B"], ["呀5", "B"], ["穿7", "B"]])); // 牙: nguồn ghi 撇折, nét thật là 竖折
// Bộ thủ: giá trị thứ hai của Unihan, hợp với phần chữ người học nhìn thấy
const BO_SUA = { 视: 147, 亲: 117, 虑: 61, 最: 73, 养: 123 };
// radStrokes của nguồn tô một phần khác với bộ ghi trong thẻ; null: chữ không tách được bộ thành nét riêng
const RAD_SUA = { 务: [3, 4], 质: [4, 5, 6, 7], 难: [2, 3, 4, 5, 6, 7, 8, 9], 须: [3, 4, 5, 6, 7, 8], 将: [6, 7, 8], 单: [6, 7], 卫: [0, 1], 习: null, 书: null, 丽: null, 及: null };

const dong = [], nhom = {}, dung = new Set();
let tongNet = 0;
for (const c of CHU) {
  const f = N + "hanzi-writer-data/" + c + ".json";
  if (!fs.existsSync(f) || !MA[c]) { loi.push("thiếu dữ liệu nét/mã: " + c); continue; }
  const d = JSON.parse(doc(f));
  const n = d.strokes.length;
  if (MA[c].length !== n || d.medians.length !== n) loi.push(`lệch số nét ${c}: mã ${MA[c].length}, nét ${n}, median ${d.medians.length}`);
  const t = [...MA[c]].map((k, i) => {
    if (k === "d") return "k";
    const khoa = c + (i + 1);
    if (!d.medians[i] || !TACH[k] && !NGOAI_LE[khoa]) return k;
    const moi = NGOAI_LE[khoa] ?? TACH[k](d.medians[i], khoa);
    if (NGOAI_LE[khoa]) dung.add(khoa);
    (nhom[moi] ??= []).push(khoa);
    return moi;
  }).join("");
  for (const k of t) if (!HOP_LE.has(k)) loi.push(`mã lạ ${c}: ${k}`);
  if (!(BO[c] >= 1 && BO[c] <= 214)) loi.push("thiếu bộ thủ: " + c);
  const o = { strokes: d.strokes, medians: d.medians, radStrokes: c in RAD_SUA ? RAD_SUA[c] ?? undefined : d.radStrokes, t, b: BO_SUA[c] ?? BO[c] };
  dong.push(JSON.stringify(c) + ":" + JSON.stringify(o));
  tongNet += n;
}
for (const k in NGOAI_LE) if (!dung.has(k)) loi.push("ngoại lệ không khớp nét nào: " + k);

const dau = `/* FILE SINH TỰ ĐỘNG bởi tools/tao-net-chu.mjs, KHÔNG SỬA TAY.
   Dữ liệu nét: Make Me a Hanzi / hanzi-writer-data 2.0.1,
   © 1999 Arphic Technology Co., Ltd., © 2016 Shaunak Kishore,
   theo Arphic Public License (/data/ARPHICPL.TXT).
   Thay đổi so với bản gốc, ngày 2026-12-22: chỉ lấy chữ HSK 1–4, gộp thành một file, sửa radStrokes của 11 chữ (RAD_SUA trong script),
   thêm mã tên nét t (cnchar-order 3.2.6, MIT, © theajack; đã đổi/tách một số mã)
   và số bộ thủ b (Unihan, © Unicode, Inc.). */
`;
const ra = dau + "const NET_CHU = {\n" + dong.join(",\n") + "\n};\n";
const bytes = Buffer.byteLength(ra);
if (bytes > 3_000_000) loi.push("file quá 3.000.000 byte: " + bytes);

if (process.argv.includes("--nhom"))
  for (const k in nhom) console.log(`== ${k} ${TEN[k.toLowerCase()]?.name ?? ""} (${nhom[k].length}): ${nhom[k].join(" ")}`);
console.log(`chữ ${dong.length}/${CHU.length}, nét ${tongNet}, ${bytes} byte, gzip ${zlib.gzipSync(ra).length} byte`);
console.log("tách mã:", Object.entries(nhom).map(([k, v]) => k + "=" + v.length).join(" "), "· ngoại lệ:", dung.size);
if (loi.length) { console.error(loi.join("\n")); process.exit(1); }
fs.writeFileSync(OUT, ra);
