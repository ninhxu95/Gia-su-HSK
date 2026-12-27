# Cấu trúc dự án

## Cây thư mục

```
CLAUDE.md                   quy tắc làm việc, đọc trước tiên
.claude/settings.json       chặn git push, chặn đọc .env / .dev.vars (không sửa)
huong-dan/
  cau-truc.md               file này
  du-lieu.md                định dạng dữ liệu, cách thêm từ / bài mới
  deploy.md                 deploy Cloudflare Pages, kiểm tra sau deploy
  viec-con-lai.md           lỗi và việc đã thấy nhưng chưa sửa
  han-viet-chua-chac.md     âm Hán Việt đang để trống, chờ duyệt
  giay-phep.md              giấy phép thư viện và dữ liệu bên ngoài
tools/
  kiem-tra-tach.mjs         script kiểm tra (xem mục Kiểm tra)
  tao-net-chu.mjs           sinh data/net-chu.js (xem du-lieu.md)
  kiem-tra-net.mjs          tự kiểm tab Luyện nét
  kiem-tra-hoan-tac.mjs     tự kiểm Hoàn tác lần chấm (giữ lần sai mới)
  thu-an-top.mjs            giả lập cuộn: đầu trang ẩn/hiện, ô tìm ở đầu trang (khoi-dong.js)
  .goc/index.html           bản index.html gốc trước khi tách — chỉ có trên máy, không commit
  .nhap/                    file nháp của subagent — không commit
gia-su-hsk/
  public/                   ← THƯ MỤC OUTPUT CỦA CLOUDFLARE PAGES (chỉ thư mục này được deploy)
    index.html              chỉ có <head>, khung <body>, các thẻ <link> và <script src>
    app.css                 toàn bộ giao diện (biến màu, sáng/tối, bố cục, từng trang, mobile)
    data/
      tu-vung.js            TOPICS (từ chi tiết theo chủ đề), LOOKALIKES, HSK_RAW[1..4]
      phat-am.js            TONE_TABLE, INITIALS, FINALS, CONFUSABLE, SANDHI
      ngu-phap.js           GRAMMAR, G12, G34; khối gộp G12 + G34 vào GRAMMAR, xếp theo cấp
      ky-nang.js            WRITING, SPEAKING, LISTENING, READING; khối gắn lv + bài cho người mới
      loi-chao.js           LOI_CHAO: lời chào hiện trong popup khi mở app (câu chung + câu theo buổi)
      ten-net.js            TEN_NET (tên nét), BO_THU (bộ thủ)
      am-chu.js             AM_CHU_RAW: pinyin, âm Hán Việt của chữ lẻ
      net-chu.js            NET_CHU: dữ liệu nét (sinh tự động, ~2,6MB, nạp động)
      ARPHICPL.TXT          giấy phép của dữ liệu nét, phải đi kèm net-chu.js
    js/
      loi.js                lõi: KEY, GOAL_WORDS, INTERVALS, ALL_WORDS, WORD, $, esc, DEFAULT_STATE,
                            S, Store, mergeState, pinyin (toneOf, rubyHTML), giọng đọc (speak),
                            toast, ôn từ (isDue, nextSched, nextDays, gradeWord), ôn sổ lỗi (isMistDue, gradeMistake), ghép câu (owHTML, orderCheck),
                            speakSeq, giongTT, nháp (nhap, luuNhap, xoaNhap), ICON (biểu tượng menu), NAV, VIEWS, hashRoute, openRoute, go, render, modal (moModal, goModal, hoi), hoàn tác (coHoanTac, boHoanTac), bảng "Thêm" (moThem), giữ focus
                            (nhoFocus, traFocus), câu hỏi Nghe/Đọc (questionHTML…),
                            cấp đang học (LV_WORDS, byLv, lvBarHTML, lvXem, setLevel, doiCap, baiDo)
      gia-su-ai.js          gia sư AI: DEFAULT_AI_URL, PROVIDERS, checkAI, callAI, aiRun, TUTOR,
                            correctPrompt/HTML, gradePrompt/HTML, aiConnectHTML, updateTutor
      trang-chu.js          lời chào: buoiCua, pickGreeting, showGreeting (popup); VIEWS.home (buổi học hôm nay: sessionSteps, SESSION_SIZE, buocTiepHTML; làm thêm: extraTasks)
      phat-am.js            VIEWS.pinyin
      tu-vung.js            VIEWS.vocab, openWord + closeModal (modal chi tiết từ), flashcard
      ngu-phap.js           VIEWS.grammar
      noi.js                VIEWS.speaking
      luyen-net.js          tab Luyện nét: netHTML, netAfter, tải lười (taiNet), chấm nét
      viet.js               VIEWS.writing, đoạn văn 5 bước, tab Luyện nét
      nghe.js               VIEWS.listening
      doc.js                VIEWS.reading
      tai-lieu.js           VIEWS.docs, HSK_DOCS, nút cài app (installEvt)
      lo-trinh.js           VIEWS.roadmap, ROAD, currentStage, roadCardHTML
      thi-thu.js            VIEWS.mock
      tien-do.js            VIEWS.progress, sổ lỗi, gỡ thẻ trên cấp, sao lưu (saoLuuHTML, saoLuuAfter, docSaoLuu)
      cai-dat.js            VIEWS.settings: kết nối gia sư AI, hiển thị (CAI_DAT), sao lưu, xóa tiến độ
      on-tap.js             VIEWS.review (màn Ôn hôm nay: từ + sổ lỗi đến hạn, 3 nút), reviewQueue
      khoi-dong.js          gắn nút đầu trang, ô tìm, ẩn đầu trang khi cuộn (body.an-top), nạp tiến độ, render() đầu tiên, checkAI(), showGreeting(), register("/sw.js")
    js/vendor/              hanzi-writer.min.js (thư viện ngoài, không sửa, nạp động)
    sw.js                   service worker (cache để chạy offline)
    manifest.webmanifest    thông tin cài app (PWA)
    icon.svg, icon-maskable.svg
    apple-touch-icon.png    180×180, xuất từ icon-maskable.svg (phủ kín, iOS tự bo góc)
```

