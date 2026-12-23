# Việc còn lại

Lỗi và việc đã thấy nhưng chưa sửa. Sửa xong thì xóa dòng tương ứng.

## Đã sửa ngày 22/12/2026 (báo cáo kiểm tra, 22 mục)

Xóa phần này sau khi các nhánh đã gộp vào `main`.

- [x] Đợt 1, nhánh `sua-loi-1-2`: 1 nút `btn seal` bị bóp và nghiêng · 8 từ mới sai cấp · 10 lịch ôn lỗi cũ · 15 menu trái bị cắt · 16 tìm không dấu · 21 tương phản, cỡ nút chọn cấp
- [x] Đợt 2, nhánh `sua-loi-1-2`: 2, 12 Thi thử · 4 lên hộp quá nhanh · 5 ô tìm với bộ gõ · 9 nhãn số ngày · 11 câu thanh điệu 1 lựa chọn · 13 bấm đúp nút AI · 14 chữ đa âm · 17 nháp trang Nói · 18 nút "Xem đáp án"
- [x] Đợt 3: 3 model Groq (`sua-ai-groq`) · 6 nút Back, `#hash` (`dieu-huong-hash`) · 7 xuất, nhập, hoàn tác tiến độ (`sao-luu`)
- [x] Sau đợt 4, nhánh `sua-loi-4`: bảng "Thêm" trên điện thoại (bỏ trang Luyện) · đổi tên app · bỏ model qwen
- [x] Đợt 4, nhánh `sua-loi-4`: 19 hiệu ứng, giữ focus · 20 focus trong modal, nhãn nút × · 22 chuỗi ngày, "Xem thêm" ở sổ lỗi, Cmd+1

Chưa kiểm tra được: điện thoại thật (nhất là tải file sao lưu trên iPhone, iPad), bộ gõ thật, giọng đọc, offline, nút Back của điện thoại với bảng "Thêm".

## Sửa UX theo đợt (báo cáo ngày 23/12/2026, 20 mục)

### Trạng thái

Nhánh `sua-ux-dot-1`, tách từ `main`, đã duyệt để push và mở PR vào `main`, **chưa gộp**. Đã ghép `main` có thanh bên thu gọn (PR 11, `25e4e8b`) vào nhánh này.

| Đợt | Tình trạng | Commit |
|---|---|---|
| 1 | xong, đã duyệt | `fda235d` |
| 2 | xong, đã duyệt | `38904a4` |
| 3 | xong, đã duyệt | `d650d65` |
| 4 | xong, đã duyệt | `713d3cb` |
| 5 | xong, đã duyệt | `b920d70` |
| Bổ sung | Hoàn tác giữ lần sai mới, tương phản từ đang tra, nút ↶ trên màn hẹp | commit ngay sau `b920d70` |

- [x] Đợt 1: 1 "Ôn nhóm này" trộn mọi cấp · 2 bài Nói ở chặng phát âm · 3 pinyin trong câu quá nhỏ · 4 tắt pinyin thì mặt sau flashcard mất cách đọc
- [x] Đợt 2: chặng phát âm không tính cho HSK 2–4 · 5 mất bài khi đổi cấp lúc Thi thử, mất câu vừa gõ ở thẻ từ và viết theo tranh († đã tái hiện) · 6 máy không có giọng Trung thì trang Nghe im lặng († đã tái hiện)
- [x] Đợt 3: mất bài Nghe, Đọc khi đổi cấp, mất bài thi thử khi tải lại · 7 nút "Bước tiếp" · 8 Lộ trình, Tài liệu tự đổi cấp cả app · 9 từ mới chưa dạy đã hỏi · 10 hoàn tác lần chấm, "Đã nhớ" · 11 ô tra từ khuất ở bài đọc dài
- [x] Đợt 4: 12 mạng yếu thì app trắng († đã tái hiện trên Safari iOS 27.3) · 13 hủy gọi AI sau 30 giây, báo khi không lưu được · 14 trình đọc màn hình, bàn phím · 15 chữ mờ · 21 gỡ thẻ trên cấp · 22 lưu nháp Nghe, Đọc · 23 "Bước tiếp" chỉ dẫn về Ôn một lần mỗi ngày
- [x] Đợt 5: 16 trang Cài đặt (gia sư AI, hiển thị, sao lưu, xóa tiến độ) · 17 người mới không thấy "xong 1/3 bước", "HSK 1–1" thành "HSK 1" · 18 lời chào một lần mỗi ngày · 19 tên trang trên thẻ trình duyệt · 20 thay hết `confirm()` · nút Hoàn tác 30 giây, phím Z · tương phản pinyin thanh 1, 4, nhãn 男, dấu trạng thái AI · tải lại vẫn ở bài cấp khác, báo bài cấp khác làm dở · "Làm thêm" không trùng bước 3 · dấu câu không xuống đầu dòng trong bài đọc

