# Dữ liệu

Dữ liệu nằm trong `gia-su-hsk/public/data/*.js`, là các hằng JavaScript thường. Thứ tự nạp và file nào dùng gì: `huong-dan/cau-truc.md`.

## Quy ước chung

- **Pinyin có dấu thanh, tách từng âm tiết bằng dấu cách**, số âm tiết = số chữ Hán (không tính dấu câu), để hiện pinyin trên từng chữ: `"jiè shào"` cho `介绍`. Không đổi sang pinyin số (`jie4`) hay ngược lại.
- Chữ Hán giản thể. Nghĩa và giải thích bằng tiếng Việt.
- `l` / `lv` = cấp HSK (1–4), theo danh sách HSK 2.0 (`LV_GOAL`: 150 / 300 / 600 / 1200 từ cộng dồn). Ngoại lệ: 18 từ thông dụng không thấy trong danh sách của app (你好, 没有, 每天, lượng từ 杯 支 部 名…) nằm ở **cuối** `HSK_RAW[1]`, nên HSK 1 có 168 từ. Từ đã thuộc cấp khác thì giữ cấp, chỉ dùng trong bài học HSK 1.
- **Không đổi `id` hay chữ Hán của mục đã có, không đổi thứ tự bài**: tiến độ lưu theo đó (xem bảng cuối).

## Từ vựng — `data/tu-vung.js`

**`HSK_RAW[1..4]`**: danh sách từ, mỗi dòng một từ, các trường cách nhau bằng `|`:

```
chữ Hán|pinyin|âm Hán Việt|nghĩa
介绍|jiè shào|giới thiệu|giới thiệu
```

`HSK_RAW[4]` có hai đoạn (`=` rồi `+=`). Thêm từ: thêm dòng vào đúng cấp.

**Âm Hán Việt (`hv`) là tùy chọn**: chưa chắc thì để trống (`我|wǒ||tôi`), không đoán, và ghi chữ đó vào `huong-dan/han-viet-chua-chac.md`. Trống thì app ẩn dòng Hán Việt. Âm phải theo đúng cách đọc của chữ trong từ đó (chữ đa âm: 长 trường / trưởng, 乐 lạc / nhạc…).

**`TOPICS`**: từ chi tiết theo chủ đề. Từ trùng chữ với `HSK_RAW` thì bản trong `TOPICS` được giữ.

```js
{ id: "banthan", ten: "Bản thân & gia đình", icon: "家", words: [
  { h:"介绍", p:"jiè shào", hv:"giới thiệu", n:"giới thiệu", l:2,
    vd:{ h:"câu ví dụ", p:"pinyin câu", n:"nghĩa câu" },
    cum:["自我介绍 — tự giới thiệu"],   // cụm hay đi kèm
    bo:"介 = 人 (người) + …",           // tách bộ thủ
    meo:"mẹo nhớ" } ] }
```

**`LOOKALIKES`**: cặp chữ dễ nhầm.

## Phát âm — `data/phat-am.js`

`TONE_TABLE` (bảng 4 thanh, chữ đại diện để máy đọc), `INITIALS`, `FINALS`, `CONFUSABLE` (cặp âm dễ nhầm), `SANDHI` (biến điệu).

## Ngữ pháp — `data/ngu-phap.js`

`GRAMMAR` (8 bài gốc, gán cấp bằng `LV_OF`), `G12` (HSK 1–2), `G34` (HSK 3–4). Khối cuối file gộp `G12`, `G34` vào `GRAMMAR` rồi xếp theo cấp.

```js
{ id:"shi", lv:1, ten:"Câu chữ 是", tag:"是", ct:"A + 是 + B",
  gt:"giải thích (được dùng HTML <b>)", luu:["lưu ý"],
  vd:[{ h, p, n }],
  bt:[{ words:["mảnh", …], dap:"đáp án", alt:["đáp án khác cũng đúng"] }] }
```

## Kỹ năng — `data/ky-nang.js`