## Thứ tự nạp script (bắt buộc)

Script thường (không `type="module"`): mọi file dùng chung một phạm vi toàn cục, nên mỗi tên `const`/`let`/`function` chỉ khai báo ở **một** file. Đường dẫn luôn tuyệt đối.

| # | File | Cần có sẵn khi nạp |
|---|---|---|
| 1 | `/data/tu-vung.js` | — |
| 2 | `/data/phat-am.js` | — |
| 3 | `/data/ngu-phap.js` | — |
| 4 | `/data/ky-nang.js` | — |
| 5 | `/data/loi-chao.js` | — |
| 6 | `/data/ten-net.js` | — |
| 7 | `/data/am-chu.js` | — |
| 8 | `/js/loi.js` | `TOPICS`, `HSK_RAW` (tạo `ALL_WORDS`, `WORD` ngay khi nạp) |
| 9 | `/js/gia-su-ai.js` | — |
| 10–24 | `/js/trang-chu.js` → `phat-am.js` → `tu-vung.js` → `ngu-phap.js` → `noi.js` → `luyen-net.js` → `viet.js` → `nghe.js` → `doc.js` → `tai-lieu.js` → `lo-trinh.js` → `thi-thu.js` → `tien-do.js` → `cai-dat.js` → `on-tap.js` | `VIEWS` (từ `loi.js`); `phat-am.js` cần `TONE_TABLE`; `luyen-net.js` cần `ALL_WORDS`, `isHan` (`loi.js`) và `AM_CHU_RAW` ngay khi nạp |
| 25 | `/js/khoi-dong.js` | tất cả file trên |

`/data/net-chu.js` và `/js/vendor/hanzi-writer.min.js` **không** nằm trong `index.html`: `taiNet()` (`js/luyen-net.js`) chèn thẻ `<script>` khi mở tab Luyện nét lần đầu.

Chỉ phần chạy ngay khi nạp (khai báo `const` tính từ dữ liệu, gán `VIEWS.x`) mới phụ thuộc thứ tự. Lời gọi hàm bên trong hàm chỉ chạy sau `khoi-dong.js`, lúc đó mọi file đã nạp xong.

## File gọi chéo

Ngoài `loi.js` và `data/` (file nào cũng dùng), các file gọi tên khai báo ở file khác:

| File | Dùng từ |
|---|---|
| `loi.js` | `gia-su-ai.js`: `aiUrl`, `aiKey`, `aiStatusHTML`, `updateTutor` · `tu-vung.js`: `closeModal` |
| `trang-chu.js` | `gia-su-ai.js`: `aiStatus`, `aiStatusHTML` · `lo-trinh.js`: `currentStage`, `roadCardHTML` · `tu-vung.js`: `openWord`, `startFlash`, `closeModal` · `on-tap.js`: `reviewQueue`, `newRv` |
| `tu-vung.js` | `gia-su-ai.js`: `aiRun`, `logErrors`, `TUTOR`, `correctPrompt`, `correctionHTML` |
| `ngu-phap.js` | `gia-su-ai.js`: `aiCache`, `aiRun`, `logErrors`, `sentenceLine`, `correctPrompt`, `correctionHTML` |
| `noi.js` | `gia-su-ai.js`: `aiCache`, `aiRun`, `logErrors`, `sentenceLine`, `gradePrompt`, `gradeHTML` |
| `viet.js` | `gia-su-ai.js`: `aiCache`, `aiRun`, `logErrors`, `TUTOR`, `correctPrompt`, `correctionHTML`, `gradePrompt`, `gradeHTML` · `luyen-net.js`: `netHTML`, `netAfter` |
| `luyen-net.js` | `viet.js`: `writingCtx` · `trang-chu.js`: `motionOK` · `vendor/`: `HanziWriter` · `data/net-chu.js`: `NET_CHU` (hai file nạp động) |
| `nghe.js` | `gia-su-ai.js`: `sentenceLine` |
| `doc.js` | `tu-vung.js`: `openWord` |
| `tai-lieu.js` | `tu-vung.js`: `startFlash` |
| `lo-trinh.js` | `gia-su-ai.js`: `updateTutor` · `tu-vung.js`: `startFlash` |
| `tien-do.js` | `tu-vung.js`: `openWord`, `startFlash`, `PAGE` · `gia-su-ai.js`: `aiKey` · `viet.js`: `STEPS` |
| `cai-dat.js` | `gia-su-ai.js`: `aiConnectHTML`, `checkAI`, `aiRun` · `tien-do.js`: `saoLuuHTML`, `saoLuuAfter`, `KEY_TRUOC_GO` |
| `on-tap.js` | `tien-do.js`: `MTYPE` · `tu-vung.js`: `openWord` |
| `khoi-dong.js` | `gia-su-ai.js`: `checkAI`, `updateTutor` · `tu-vung.js`: `closeModal` · `trang-chu.js`: `showGreeting` |

Đổi tên hay chuyển một hàm trong bảng này thì sửa mọi file đang gọi nó và cập nhật bảng.

## Địa chỉ trang

- Mỗi trang có địa chỉ `#<id trong NAV>` (`#vocab`, `#mock`…); `hashRoute()` đọc hash, trống hoặc lạ thì về `home`. Đổi `id` trong `NAV` là hỏng link và lịch sử cũ.
- Chuyển trang luôn qua `go(id, opts)`: ghi một mục lịch sử (`pushState`), tới trang đang mở thì không ghi. Back, Forward, sửa hash bằng tay đi qua `popstate`: khác trang thì gỡ `#modal` rồi vẽ trang; cùng trang thì chỉ đóng modal như bấm nút ×. Không gán `route` trực tiếp, trừ lần đọc hash đầu tiên trong `khoi-dong.js`.
- Thanh dưới trên điện thoại: các mục `bottom: 1` trong `NAV` và ô "Thêm" (sáng khi trang đang mở không có trên thanh). "Thêm" mở `moThem()`: khung nổi cách mép 12px cùng màu thanh nổi (`--thanh`), mỗi mục một viên thuốc, mục đang mở là viên trắng, theo ngăn kéo của repo Rad-Viet; trượt từ dưới lên, chỉ `.them-ds` cuộn còn đầu bảng và nút màu đứng yên; liệt kê mọi mục của `NAV`, nên thêm trang vào `NAV` là có ở cả menu trái lẫn bảng này; cuối bảng có nút bật/tắt màu thanh điệu (`doiMau` ở `khoi-dong.js`, vì `#colorBtn` bị ẩn trên màn hẹp). Bảng "Thêm" và thẻ từ (`openWord`) có một mục lịch sử riêng (`moModal(bg, true)`, `history.state.them`) để Back chỉ đóng modal; chọn trang thì `go()` thay mục đó, đóng cách khác thì `closeModal()` lùi lại một mục. `history.back()` chạy bất đồng bộ: trong lúc chờ (`dangLui`) không ghi lịch sử, `popstate` đến mới ghi bù cho trang hoặc modal vừa mở.
- Thanh bên (từ 901px), thanh dưới, đầu trang: xem mục Khung giao diện.
- Tên app và dòng phụ ở `TEN_APP` (`js/loi.js`), dùng cho đầu bảng "Thêm"; ngoài ra còn ở `index.html` và `manifest.webmanifest`.
- `sub` (tab, bài đang mở) không nằm trong địa chỉ: tải lại trang thì `sub` trống, nên mọi `VIEWS.x` phải vẽ được với `sub = {}`. Riêng cấp đang xem (`sub.xem`) được `render()` ghi vào `sessionStorage` (`KEY_XEM`, dạng `trang:cấp`) để tải lại vẫn ở bài của cấp đó.
- `render()` đặt `document.title` là "Tên trang · Gia Sư Của Em", lấy tên từ `NAV`.
- `<a href="#">` làm nút thì phải `preventDefault()` (không thì hash thành trống, app về Trang chủ); nút mới dùng `<button>`.

## Khung giao diện