### Việc còn mở của chuỗi sửa này

- [ ] Thử trên điện thoại thật (iPhone, Android): nút Hoàn tác trên thanh trên cùng, trang Cài đặt, xuất và nhập file sao lưu.
- [ ] Thử VoiceOver, TalkBack thật: lời đọc từ `#docLen`, mặt thẻ úp, nút Hoàn tác.
- [ ] Thử gia sư AI thật từ trang Cài đặt: lưu khóa, "Thử gia sư", hủy sau 30 giây.
- [ ] Sau khi push: thử link xem trước của Cloudflare (mất mạng, mạng yếu, cập nhật từ bản cũ lên `giasu-hsk-goc-v11`).

### Cách làm đã thống nhất

- Làm từng đợt trên cùng nhánh. Hết đợt thì báo cáo rồi **dừng, chờ duyệt**. Duyệt xong mới commit đợt đó, bằng đúng thông điệp người dùng đưa. Không push khi chưa được bảo.
- Lỗi có dấu † là nghi vấn: phải tái hiện được trên bản chưa sửa rồi mới sửa; không tái hiện được thì báo lại, đừng sửa.
- Số dòng trong báo cáo có thể đã lệch: tìm theo tên hàm hoặc selector.
- `.claude/launch.json` đang untracked: không commit. Không đổi cấu trúc `S` khi chưa cần; thêm trường thì dữ liệu cũ vẫn phải chạy.
- Sửa xong mục nào thì cập nhật mục đó ở đây; đổi hàm chung hoặc dữ liệu thì cập nhật `cau-truc.md`, `du-lieu.md`.

### Tiện ích dùng chung đã thêm

