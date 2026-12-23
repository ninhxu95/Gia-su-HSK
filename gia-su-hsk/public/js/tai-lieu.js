/* Trang Tài liệu HSK 1–4 và nút cài app (PWA). */

/* ============================================================
   TÀI LIỆU HSK 1–4: cấu trúc đề, ngữ pháp trọng tâm, mẹo ôn
   (theo chuẩn HSK 2.0 — mục tiêu 1.200 từ cho HSK 4)
   ============================================================ */
const HSK_DOCS = {
  1: { tu: 150, tong: "40 câu · khoảng 40 phút · 200 điểm, đạt từ 120",
    phan: [["Nghe", "20 câu · ~15 phút", "Nghe từ/câu ngắn, chọn tranh đúng hoặc đúng/sai"], ["Đọc", "20 câu · 17 phút", "Ghép tranh, chọn từ, ghép câu hỏi với câu trả lời"]],
    np: ["Câu chữ 是: 我是越南人", "有 / 没有: 我有一个哥哥", "Câu hỏi với 吗, 呢, 什么, 谁, 哪儿, 几, 多少", "Số đếm và lượng từ 个, 本, 岁, 块", "的 sở hữu: 我的书", "在 + nơi chốn: 我在家", "Động từ năng nguyện 会, 能, 想", "Phủ định 不 (hiện tại) và 没 (quá khứ)", "很 + tính từ; 太…了", "Nói giờ, ngày tháng: 三点十分, 五月八号"],
    meo: ["Học chắc pinyin và 4 thanh trước khi học nhiều chữ.", "Mỗi ngày 10 từ, nghe và đọc to theo máy.", "Đề HSK 1 có pinyin trên chữ Hán, nhưng hãy tập đọc không pinyin để quen mặt chữ."] },
  2: { tu: 300, tong: "60 câu · khoảng 55 phút · 200 điểm, đạt từ 120",
    phan: [["Nghe", "35 câu · ~25 phút", "Hội thoại ngắn, chọn tranh, đúng/sai, chọn đáp án"], ["Đọc", "25 câu · 22 phút", "Chọn từ điền chỗ trống, đúng/sai, ghép câu"]],
    np: ["So sánh 比: 今天比昨天热", "过 kinh nghiệm: 我去过北京", "着 trạng thái: 门开着", "正在…呢: 我正在吃饭呢", "要…了 (sắp): 要下雨了", "已经…了: 他已经走了", "Bổ ngữ trình độ 得: 他说得很好", "因为…所以…; 虽然…但是…", "别…了: 别说了", "离 khoảng cách; 从…到…", "Động lượng từ 次: 去过两次"],
    meo: ["Bắt đầu phân biệt 不 và 没, 二 và 两.", "Luyện nghe hội thoại ngắn mỗi ngày ở tốc độ 0.8x.", "Ghi lại các cặp trái nghĩa: 快/慢, 远/近, 贵/便宜."] },
  3: { tu: 600, tong: "80 câu · khoảng 90 phút · 300 điểm, đạt từ 180",
    phan: [["Nghe", "40 câu · ~35 phút", "Chọn tranh, đúng/sai, hội thoại ngắn và dài"], ["Đọc", "30 câu · 30 phút", "Ghép câu, chọn từ điền chỗ trống, đọc hiểu đoạn ngắn"], ["Viết", "10 câu · 15 phút", "Sắp xếp từ thành câu (5 câu) và viết chữ Hán theo pinyin (5 câu)"]],
    np: ["Câu chữ 把", "Câu bị động 被", "Bổ ngữ kết quả, xu hướng, khả năng", "越来越 / 越…越…", "一边…一边…", "除了…以外, 还/都…", "只有…才…", "不但…而且…", "如果…就…", "先…然后…", "又…又…", "一…就…", "A 跟 B 一样"],
    meo: ["Từ HSK 3 bắt đầu có phần Viết: tập viết tay các chữ hay gặp.", "Luyện sắp xếp câu mỗi ngày (trang Viết có dạng này).", "Học từ theo cặp: 以前/以后, 开始/结束."] },
  4: { tu: 1200, tong: "100 câu · khoảng 105 phút · 300 điểm, đạt từ 180",
    phan: [["Nghe", "45 câu · ~30 phút", "Đúng/sai theo câu, hội thoại ngắn, hội thoại và đoạn dài"], ["Đọc", "40 câu · 40 phút", "Chọn từ điền chỗ trống, sắp xếp 3 câu theo thứ tự, đọc hiểu đoạn văn"], ["Viết", "15 câu · 25 phút", "Sắp xếp từ thành câu (10 câu) và nhìn tranh dùng từ cho sẵn viết câu (5 câu)"]],
    np: ["不仅…而且/也…", "即使…也…", "无论/不管…都…", "既然…就…", "尽管…但是/可是…", "只要…就…", "由于… 因此…", "甚至, 竟然, 难道…吗", "连…都/也…", "对于 / 关于", "于是, 是否", "Bị động với 叫 / 让", "Bổ ngữ khả năng: 来得及 / 来不及, 受不了"],
    meo: ["Phần Đọc có dạng sắp xếp 3 câu: chú ý từ nối (首先, 然后, 所以, 但是).", "Phần Viết 2: viết câu đơn giản nhưng đúng, có dùng từ cho sẵn và miêu tả đúng tranh.", "Ôn 600 từ HSK 1–3 song song với 600 từ HSK 4 mới, đừng bỏ từ cũ."] }
};