- Đầu trang `.topbar`, thanh bên `#side`, thanh dưới `#bottom` là các viên thuốc nổi (mục Layout và Mobile trong `app.css`), nền `--thanh`, chữ và biểu tượng `--thanh-ink` (hồng đậm ở giao diện sáng, trắng ở giao diện tối), mục đang mở nền `--nut`.
- Biểu tượng menu là SVG nét trong `ICON` (`js/loi.js`), gán vào `ic` của `NAV`; dùng ở thanh bên, thanh dưới, bảng "Thêm", thẻ kỹ năng và việc "Kỹ năng hôm nay" ở Trang chủ. `ic` của các việc khác trong `js/trang-chu.js` vẫn là chữ Hán vì code so sánh giá trị (`"复"`, `"声"`, `"新"`): đừng đổi.
- Thanh bên (từ 901px) luôn chỉ có biểu tượng, cuộn được khi màn thấp; tên mục hiện khi rê chuột hoặc focus (`fixed`, `top` đặt trong `khoi-dong.js`). Không đặt `transform` hay `backdrop-filter` lên `.side`: nhãn tên sẽ lệch chỗ. Trạng thái gia sư AI và gợi ý phím tắt nằm ở trang Cài đặt.
- Thanh dưới (đến 900px): chỉ mục đang mở hiện tên, mục khác có `aria-label`.
- Đầu trang và thanh dưới cao 46px, viên bên trong nhìn thấy 36–38px nhưng vùng bấm vẫn 44px: nút có viền trong suốt và `background-clip:padding-box`. Đổi nền các nút này thì dùng `background-color`, viết `background` là mất hiệu ứng đó.
- Ô tìm `.tim` ở đầu trang (từ 760px): Enter thì mở Từ vựng, tab danh sách, với từ khóa đó và bỏ bộ lọc cũ (`khoi-dong.js`).
- Cuộn xuống quá 80px thì đầu trang ẩn (`body.an-top`), cuộn lên hoặc focus vào thì hiện; đang có nút Hoàn tác thì ở lại. Phần dính theo đầu trang (`.lookup`, `.stick`, `#luuLoi`) lấy `top` từ `--dinh`, biến này tự nhỏ lại khi đầu trang ẩn. Đổi chiều cao đầu trang thì sửa `--dinh` (hai chỗ: `:root` và khối đến 900px), `top`/`max-height` của `.side` và `min-height` của `#view`. Thẻ dính phải có nền đục.
- Nền: cảnh phòng vẽ bằng SVG nhúng trong biến `--canh`, đặt ở `body::before`, giao diện tối thì hạ `brightness`. Từ 901px `#view` là tấm kính (`--phu`, `backdrop-filter`), nên phần tử `position:fixed` đặt trong `#view` sẽ lệch chỗ: gắn vào `body`. Đến 900px không có tấm kính, cảnh được làm mờ sẵn. Không đặt kính ở `.main` vì nó chứa cả `.topbar`.
- Thẻ `.card` nền `--kinh` (giao diện sáng là hồng nhạt đặc, giao diện tối là kính trong), viền `--line`; `.wcard`, `.tone-row`, `.fc-face`, `.stick` dùng `--the` (luôn đặc). Ở giao diện sáng, trong các thẻ này `--paper-2` đổi thành trắng và `--seal-soft` đậm hơn một bậc để ô bên trong không chìm. Thẻ lớn Trang chủ `.hero-main` dùng `--hero`, `--hero-ink`, `--hero-vong`. Ô nhập, nút, hộp thoại nền đục (`--card`). Đổi `--phu`, `--kinh`, `--canh` thì đo lại tương phản ở chỗ nền đậm nhất: thấp nhất hiện là 4,52 (chữ thanh 2 trên `--seal-soft` trong thẻ, giao diện sáng).
- `--nen` phải khớp `theme-color` (`index.html`, `applySettings()`) và màu trong `manifest.webmanifest`.

## Vẽ lại trang, focus, modal