| Tên | File | Dùng khi |
|---|---|---|
| `hoi({ ten, mo, ok, huy }, xong)` | `loi.js` | hỏi xác nhận, thay `confirm()`; Esc, Back, bấm ra ngoài là không đồng ý |
| `doiCap(cấp)` | `loi.js` | mọi nút đổi cấp; còn bài làm dở thì hỏi trước (Đợt 2: Thi thử; Đợt 3 thêm Nghe, Đọc qua `baiDo`). Không gọi thẳng `setLevel` |
| `giongTT()` | `loi.js` | `co` / `cho` (chưa hết 3 giây chờ danh sách giọng) / `thieu` / `khong` (trình duyệt không hỗ trợ); hướng dẫn cài là `giongHTML` (`nghe.js`) |
| `nhap(k)`, `luuNhap(k, v)`, `xoaNhap(k, đã nộp)` | `loi.js` | nháp dạng chuỗi trong `S.drafts` |
| `cauDaLam()` | `thi-thu.js` | số câu đã làm của đề chưa nộp |
| `go(trang, { xem: cấp })`, `lvXem()` (Đợt 3) | `loi.js` | mở bài cấp khác mà không đổi cấp của app |
| `coHoanTac(chữ, từ, lam, veLai)`, `boHoanTac()` (Đợt 3) | `loi.js` | bọc thao tác chấm để có nút "Hoàn tác" (và phím Z) đến lần chấm kế tiếp, tối đa 30 giây; bản chụp chỉ ở bộ nhớ |
| `doCapKhac(tt)` (Đợt 5) | `loi.js` | báo "Bạn có bài HSK X làm dở" kèm nút mở; đặt sau `lvBarHTML()` ở trang có nháp theo cấp (`tt`: `"nghe-"`, `"doc-"`, `"thi-"`) |
| `phamVi(cấp)` (Đợt 5) | `loi.js` | chữ "HSK 1" hoặc "HSK 1–3" |
| `buocTiepHTML()` (Đợt 3) | `trang-chu.js` | chèn ở chỗ vừa xong bài; bước trong `sessionSteps()` phải khai `r` (các trang thuộc bước đó) |
| `luuBai(tt, st)`, `moBai(tt, bài)`, `docBaiDo(x, bài)`, `baiMo(…)` (Đợt 4) | `loi.js` | lưu, dựng lại, kiểm bản lưu, chọn bài mở đầu tiên của trang Nghe, Đọc (`tt`: `"nghe-"`, `"doc-"`) |
| `docLen(câu)`, thuộc tính `data-doc` (Đợt 4) | `loi.js` | đọc cho trình đọc màn hình; phần tử có `data-doc` tự được đọc khi vừa hiện sau `render()`. Chèn HTML ngoài `render()` thì gọi `docMoi()` |
| `goThe(chữ[])`, `hoanTacGo()` (Đợt 4) | `tien-do.js` | gỡ thẻ khỏi lịch ôn kèm lỗi "Quên chữ…", trả lại đúng phần đã gỡ |
| `luuDe()`, `moDe(x, cấp)` (Đợt 3) | `thi-thu.js` | lưu và dựng lại đề thi thử đang làm dở |

Khóa trong `S.drafts`:

| Khóa | Nội dung | Xóa khi |
|---|---|---|
| `<id đề>` (vd. `dv1`) | đoạn văn 5 bước, object | bấm "Viết lại từ đầu" (cố ý không tự xóa sau khi chấm) |
| `sp-<chỉ số trong SPEAKING>` | trang Nói, chuỗi | AI chấm xong |
| `tu-<chữ Hán>` | câu tự đặt ở thẻ từ, chuỗi | AI chấm xong |
| `tranh-<id đề>-<thứ tự>` | câu theo tranh, chuỗi | AI chấm xong |
| `nghe-<id bài>`, `doc-<id bài>` (Đợt 4) | bài Nghe, Đọc đang làm dở, `{ cau, plays, ans, ow }` | nộp bài, đồng ý đổi cấp |
| `thi-<cấp 1–4>` (Đợt 3) | đề thi thử đang làm dở, `{ L, cau, ans, qs }` | nộp bài, bỏ bài, đồng ý đổi cấp |

Thêm loại nháp mới thì phải khai tiền tố trong `docSaoLuu` (`tien-do.js`), không thì nhập file sao lưu sẽ bỏ nó. `S.road.phatAm` là `true` khi người học HSK 2–4 tự chọn học phát âm; chọn lại cấp thì xóa.

### Quyết định đã chốt

- "Ôn nhóm này" khi chưa chọn cấp: chỉ lấy từ có cấp ≤ cấp đang học; nhóm không có từ nào thì báo và chỉ chỗ chọn cấp.
- Chặng phát âm chỉ áp dụng khi đang học HSK 1, hoặc người học tự chọn. "Tự chọn" đang được hiểu là bấm "Học" ở một bước của Bước 0 trong Lộ trình.
- Thi thử: khóa cấp sau câu đầu; muốn đổi thì hỏi bằng `hoi`. Nghe, Đọc làm dở cũng hỏi như vậy.
- Bài của cấp khác ("Học" ở Lộ trình, "Luyện →" ở Tài liệu): mở bài, giữ nguyên cấp của app, không hỏi.
- Thi thử có nút "Bỏ bài, làm đề khác", hỏi trước bằng `hoi`.
- Nháp tự xóa sau khi chấm xong; AI lỗi thì giữ; sửa tiếp trong lúc chờ chấm thì giữ bản mới.