- `WRITING.sapxep` / `tranh` / `doan` / `chuhan`: đề viết. `sapxep`: `{ id, ten, items:[{ words, dap }] }`; `chuhan`: `{ id, lv, ten, items:[{ s:"câu có ___", p, a, n, hv? }] }` (`hv` tùy chọn; không có thì lấy `WORD[a].hv`, hiện sau khi bấm Kiểm tra); `doan`: `{ id, ten, de, … }`.
- `SPEAKING`: `{ chu, q:{ h, p, n }, tu:[…] }`.
- `LISTENING`: `{ id, ten, chu, lines:[{ ai:"nam"|"nu", h, p, n }], … }`; câu hỏi `mc` (chọn đáp án) hoặc `fill` (điền từ).
- `READING`: `{ id, ten, chu, t:[[chữ, pinyin, nghĩa, hv?] | "dấu câu"], … }` (phần tử thứ 4 là âm Hán Việt, tùy chọn; không có thì lấy `WORD[chữ].hv`, hiện ở ô tra chữ); câu hỏi `mc`, `tf`, `word`, `order`.
- Khối cuối file gắn `lv` cho bài cũ và `unshift` bài cho người mới. Bài mới thêm vào cuối danh sách tương ứng (`push`), không chèn giữa: nháp câu nói lưu theo chỉ số trong `SPEAKING`.

## Thêm lời chào — `data/loi-chao.js`

- Chép câu mẫu ở đầu file, dán vào **cuối** `LOI_CHAO`, sửa nội dung. Không cần sửa code: app tự đếm số câu.
- Mỗi câu: `{ zh, py, vi, buoi, icon }`. `icon` là một emoji hiện giữa trái tim đang đập của popup; bỏ trống thì dùng 💕. `buoi: null` là câu chung (dùng mọi lúc); `"sang"`, `"trua"`, `"chieu"`, `"toi"`, `"khuya"` là câu theo buổi (giờ của từng buổi ở `buoiCua`, `js/trang-chu.js`).
- `S.lastGreeting` lưu **chỉ số** câu vừa hiện: chỉ thêm câu vào cuối, không xóa hay đổi thứ tự (đổi thì chỉ lệch một lần chống lặp, không mất tiến độ). Chỉ số vượt quá số câu thì app bỏ qua.

## Luyện nét — `data/net-chu.js`, `ten-net.js`, `am-chu.js`

**`NET_CHU[chữ]`** (mọi chữ Hán trong `TOPICS` và `HSK_RAW`): `{ strokes, medians, radStrokes?, t, b }`. `strokes`, `medians`, `radStrokes` theo định dạng Hanzi Writer (`radStrokes`: chỉ số nét thuộc bộ thủ, từ 0); `t` là chuỗi mã tên nét, mỗi nét một ký tự (khóa của `TEN_NET`); `b` là số bộ thủ Khang Hy (khóa của `BO_THU`).

- Sinh bằng script, **không sửa tay**: `node tools/tao-net-chu.mjs` (thêm `--nhom` để xem các nét được tách mã). Script không tải mạng: lấy nguồn về `tools/.nhap/net/` trước, theo chú thích đầu script.
- Giới hạn 3.000.000 byte, quá thì script báo lỗi và không ghi file.
- Sửa chỗ nguồn sai trong script: `NGOAI_LE` (`"chữ + số nét từ 1"` → mã nét), `BO_SUA` (chữ → số bộ), `RAD_SUA` (chữ → `radStrokes`; `null` là không tô). Sửa xong sinh lại; đổi các bảng này thì cập nhật cả câu ghi thay đổi ở đầu file (trong script) và `giay-phep.md`.

**`TEN_NET`** (`ten-net.js`): mã → `[tên Trung, tên Việt]`. **`BO_THU`** (cùng file): số bộ → `[chữ bộ (kèm biến thể), âm Hán Việt, nghĩa]`.

**`AM_CHU_RAW`** (`am-chu.js`, soạn và duyệt tay): mỗi dòng `chữ|pinyin|Hán Việt`, cho chữ không phải từ đơn và âm thêm của chữ từ đơn (âm chính lấy ở `WORD[chữ]`). Chữ đa âm nhiều dòng, âm hay gặp đứng trước. Chưa chắc Hán Việt thì để trống và ghi vào `han-viet-chua-chac.md`.