/* Mục ngữ pháp nào có bài luyện trong trang Ngữ pháp */
const NP_GID = [[/Câu chữ 是/, "shi"], [/有 \/ 没有/, "you"], [/Câu hỏi với 吗/, "ma"], [/Phủ định 不/, "bumei"], [/的 sở hữu/, "de1"], [/在 \+ nơi chốn/, "zai"], [/会, 能, 想/, "neng"], [/很 \+ tính từ/, "hen"], [/Nói giờ/, "time"],
  [/比/, "bi"], [/过 kinh/, "guo"], [/着 trạng/, "zhe"], [/正在…呢/, "zhengzai"], [/要…了/, "yaole"], [/已经…了/, "le"], [/trình độ 得/, "de2"], [/因为…所以/, "yinwei"], [/离 khoảng cách/, "li"], [/别…了/, "bie"],
  [/把/, "ba"], [/被/, "bei"], [/Bổ ngữ (kết quả|khả năng)/, "buyu"], [/越来越/, "yue"], [/一边/, "yibian"], [/除了/, "chule"], [/只有/, "zhiyou"], [/不但/, "budan"], [/如果/, "ruguo"], [/先…然后/, "xian"], [/一…就/, "yijiu"], [/跟 B 一样/, "yiyang"],
  [/不仅/, "bujin"], [/即使/, "jishi"], [/无论/, "wulun"], [/既然/, "jiran"], [/尽管/, "jinguan"], [/只要/, "zhiyao"], [/竟然/, "jingran"], [/连…都/, "lian"], [/对于 \/ 关于/, "guanyu"], [/叫 \/ 让/, "rang"]];

function installHTML() {
  const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  return `<div class="card"><h3>📲 Cài lên iPad / điện thoại</h3>
    ${standalone ? `<div class="small ok-t">Bạn đang dùng bản đã cài. Học được cả khi mất mạng (trừ phần gia sư AI).</div>` : `
    <div class="small ink2" style="line-height:1.6">
      <b>iPad, iPhone (Safari):</b> mở trang này bằng Safari → bấm nút Chia sẻ <b>⬆︎</b> → <b>Thêm vào MH chính</b> → Thêm.<br>
      <b>Android (Chrome):</b> bấm ⋮ → <b>Cài đặt ứng dụng</b> (hoặc Thêm vào màn hình chính).<br>
      <b>Laptop (Chrome, Edge):</b> bấm biểu tượng cài đặt ở thanh địa chỉ.</div>
    ${installEvt ? `<button class="btn seal" id="installGo" style="margin-top:10px">Cài app ngay</button>` : ios ? `<div class="small muted" style="margin-top:8px">Trên iPad/iPhone chỉ cài được qua Safari.</div>` : ""}`}
    </div>`;
}