- **Gỡ thẻ trên cấp đã lỡ vào lịch ôn: nút ở trang Tiến độ (đã làm ở Đợt 4)**, app không tự gỡ. Bốn bước:
  1. Nút ở trang Tiến độ, hiện danh sách thẻ có cấp cao hơn cấp đang học để người học tự chọn, vì có người chủ động học trước cấp.
  2. Chọn sẵn nhóm mới chỉ bấm "Quên" (`right === 0`); các thẻ còn lại để người học tự tích.
  3. Lưu bản hiện tại trước khi gỡ, để hoàn tác được.
  4. Gỡ thẻ thì gỡ luôn lỗi "Quên chữ…" đi kèm trong sổ lỗi. Từ trở về "chưa học", gặp lại khi lên cấp.

  Bản lưu không phân biệt được "Khó" với "Nhớ" ở lần chấm đầu (đều `box` 1, `right` 1), nên chỉ `right === 0` là chắc chắn chưa từng nhớ. Hồ sơ thử 40 thẻ: 35 thẻ trên cấp, 8 thẻ mới chỉ bấm "Quên". Đếm trên máy thật (chỉ đọc): `Object.keys(S.words).filter(h => WORD[h]?.l > curLv() && !S.words[h].right).length`.

### Đang chờ người dùng quyết

Hiện không có việc nào.

### Cách thử

- **App HSK chạy ở cổng 8766. Cổng 8765 là app Gia sư IELTS, không đụng vào**, kể cả khi 8765 đang trống. Mở server: `npx http-server gia-su-hsk/public -p 8766 -a 127.0.0.1 -c-1`. `.claude/launch.json` cũng đã ghi 8766. Kiểm tra tên trang là "Gia Sư Của Em" trước khi thử.
- Service worker không đăng ký được trong trình duyệt của Claude. Thử bằng Safari trong iOS Simulator ở `http://localhost:8766`, tự gọi `navigator.serviceWorker.register("/sw.js")` vì app chỉ đăng ký khi có `https:`.
- Dùng origin `http://dotN.localhost:8766` (N là số đợt) để có **hồ sơ trống**. `127.0.0.1` và `localhost` có thể đang có tiến độ thật, đừng ghi hay xóa ở đó.
- Thử ở 320, 375 và 1280px: không tràn ngang, nút không khuất dưới thanh dưới. Đo vị trí, màu thì tắt hiệu ứng trước, không thì số đo sai. Mở Thi thử, Nghe, Đọc có bài làm dở rồi chuyển trang ngay trong cùng một lệnh thì chờ 50 ms, vì trang còn hẹn cuộn tới câu đang làm.
- Trong trang thử: chặn tiếng bằng `speechSynthesis.speak = () => {}`; giả lập AI bằng cách gán lại `callAI`, đừng gọi AI thật. Giọng giả không gán được vào `u.voice` (trình duyệt ném lỗi), đó không phải lỗi app.
- Thử cả tải lại trang thật, xuất rồi nhập file sao lưu, và dữ liệu cũ thiếu trường mới. Xong thì xóa `localStorage` của origin thử và tắt server.
- Ba script, đều phải ĐẠT: `node tools/kiem-tra-tach.mjs --cau-truc`, `node tools/kiem-tra-net.mjs` và `node tools/kiem-tra-hoan-tac.mjs`.
- Chưa thử được: điện thoại thật, trình đọc màn hình thật (VoiceOver, TalkBack), giọng đọc thật, AI thật. Safari mới thử phần `sw.js`.