- `render()` thay cả `#side`, `#bottom`, `#view`; hiệu ứng `.view.moi` chỉ chạy khi đổi trang. Sau khi vẽ, focus được trả về đúng nút cũ (tìm theo `id`, rồi `data-*`), **chỉ với focus kiểu bàn phím** (`:focus-visible`): giữ cả focus do bấm chuột thì Space sẽ bấm lại nút đó thay vì lật thẻ.
- Modal mới phải mở bằng `moModal(bg)` (khóa `#app` bằng `inert`; thêm `true` để có mục lịch sử riêng) và dùng id `modal`; mọi đường đóng phải qua `goModal()` hoặc `closeModal()`. Sót `inert` là cả app không bấm được.
- Hỏi xác nhận bằng `hoi({ ten, mo, ok, huy }, xong)`, không dùng `confirm()`. Nút đổi cấp gọi `doiCap(cấp)`, không gọi thẳng `setLevel`: còn bài thi thử, Nghe, Đọc làm dở (`baiDo`) thì nó hỏi trước.
- Mở bài của cấp khác mà không đổi cấp: `go(trang, { xem: cấp })`. Trang bài học và prompt AI lấy cấp từ `lvXem()`; chuyển trang kiểu thường thì tự về `curLv()`.
- Thao tác chấm bọc trong `coHoanTac(chữ, từ, lam, veLai)`: chụp lịch từ, sổ lỗi, bộ đếm, chuỗi ngày trước khi chạy, hiện nút "Hoàn tác" đến lần chấm kế tiếp, tối đa 30 giây (phím Z cũng được). Hoàn tác chỉ trả lại phần lần chấm đó đã đổi: sổ lỗi về bản chụp rồi ghi lại các lần `addMistake` sau đó (`saiMoi`), nên hàm khác sửa `S.mistakes` thì phải gọi `boHoanTac()`. Bản chụp chỉ ở bộ nhớ. Nút đứng trong `.topbar`, sau tên trang; từ 560px trở xuống chỉ còn ↶.
- Làm xong một bài thuộc buổi học thì chèn `buocTiepHTML()`; bước mới trong `sessionSteps()` phải khai `r` (các trang thuộc bước đó).
- Nút chọn đánh dấu bằng class `on` (đáp án: `picked`), `ghiNutChon()` tự đặt `aria-pressed` theo bộ chọn `NUT_CHON` (`js/loi.js`): loại nút chọn mới thì thêm vào đó, đổi class ngoài `render()` thì gọi lại hàm; `toast()` ghi vào vùng `role="status"` có sẵn `#thongBao` trong `index.html`.
- Trình đọc màn hình: vùng ẩn `#docLen` (`role="status"`, có sẵn trong `index.html`) do `docLen(câu)` ghi. Kết quả đúng/sai, khung Bước tiếp gắn `data-doc`: `render()` tự đọc phần vừa hiện; chèn HTML ngoài `render()` thì gọi `docMoi()`. Mặt thẻ đang úp có `aria-hidden`. Ô nhập mới phải có `aria-label` hoặc `<label>`.
- `scroll-padding-top` của trang là `--dinh` (`app.css`), luôn chừa cả đầu trang kể cả khi nó đang ẩn, vì cuộn lên là nó hiện lại.
- Chữ mờ dùng `--ink-2` / `--muted` (trên `.hero-main` thì `--hero-ink`), không dùng `opacity`: phải đạt 4,5:1 ở cả hai giao diện.
- Màu hồng: nút chính `--seal`, di chuột `--seal-hover`; nhãn chữ trắng nhỏ khác dùng `--seal-btn`, chữ màu dùng `--seal-ink` (đậm hơn để đạt 4,5:1); nền nhạt `--seal-soft`, `--paper-2`; viền và huy hiệu `--line`.
- Phím tắt flashcard và Ôn hôm nay bỏ qua khi giữ Cmd, Ctrl, Alt.

## Tiện ích dùng chung

Ngoài các hàm đã nói ở mục trên:

| Tên | File | Dùng khi |
|---|---|---|
| `nhap(k)`, `luuNhap(k, v)`, `xoaNhap(k, đã nộp)` | `loi.js` | nháp dạng chuỗi trong `S.drafts` (khóa: xem `du-lieu.md`) |
| `doCapKhac(tt)` | `loi.js` | báo "Bạn có bài HSK X làm dở" kèm nút mở; đặt sau `lvBarHTML()` ở trang có nháp theo cấp (`tt`: `"nghe-"`, `"doc-"`, `"thi-"`) |
| `phamVi(cấp)` | `loi.js` | chữ "HSK 1" hoặc "HSK 1–3" |
| `luuBai(tt, st)`, `moBai(tt, bài)`, `docBaiDo(x, bài)`, `baiMo(…)` | `loi.js` | lưu, dựng lại, kiểm bản lưu, chọn bài mở đầu tiên của trang Nghe, Đọc (`tt`: `"nghe-"`, `"doc-"`) |
| `luuDe()`, `moDe(x, cấp)` | `thi-thu.js` | lưu và dựng lại đề thi thử đang làm dở |
| `cauDaLam()` | `thi-thu.js` | số câu đã làm của đề chưa nộp |
| `goThe(chữ[])`, `hoanTacGo()` | `tien-do.js` | gỡ thẻ khỏi lịch ôn kèm lỗi "Quên chữ…", trả lại đúng phần đã gỡ |

## Quyết định đã chốt

- "Ôn nhóm này" khi chưa chọn cấp: chỉ lấy từ có cấp ≤ cấp đang học; nhóm không có từ nào thì báo và chỉ chỗ chọn cấp.
- Thi thử: khóa cấp sau câu đầu, muốn đổi thì hỏi bằng `hoi`. Nút "Bỏ bài, làm đề khác" cũng hỏi trước.
- Bài của cấp khác ("Học" ở Lộ trình, "Luyện →" ở Tài liệu): mở bài, giữ nguyên cấp của app, không hỏi.
- Nháp thẻ từ, trang Nói, câu theo tranh tự xóa sau khi chấm xong; AI lỗi thì giữ; sửa tiếp trong lúc chờ chấm thì giữ bản mới.
- Gỡ thẻ trên cấp: app không tự gỡ; người học chọn ở trang Tiến độ, chỉ chọn sẵn thẻ `right === 0` (thẻ khác không chắc là chưa từng nhớ, vì lần chấm đầu "Khó" và "Nhớ" lưu như nhau).
- Gỡ thẻ thì gỡ luôn lỗi "Quên chữ…" đi kèm và lưu bản trước để hoàn tác; từ trở về "chưa học", gặp lại khi lên cấp.