VIEWS.docs = () => {
  const l = sub.dl || curLv(), d = HSK_DOCS[l];
  const ws = ALL_WORDS.filter(w => w.l === l), m = ws.filter(w => isMastered(w.h)).length, lr = ws.filter(w => S.words[w.h]).length;
  return `<div class="tabs">${[1, 2, 3, 4].map(k => `<button class="${k === l ? "on" : ""}" data-dl="${k}">HSK ${k}</button>`).join("")}</div>
  <div class="grid g2" style="align-items:start">
    <div class="card">
      <p class="eyebrow">HSK ${l} · cộng dồn ${d.tu} từ</p>
      <h3 style="font-family:var(--display);font-size:24px">${d.tong}</h3>
      <table class="dtable"><thead><tr><th>Phần thi</th><th>Số câu · thời gian</th><th>Dạng bài</th></tr></thead>
        <tbody>${d.phan.map(([a, b, c]) => `<tr><td><b>${a}</b></td><td>${b}</td><td class="ink2">${c}</td></tr>`).join("")}</tbody></table>
      <div class="info-block"><p class="eyebrow">Từ mới của cấp này</p>
        <div class="row"><div class="stat-n">${m}<span class="small muted" style="font-family:var(--ui)"> / ${ws.length} đã thuộc · ${lr} đang học</span></div></div>
        <div class="bar"><i style="width:${ws.length ? m / ws.length * 100 : 0}%"></i></div>
        <div class="row" style="margin-top:12px"><button class="btn seal" data-dgo="list">Xem ${ws.length} từ HSK ${l}</button><button class="btn ghost" data-dgo="flash">Học 5 từ mới HSK ${l}</button></div></div>
    </div>
    <div>
      <div class="card"><p class="eyebrow">Ngữ pháp trọng tâm</p>
        <ul class="np">${d.np.map(x => { const g = NP_GID.find(([re]) => re.test(x));
          return `<li>${esc(x)}${g ? ` <button class="pill ok" data-gram="${g[1]}" style="border:0">Luyện →</button>` : ""}</li>`; }).join("")}</ul></div>
      <div class="card" style="margin-top:18px"><p class="eyebrow">Mẹo ôn thi</p><ul class="np">${d.meo.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>
    </div>
  </div>
  <div class="grid g2" style="margin-top:18px;align-items:start">${aiConnectHTML()}${installHTML()}</div>`;
};
VIEWS.docs_after = v => {
  v.querySelectorAll("[data-dl]").forEach(b => b.onclick = () => { sub.dl = +b.dataset.dl; render(); });
  v.querySelectorAll("[data-dgo]").forEach(b => b.onclick = () => { sub.lv = sub.dl || curLv(); sub.topic = "all"; sub.q = ""; sub.vlimit = PAGE;
    if (b.dataset.dgo === "flash") startFlash("new"); else go("vocab", { vtab: "list" }); });
  v.querySelectorAll("[data-gram]").forEach(b => b.onclick = () => { const g = GRAMMAR.find(x => x.id === b.dataset.gram);
    const mo = () => go("grammar", { gid: b.dataset.gram });
    if (g && g.lv !== curLv()) doiCap(g.lv, mo); else mo(); });
  const ig = v.querySelector("#installGo"); if (ig) ig.onclick = async () => { installEvt.prompt(); await installEvt.userChoice; installEvt = null; render(); };
  const as = v.querySelector("#aiSave");
  if (as) as.onclick = () => {
    S.settings.aiKey = v.querySelector("#aiKeyIn").value.trim();
    S.settings.aiUrl = v.querySelector("#aiUrlIn").value.trim().replace(/\/+$/, "");
    Store.save(); toast(S.settings.aiKey ? "Đã lưu khóa, chưa kiểm tra. Bấm “Thử gia sư” để thử." : "Đã lưu, đang kiểm tra kết nối…"); checkAI();
  };
  const at = v.querySelector("#aiTest");
  if (at) at.onclick = () => aiRun(v.querySelector("#aiTestOut"), 'Trả lời đúng JSON: {"loi_chao":"一句中文问候","nghia":"nghĩa tiếng Việt"}',
    d => `<div class="small ok-t">✓ Gia sư trả lời: <span class="zh">${esc(d.loi_chao || "")}</span> · ${esc(d.nghia || "")}</div>`, "Đang hỏi thử gia sư…");
};

/* ---------- Cài app (PWA) ---------- */
let installEvt = null;
addEventListener("beforeinstallprompt", e => { e.preventDefault(); installEvt = e; if (route === "docs") render(); });