### Mẫu báo cáo cuối mỗi đợt

```
# Báo cáo Đợt N
Trạng thái: nhánh, commit của đợt trước, đợt này đã commit / push chưa.
## Đã sửa            bảng: mục | file, hàm | kết quả (trước → sau); nêu phần làm thêm ngoài danh sách và lý do
## Đã kiểm tra       trường hợp đã thử, cỡ màn hình, origin, kết quả hai script; nói rõ phần nào là giả lập
## Lỗi †             cái nào tái hiện được, cái nào không (không tái hiện thì không sửa)
## Thay đổi dữ liệu  khóa mới trong S, dữ liệu cũ có chạy không, sao lưu / nhập có giữ không
## Rủi ro, việc còn lại   chưa thử được gì, thấy thêm gì, câu hỏi chờ quyết
Rồi dừng, chờ duyệt.
```

### Thấy thêm khi làm Đợt 1 đến 5, chưa sửa

- Câu tự đặt ở trang Ngữ pháp và chữ gõ ở "Viết chữ Hán theo pinyin" chỉ ở bộ nhớ: AI lỗi thì còn, tải lại trang thì mất.
- Mạng yếu đúng lúc app vừa có bản mới: một lần mở có thể trộn file mới và file cũ (`sw.js` lưu từng file); mở lại là hết.
- Sửa nghĩa, pinyin của một từ hoặc đáp án câu sắp xếp trong dữ liệu: đề thi thử đang làm dở có từ, câu đó không mở lại được, app ra đề mới (`moDe`, `js/thi-thu.js`).
- Nháp đoạn văn 5 bước không tự xóa sau khi chấm, vì người học còn sửa tiếp; xóa bằng nút "Viết lại từ đầu".
- Người học HSK 2–4 tự chọn học phát âm: mục "Làm thêm" ghi "Học 3 từ HSK 1 đầu tiên" nhưng mở từ của cấp đang học (`tasksToday`, `js/trang-chu.js`).
- Tên mục cài giọng ở trang Nghe (`giongHTML`, `js/nghe.js`) lấy theo tài liệu của hãng, chưa đối chiếu trên máy thật.

## Gia sư AI

- **Worker `gia-su-ai`** (mã không ở repo này) cần rà lại model. Worker đang công bố `openai/gpt-oss-120b`, model này còn chạy; danh sách dự phòng không xem được từ ngoài. Nếu trong mã có model ở cột trái thì đổi:

  | Đang ghi | Ngừng từ (gói free, developer) | Thay bằng |
  |---|---|---|
  | `llama-3.3-70b-versatile` | 16/8/2026 | bỏ nếu đã có `openai/gpt-oss-120b`, không thì thay bằng nó |
  | `llama-3.1-8b-instant` | 16/8/2026 | `openai/gpt-oss-20b` |
  | `qwen/qwen3-32b` | 17/7/2026 | bỏ |
  | `qwen/qwen3.6-27b` và mọi model qwen khác | 14/9/2026 | bỏ |

  Chỉ dùng, theo thứ tự: `openai/gpt-oss-120b` → `openai/gpt-oss-20b` (đã chốt, app cũng vậy). Chuyển model khi gặp 429, từ 500 trở lên, 404, hoặc 400 có `error.code` là `model_decommissioned` / `model_not_found`; 400 khác, 401, 403 thì báo lỗi ngay. Xóa `reasoning_format` nếu có: gpt-oss không nhận tham số này. Nguồn: console.groq.com/docs/deprecations, /docs/models, /docs/reasoning.
- Chú thích "~30 lượt/phút miễn phí" trong `gia-su-ai.js` và câu báo "chờ 1 phút" có thể đã cũ: trang giới hạn của Groq ghi 10 lượt/phút và 100 lượt/ngày cho các model này. Hết lượt theo ngày thì chờ 1 phút không đủ.

## Nội dung