## Lưu trữ

- Toàn bộ tiến độ nằm trong một khóa `localStorage`: `KEY = "giasu_hsk4_v1"` (`js/loi.js`).
- `DEFAULT_STATE()` tạo trạng thái mặc định; `mergeState(saved)` gộp bản đã lưu vào mặc định. Thêm trường mới thì thêm vào `DEFAULT_STATE`, không đổi tên hay bỏ trường đã có.
- Lịch ôn: từ ở `S.words[h]` (`box`, `due`); mục sổ lỗi có thêm `box`, `due` ngay trên mục (mục cũ chưa có thì coi như đến hạn hôm nay, lên hộp `MASTER_BOX` thì tự `fixed = true`). Cả hai dùng chung `INTERVALS`. Từ chỉ lên hộp khi là từ mới hoặc đã đến hạn (`nextSched`); nhãn số ngày dưới nút chấm lấy từ cùng hàm đó (`nextDays`). Sai lại một lỗi cũ thì lịch của lỗi đó về đầu (`addMistake`).
- Ghi `localStorage` thất bại (`Store.ghi`): `baoLuuLoi()` hiện khung `#luuLoi` một lần mỗi lần mở app, có nút tới phần sao lưu ở trang Cài đặt.
- Gọi AI: `callAI` hủy sau 30 giây (`AbortSignal.timeout`, tính cả lúc chuyển model), lỗi `timeout`; nháp chỉ xóa khi chấm xong nên vẫn còn.
- Bước Ôn chỉ được dẫn quay lại một lần mỗi ngày: lần quay lại chốt đích vào `S.days[ngày].dichOn`, thẻ đến hạn phát sinh sau đó để buổi sau.
- Buổi học mỗi ngày: số phút người học chọn ở `S.settings.dailyMin` (10 / 15 / 20, mặc định 15; người dùng cũ được `mergeState` điền). Ba bước: ôn, rồi từ mới theo cấp (còn ở chặng phát âm của Lộ trình, `currentStage().lv === 0`, thì thay bằng 10 câu nghe đoán thanh và bước 3 luôn là nghe). Chặng phát âm chỉ tính khi đang học HSK 1, hoặc người học bấm "Học" ở Bước 0 (`S.road.phatAm`; chọn lại cấp thì bỏ), rồi 1 lượt nghe hoặc nói. Mỗi bước tính xong theo bộ đếm trong ngày `S.days[ngày]`: `review`, `newWords` hoặc `tone`, `sk_listening` / `sk_speaking`. Chưa có thẻ nào từ trước hôm nay và không có gì đến hạn thì bỏ bước ôn, buổi học còn hai bước. Mục "Làm thêm" bỏ các việc trùng với buổi học; kỹ năng ở đó xoay vòng Ngữ pháp, Viết, Đọc (`SKILL_OF_DAY`), không có Nghe, Nói vì bước 3 luôn là một trong hai. Đổi số thẻ / số từ mỗi mức ở `SESSION_SIZE` (`js/trang-chu.js`).
- Lời chào: `khoi-dong.js` gọi `showGreeting()` (`js/trang-chu.js`) sau `render()` đầu tiên của lần mở app đầu tiên trong ngày (`S.days[ngày].chao`); chuyển trang, tải lại hay mở lại trong ngày không hiện nữa. Popup dùng khung modal chung (`.modal-bg#modal`, `closeModal()` của `js/tu-vung.js`): đóng bằng ✕, Esc, bấm ra ngoài, hoặc nút "Vào học thôi 💕" (tim đập mạnh một nhịp, bung chùm tim ~0,75 giây rồi mới đóng). Thiệp một cột: trái tim đập "thình thịch" (hai nhịp rồi nghỉ, chu kỳ `--beat`) có icon của câu ở giữa, đường nhịp tim ECG (SVG, `ECG_BEAT`) chạy ngang cùng chu kỳ, rồi chữ Hán, pinyin, câu tiếng Việt, nút; 2 sticker theo buổi. Có `prefers-reduced-motion` thì JS bỏ bung tim, đóng ngay (`motionOK()`), CSS tắt mọi hiệu ứng (tim đứng yên, ECG tĩnh).
- Buổi lấy từ giờ máy người dùng lúc popup hiện, không lưu: `buoiCua(date)` → `sang` 5:00–10:59, `trua` 11:00–13:59, `chieu` 14:00–17:59, `toi` 18:00–21:59, `khuya` 22:00–4:59. Cùng hàm này quyết định dòng chào trên trang chủ (`CHAO`, `chaoBuoi`; popup không có dòng chào), nhóm câu, màu popup (lớp `b-<buoi>`, biến `--g-*` trong `app.css`) và sticker (`GREET_STICKER`). Buổi có câu riêng (`buoi` trùng) thì 50% câu riêng, 50% câu chung; buổi không có câu riêng chỉ lấy câu chung. Không lặp câu vừa hiện: chỉ số lưu ở `S.lastGreeting` (mặc định `null`, người dùng cũ được `mergeState` điền). Mỗi buổi có 4 câu riêng. Code không phụ thuộc số câu: danh sách rỗng thì không hiện popup. Bấm chữ Hán đọc câu qua `data-say` → `speak`; chữ nảy và hiện sóng âm (lớp `noi`) đến khi đọc xong. Chuỗi 清香 trong câu được tô kiểu bút highlight (`span.greet-hl`). Chữ Hán không ngắt dòng giữa một từ: `zhWbr` chèn `<wbr>` giữa các từ theo `Intl.Segmenter` (máy không có thì sau dấu câu), CSS `word-break:keep-all`.
- Giọng đọc: `giongTT()` trả `co`, `cho` (chưa có giọng, chưa hết 3 giây chờ danh sách), `thieu` hoặc `khong` (trình duyệt không hỗ trợ). Trang Nghe hiện hướng dẫn cài (`giongHTML`) khi `thieu` hoặc `khong`; `pickVoice` cập nhật ô `#lsGiong` tại chỗ mỗi lần có `voiceschanged`.
- Bản lưu trước lần nhập file gần nhất: khóa `giasu_hsk4_v1_truoc_nhap` (`js/tien-do.js`, định dạng ở `huong-dan/du-lieu.md`).
- Chuỗi ngày học: `S.streak` (`last`, `count`), tăng trong `logActivity`; phút học được đếm cũng giữ chuỗi. Hiển thị qua `streakNow()`: quá một ngày không học thì hiện 0.
- Luyện nét: `S.net[chữ] = { r, t }` (số lần đạt, số lần viết ở mức Viết nhớ). Ba cài đặt: `S.settings.oViet` (`"mi"` 米 / `"dien"` 田), `tayTrai`, `butLong`. Viết nhớ chưa đạt khi số lần sai ≥ `max(3, ceil(30% số nét))` (`nguongSai`), lúc đó chữ vào sổ lỗi. Mỗi chữ chỉ chấm lần đầu trong một lượt (lượt mới bắt đầu khi vào lại tab); mức Tô không ghi điểm.
- Khóa AI người học dán vào nằm ở `S.settings.aiKey`, địa chỉ Worker ở `S.settings.aiUrl`. Không đổi tên hai trường này, không ghi khóa ra console.

