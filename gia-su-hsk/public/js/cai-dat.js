/* Trang Cài đặt: gia sư AI, hiển thị, sao lưu, xóa tiến độ. */

const CAI_DAT = [
  ["pinyin", "Pinyin trên chữ Hán", [[true, "Bật"], [false, "Tắt"]]],
  ["color", "Màu theo thanh điệu", [[true, "Bật"], [false, "Tắt"]]],
  ["theme", "Giao diện", [["light", "Sáng"], ["dark", "Tối"]]]
];
VIEWS.settings = () => `<div class="grid g2" style="align-items:start">
    ${aiConnectHTML()}
    <div class="card"><h3>Hiển thị</h3>${CAI_DAT.map(([k, ten, ds], i) => `<div class="row" style="justify-content:space-between;margin-top:10px"><span id="cd${i}">${ten}</span>
      <div class="seg" role="group" aria-labelledby="cd${i}">${ds.map(([v, t]) => `<button data-cd="${k}" data-v="${v}" class="${S.settings[k] === v ? "on" : ""}">${t}</button>`).join("")}</div></div>`).join("")}
      <div class="info-block small muted">Bấm vào bất kỳ chữ Hán nào để nghe. Phím tắt flashcard: Space lật, 1–4 chấm, Z hoàn tác.</div></div>
  </div>
  ${saoLuuHTML()}
  <div class="card row" style="margin-top:18px"><div style="flex:1;min-width:200px"><h3>Xóa toàn bộ tiến độ</h3><div class="small muted">Nên xuất file sao lưu trước. Cài đặt và khóa gia sư AI giữ nguyên.</div></div><button class="btn sm ghost" data-reset>Xóa tiến độ</button></div>`;
VIEWS.settings_after = v => {
  saoLuuAfter(v);
  v.querySelectorAll("[data-cd]").forEach(b => b.onclick = () => { const v = b.dataset.v;
    S.settings[b.dataset.cd] = { true: true, false: false }[v] ?? v; Store.save(); applySettings(); }); // không render(): có thể đang dán dở khóa AI
  v.querySelector("#aiSave").onclick = () => {
    S.settings.aiKey = v.querySelector("#aiKeyIn").value.trim();
    S.settings.aiUrl = v.querySelector("#aiUrlIn").value.trim().replace(/\/+$/, "");
    Store.save(); toast(S.settings.aiKey ? "Đã lưu khóa, chưa kiểm tra. Bấm “Thử gia sư” để thử." : "Đã lưu, đang kiểm tra kết nối…"); checkAI();
  };
  v.querySelector("#aiTest").onclick = () => aiRun(v.querySelector("#aiTestOut"), 'Trả lời đúng JSON: {"loi_chao":"一句中文问候","nghia":"nghĩa tiếng Việt"}',
    d => `<div class="small ok-t">✓ Gia sư trả lời: <span class="zh">${esc(d.loi_chao || "")}</span> · ${esc(d.nghia || "")}</div>`, "Đang hỏi thử gia sư…");
  v.querySelector("[data-reset]").onclick = () => hoi({ ten: "Xóa toàn bộ tiến độ?", mo: "Từ đã học, sổ lỗi, điểm và bài đang làm dở sẽ mất. Không hoàn tác được.", ok: "Xóa hết", huy: "Giữ lại" }, () => {
    boHoanTac(); const st = S.settings; S = DEFAULT_STATE(); S.settings = st; sub = {}; Store.save(); render(); localStorage.removeItem(KEY_TRUOC_GO);
    toast("Đã xóa toàn bộ tiến độ.");
  });
};