- HSK 1, 2, 3 mỗi cấp chỉ có 1 bài nghe và 1 bài đọc (`LISTENING`, `READING` trong `data/ky-nang.js`), nên bước "Nghe" hằng ngày lặp lại cùng một bài. Cần soạn và duyệt thêm theo đợt.
- Ngữ pháp HSK 3 tăng từ 13 lên 19 bài (23/12/2026): ai đã xong 13/13 sẽ thấy bước Ngữ pháp HSK 3 trong Lộ trình thành chưa xong (13/19). Tiến độ cũ không mất.

## Ôn tập

- Cân nhắc hạ cấp các từ "đã thuộc" bị thổi phồng: trước ngày 22/12/2026, từ mới bấm "Dễ" 2 lần trong một ngày là lên hộp 4. Dữ liệu cũ đang giữ nguyên. Bản lưu không ghi lịch sử chấm nên chỉ đoán được từ dấu hiệu như `box >= 4` mà `right <= 2`.
- Chấm một thẻ từ ở "Ôn hôm nay" thì mọi lỗi về từ đó cũng lên hộp, kể cả lỗi chưa đến hạn (`rvGrade`, `js/on-tap.js`), giống lỗi 4 trước khi sửa.
- Câu thanh điệu trong Thi thử đôi khi chỉ có 3 lựa chọn thay vì 4 (khoảng 0,008% số lần với từ 1 âm tiết), do `toneVariants` chỉ thử 40 lần ngẫu nhiên.
- Nút "Ôn chữ hay quên" ở trang Tiến độ (`js/tien-do.js`, `data-revmist`) vẫn mở flashcard cũ (`startFlash("mistakes")`, 4 nút, chỉ ôn lỗi là từ có trong danh sách) chứ không mở màn "Ôn hôm nay". Giữ nguyên theo yêu cầu.

## Giao diện

- Chữ 学 trên logo có tương phản 3,59 (giữ nguyên theo yêu cầu, chỉ để trang trí).
- `.brand-mark`, `.top-mark` trong `app.css` không còn chỗ nào dùng.
- "Xóa toàn bộ tiến độ" không xóa bản lưu trước lần nhập file, nên nút "Hoàn tác lần nhập" vẫn còn.
- Mở app ở hai tab: tab cũ có thể ghi đè tiến độ của tab kia, kể cả bản vừa nhập từ file.
- Popup lời chào: trái tim, đường ECG và sticker chạy liên tục quá 5 giây (WCAG 2.2.2), chỉ dừng khi đóng popup hoặc máy bật giảm chuyển động. Có thể cho dừng sau vài vòng.

## Thấy thêm khi sửa báo cáo rà soát ngày 22/12/2026

- Viết đoạn văn: đoạn chưa sửa tay, sửa câu ở bước 3 rồi bấm thẳng "Chấm bài" thì hiện "Chưa có đoạn văn", vì đoạn chỉ được ghép khi vào bước 4 (`js/viet.js`).
- Viết đoạn văn: đoạn đã sửa tay thì câu sửa ở bước 3 không tự vào đoạn và app không nhắc.
- Khóa AI: nhãn vẫn ghi "chưa kiểm tra" sau khi "Thử gia sư" thành công (`chuaThu`, `js/gia-su-ai.js`).
- `logErrors`, `errListHTML` (`js/gia-su-ai.js`) ném lỗi nếu AI trả danh sách `loi` có phần tử null.
- Nhập file sao lưu có hơn 300 lỗi thì vẫn cắt theo vị trí, kể cả mục chưa sửa (`js/tien-do.js`). File do app xuất ra không quá 300 mục.

## Âm Hán Việt còn thiếu hoặc cần chuẩn hóa