## Service worker

- `sw.js`: lấy mạng trước, lưu bản dự phòng vào `CACHE`; mất mạng thì trả bản đã lưu, không có thì trả `/index.html`. Quá 3 giây mạng chưa trả xong cả file (`CHO`) thì dùng bản đã lưu, và 10 giây sau đó lấy bản lưu ngay để cả lượt mở chỉ chờ một lần; mạng vẫn tải tiếp để cập nhật kho. Chưa có bản lưu thì đành chờ. `/api/` luôn đi qua mạng.
- `SHELL` liệt kê mọi file `index.html` dùng (kể cả icon trong manifest), đường dẫn tuyệt đối. Thêm, đổi tên, xóa file trong `public/` hoặc sửa logic `sw.js`: cập nhật `SHELL`, **tăng số cuối của `CACHE`** (hiện `giasu-hsk-goc-v11`).
- Không đưa file không tồn tại vào `SHELL`: `addAll` gặp 404 thì service worker cài hỏng.
- `net-chu.js` và `hanzi-writer.min.js` (`FILE_NET`) ở kho riêng `CACHE_NET` (`giasu-hsk-net-v1`): lưu khi dùng lần đầu, không vào `SHELL`, tăng `CACHE` không xóa. Đổi tên hai file này thì sửa cả `FILE_NET` và `taiNet`. Muốn bỏ hẳn kho cũ thì tăng số của `CACHE_NET`.
- Chỉ đăng ký khi trang chạy `https:` và không nằm trong khung xem trước, nên trên `http://127.0.0.1` không thử được offline. Thử trên link xem trước của Cloudflare.

## Nhập nét viết tay (Luyện nét)