**Khi thêm từ có chữ mới vào `tu-vung.js`:**

1. Chạy lại `node tools/tao-net-chu.mjs`.
2. Chữ không phải từ đơn (hoặc có âm mới): thêm dòng vào `am-chu.js`.
3. Bộ thủ chưa có trong `BO_THU`: thêm vào `ten-net.js`.
4. Chạy `node tools/kiem-tra-net.mjs`, rồi tăng `CACHE`. `net-chu.js` ở kho riêng nhưng vẫn được lấy mạng trước, nên có mạng là nhận bản mới.

## Tiến độ lưu theo gì

| Trường trong `S` | Khóa |
|---|---|
| `words` | chữ Hán (`h`) |
| `extra` | chữ Hán (thẻ từ gia sư AI soạn) |
| `done` | `"g-" + id` bài ngữ pháp; `id` bài nghe / đọc |
| `drafts` | `id` đề đoạn văn; `"sp-" + chỉ số` câu trong `SPEAKING`; `"tu-" + chữ Hán` câu tự đặt ở thẻ từ; `"tranh-" + id đề + "-" + thứ tự` câu theo tranh. Ba loại này là chuỗi, tự xóa khi AI chấm xong; `"thi-" + cấp` đề thi thử đang làm dở (`{ L, cau, ans, qs }`, xóa khi nộp hoặc bỏ bài; đọc và kiểm bằng `moDe`, `js/thi-thu.js`); `"nghe-" + id`, `"doc-" + id` bài Nghe, Đọc đang làm dở (`{ cau, plays, ans, ow }`, xóa khi nộp; đọc và kiểm bằng `docBaiDo`, `js/loi.js`); thêm tiền tố mới thì thêm vào `docSaoLuu` |
| `days` | ngày `YYYY-MM-DD` → các bộ đếm (chỉ nhận số); `dichOn`: đích của bước Ôn, chốt khi quay lại ôn trong ngày; `chao`: 1 khi hôm đó đã hiện lời chào |
| `road` | `id` bước lộ trình; `phatAm: true` khi người học HSK 2–4 tự chọn học phát âm |
| `net` | chữ Hán (một chữ) |
| `mistakes` | `item` (chữ, câu); `id` dùng cho lịch ôn (`box`, `due`) |
| `lastGreeting` | chỉ số trong `LOI_CHAO` |

Đổi một khóa trong bảng là người học mất phần tiến độ đó.

## File sao lưu tiến độ — `js/tien-do.js`

Trang Cài đặt xuất `giasu-hsk-YYYY-MM-DD.json`:

```js
{ "app": "giasu-hsk", "v": 1, "ngay": "YYYY-MM-DD", "data": { /* như S, không có settings.aiKey, settings.aiUrl */ } }
```

- Nhập là thay toàn bộ, giữ `aiKey` / `aiUrl` của máy, rồi tải lại trang. `docSaoLuu` kiểm kiểu: sai khung (`app`, `v` > 1, `data`, cả phần sai kiểu, file trên 5 MB) thì từ chối; mục lẻ sai thì bỏ và báo số mục.
- **Thêm trường vào `DEFAULT_STATE` thì thêm vào `docSaoLuu`**, không thì trường đó mất khi nhập. Đổi định dạng không tương thích thì tăng `v`.
- Trước khi nhập, tiến độ hiện tại được lưu ở khóa `localStorage` `giasu_hsk4_v1_truoc_nhap` (cùng khung, `ngay` là ngày giờ ISO, không có khóa AI). Chỉ giữ bản ngay trước lần nhập gần nhất; hoàn tác xong thì xóa.
- Trước khi gỡ thẻ trên cấp, bản hiện tại được lưu ở `giasu_hsk4_v1_truoc_go` (cùng khung, thêm `go`: các chữ đã gỡ). Hoàn tác chỉ trả lại thẻ đã gỡ và lỗi "Quên chữ…" của chúng, phần học sau đó giữ nguyên. Xóa khi hoàn tác xong hoặc khi xóa toàn bộ tiến độ.