- 22 từ và 1 chữ viết đang để trống âm Hán Việt, chờ duyệt: `huong-dan/han-viet-chua-chac.md`.
- 32 mục trong bài đọc (`READING`, `data/ky-nang.js`) không có trong danh sách từ nên ô tra chữ không hiện âm Hán Việt. Phần lớn là cụm (每天, 六点, 半个, 看了…) và tên riêng (王小明). Nếu cần thì thêm phần tử thứ 4 cho từng mục, soạn và duyệt theo đợt.
- 司 đọc "ty" trong 公司 nhưng "tư" trong 司机. Cả hai đều đúng, chưa thống nhất.
- 只 là một mục gộp hai cách đọc: zhǐ "chỉ" và zhī "chích" (lượng từ). Âm đang ghi "chỉ" theo pinyin của mục. Chờ chốt cách tách chữ đa âm.

## Luyện nét và nội dung chữ

- `data/tu-vung.js`: dòng 660 "thỉnh giả" nên là "thỉnh giá", 732 "ứng cai" → "ưng cai", 876 "phóng thử giả" → "phóng thử giá", 923 "hàn giả" → "hàn giá" (`am-chu.js` đã ghi giá, ưng). Chưa sửa vì ngoài việc được giao.
- `data/tu-vung.js` thiếu từ 换 (huàn, hoán, đổi; HSK 3) và 才 (cái, mới; HSK 3, là từ khóa của bài ngữ pháp `caijiu`).
- Âm có thể đổi, chờ chốt: 松 tùng / tông, 于 vu / ư, 圾 ngập / sắc, 调 diào điều / điệu, 使 shǐ trong 大使馆 đọc sứ.
- Tên nét nguồn không thống nhất, đang giữ theo cnchar: 撇折 hay 竖折 ở 车 东 互 发 舞 降 概 既; 竖钩 hay 弯钩 ở nét móc của 子 và 了.
- Bộ thủ theo Khang Hy nên có chữ khó nhận ra (为 举 主 bộ 丶; 买 书 习 bộ 乙; 去 参 bộ 厶; 离 bộ 禸).
- Đã dùng bút thì ngón tay bị bỏ qua đến hết lượt (ra vào lại tab mới dùng lại ngón tay). Lòng bàn tay chạm trước lần đầu dùng bút có thể bị chấm một nét sai.
- Mức Viết nhớ: menu trái, thanh dưới và logo luôn có sẵn 学 听 说 读 写 考 进 词 法 首 路 复 多, nên khi viết các chữ này vẫn nhìn thấy chữ ở menu.
- Viết đúng ở Luyện nét không tự gỡ chữ khỏi sổ lỗi.


## Ý tưởng tính năng (tham khảo web luyện HSK, 23/12/2026)

Chưa làm, chờ duyệt. Nguồn: Chinese Grammar Wiki (AllSet Learning), HSK Online, Hack Chinese, SuperChinese.

- Nghe chép chính tả: nghe câu trong `LISTENING`, gõ lại chữ Hán hoặc pinyin, chấm từng chữ.
- Thi thử có đồng hồ đếm ngược theo thời gian thật của đề HSK, hết giờ tự nộp.
- Bài "phân biệt cặp từ dễ nhầm" (还是/或者, 再/又, 才/就, 有点/一点) dạng chọn đáp án nhanh, gộp lỗi vào sổ lỗi.
- Ngữ pháp HSK 3 còn thiếu so với Chinese Grammar Wiki: 一…也/都不, từ để hỏi + 都, 刚 / 刚才 (刚 là HSK 4), 以后 / 后来, 极了, 向, 地.
- Theo dõi chuẩn HSK 3.0 (9 cấp): bảng đối chiếu từ HSK 2.0 cấp 1–4 sang cấp mới. Trước khi làm, đối chiếu thông báo chính thức: các trang luyện thi ghi kỳ thi HSK 3.0 đầu tiên là ngày 13/12/2026, cấp 1–4 cần 300 / 500 / 1.000 / 2.000 từ. Nếu đúng thì cấu trúc đề ở trang Tài liệu (`HSK_DOCS`) và Thi thử đang theo chuẩn cũ.