- Canvas phủ trên ô viết nhận Pointer Events; nhấc bút mới phát lại cả nét thành `MouseEvent` cho Hanzi Writer chấm. Nhờ vậy nét dở (lòng bàn tay, `pointercancel`) bỏ được mà không bị chấm, và app tự vẽ nét (bút lông theo lực bấm, chỉ để hiển thị). Số lần sai do app tự đếm, vì quiz khởi động lại thì bộ đếm của thư viện về 0.
- Ba writer (`mau`, `to`, `nho`) dùng lại suốt phiên: thư viện không gỡ listener trên `document`, tạo mới cho từng chữ sẽ bị dồn.

## Kiểm tra

```bash
node tools/kiem-tra-tach.mjs --cau-truc
```

Phải báo **ĐẠT**. Kiểm: `SHELL` khớp `index.html` và manifest, file nào cũng có, `khoi-dong.js` đăng ký `register("/sw.js")`, `public/` không có `.md`, `.dev.vars`, `.env`, `.wrangler`.

```bash
node tools/kiem-tra-net.mjs
```

Phải báo **ĐẠT**. Kiểm tải lười, ngưỡng sai, thứ tự chữ, cách đọc, dữ liệu đủ cho mọi chữ, không lộ chữ ở mức Viết nhớ, chấm nét bằng Hanzi Writer thật trên DOM giả. Cần `net-chu.js` đã sinh.

```bash
node tools/kiem-tra-hoan-tac.mjs
```

Phải báo **ĐẠT**. Chạy khi sửa `coHoanTac`, `addMistake` hoặc cách chấm thẻ.

```bash
node tools/thu-an-top.mjs
```

Phải báo **ĐẠT**. Chạy khi sửa phần cuộn hoặc ô tìm trong `khoi-dong.js`; file đó gọi thêm tên mới lúc nạp thì bổ sung vào `ctx`.

`node tools/kiem-tra-tach.mjs` (không tham số, cần `tools/.goc/index.html`) chỉ dùng cho lần tách file: ghép các file lại so với bản gốc (HTML, CSS, đủ từng dòng JS, tên không trùng), rồi chạy thử cả hai bản trong Node với trình duyệt giả và tiến độ cũ giả lập, so dữ liệu, `VIEWS`, kiểu của mọi tên và trạng thái `S`. Sau khi đã sửa code hay dữ liệu thì bước 1–3 sẽ báo khác, đúng như mong đợi.

Thử trên máy:

```bash
npx http-server gia-su-hsk/public -p 8766 -a 127.0.0.1 -c-1
```

- **Cổng 8765 là app Gia sư IELTS, không đụng vào**, kể cả khi đang trống. `.claude/launch.json` (chỉ có trên máy) cũng ghi 8766. Kiểm tra tên trang là "Gia Sư Của Em" trước khi thử.
- Dùng origin `http://<tên-bất-kỳ>.localhost:8766` để có **hồ sơ trống**. `127.0.0.1` và `localhost` có thể đang có tiến độ thật, đừng ghi hay xóa ở đó.
- Service worker không đăng ký được trong trình duyệt của Claude. Thử bằng Safari trong iOS Simulator ở `http://localhost:8766`, tự gọi `navigator.serviceWorker.register("/sw.js")` (app chỉ đăng ký khi có `https:`).
- Thử ở 320, 375 và 1280px: không tràn ngang, nút không khuất dưới thanh dưới. Đo vị trí, màu thì tắt hiệu ứng trước. Mở Thi thử, Nghe, Đọc có bài làm dở rồi chuyển trang ngay trong cùng một lệnh thì chờ 50 ms, vì trang còn hẹn cuộn tới câu đang làm.
- Chặn tiếng bằng `speechSynthesis.speak = () => {}`; giả lập AI bằng cách gán lại `callAI`, đừng gọi AI thật. Giọng giả không gán được vào `u.voice` (trình duyệt ném lỗi), đó không phải lỗi app.
- Thử cả tải lại trang thật, xuất rồi nhập file sao lưu, và dữ liệu cũ thiếu trường mới. Xong thì xóa `localStorage` của origin thử và tắt server.

## Mẫu báo cáo theo đợt

Việc làm nhiều đợt thì cuối mỗi đợt báo theo mẫu này:

```
# Báo cáo Đợt N
Trạng thái: nhánh, commit của đợt trước, đợt này đã commit / push chưa.
## Đã sửa            bảng: mục | file, hàm | kết quả (trước → sau); nêu phần làm thêm ngoài danh sách và lý do
## Đã kiểm tra       trường hợp đã thử, cỡ màn hình, origin, kết quả các script; nói rõ phần nào là giả lập
## Lỗi nghi vấn      cái nào tái hiện được, cái nào không
## Thay đổi dữ liệu  khóa mới trong S, dữ liệu cũ có chạy không, sao lưu / nhập có giữ không
## Rủi ro, việc còn lại   chưa thử được gì, thấy thêm gì, câu hỏi chờ quyết
Rồi dừng, chờ duyệt.
```
