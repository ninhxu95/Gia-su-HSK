# Gia Sư Của Em (Gia-su-HSK): web gia sư tiếng Trung cho người Việt, HSK 1–4 (phát âm, chữ Hán, từ vựng, ngữ pháp, tiến độ và sổ lỗi)

Làm theo khuôn của repo `Gia-su-iels`: HTML, CSS, JavaScript thuần, **không framework, không bước build**, không `npm install`. App nằm trong `gia-su-hsk/public/`: `index.html`, `app.css`, `data/*.js`, `js/*.js`, `sw.js`, `manifest.webmanifest`, `icon.svg`, `icon-maskable.svg`.

- Đích: **Cloudflare Pages** project `gia-su-hsk`, kết nối GitHub, output `gia-su-hsk/public/`: gộp `main` là lên production.
- Tiến độ người học ở `localStorage`, khóa `giasu_hsk4_v1` (`KEY` trong `js/loi.js`). Repo để **Public**.
- **Gia sư AI đã có** (`js/gia-su-ai.js`): người học dán khóa Groq/Gemini, khóa lưu trên máy đó (`S.settings.aiKey` trong `localStorage`) và gọi thẳng nhà cung cấp; hoặc gọi qua Worker `gia-su-ai` (`DEFAULT_AI_URL`, người học đổi được ở `S.settings.aiUrl`). Chưa có `_worker.js` hay mã truy cập: khi làm thì chép khuôn `_worker.js` và `huong-dan/ma-truy-cap.md` của Gia-su-iels.

## Quy tắc làm việc

### Cách làm

- Chỉ sửa đúng đoạn cần sửa, không viết lại cả file, không đổi tên biến khi không cần. Khi đề xuất, ghi rõ file nào, thay vào chỗ nào.
- File lớn (`data/*.js`, `js/loi.js`): dùng `grep`, đọc theo khoảng dòng, hoặc script Node nhỏ. Không đọc cả file.
- Giữ thứ tự nạp script trong `index.html`: `data/` → `js/loi.js` → `js/gia-su-ai.js` → file trang → `js/khoi-dong.js`; script thường (không `type="module"`), mỗi tên `const` khai báo ở **một** file.
- Đường dẫn luôn tuyệt đối: `/app.css`, `/js/loi.js`, `/data/tu-vung.js`, `register("/sw.js")`.
- Thêm, đổi tên, xóa file trong `public/` hoặc sửa logic `sw.js`: cập nhật `SHELL`, **tăng `CACHE`**, chạy `node tools/kiem-tra-tach.mjs --cau-truc` (phải ĐẠT).
- Chữ Hán, pinyin có dấu thanh, nghĩa tiếng Việt: giữ đúng Unicode, không đổi pinyin số (`ni3`) sang dấu hay ngược lại khi chưa được hỏi.
- Thử trên máy: `npx http-server gia-su-hsk/public -p 8766 -a 127.0.0.1 -c-1`.
- Mỗi việc một nhánh, gộp qua PR, xóa nhánh sau khi gộp. Không push, không tạo PR khi chưa được đồng ý. Trước khi gộp, thử link xem trước `https://<tên-nhánh>.gia-su-hsk.pages.dev` trên trình duyệt thật.
- Đổi cấu trúc, tính năng hay định dạng dữ liệu thì cập nhật file tương ứng trong `huong-dan/`.
- Yêu cầu chưa rõ hoặc hiểu được nhiều cách thì nêu các cách hiểu và hỏi trước. Thấy cách đơn giản hơn thì nói ra.
- Chỉ làm đúng việc được yêu cầu. Không thêm tính năng, thư viện, lớp trừu tượng khi chưa được hỏi.
- Thấy code thừa hoặc lỗi không liên quan thì ghi vào báo cáo và `huong-dan/viec-con-lai.md`, không tự sửa. Xóa phần thừa do chính thay đổi của mình tạo ra.
- Lỗi còn nghi vấn: tái hiện được trên bản chưa sửa rồi mới sửa; không tái hiện được thì báo lại.
- Giải thích và chú thích bằng tiếng Việt.

### Chia việc cho subagent

- Dễ, máy móc (grep, đếm từ theo cấp HSK, chạy script và tóm tắt lỗi): subagent haiku, chỉ trả dữ kiện.
- Vừa, theo khuôn có sẵn (soạn từ/câu ví dụ theo đợt 30–50 mục vào file nháp `tools/.nhap/`): subagent sonnet.
- Duyệt nội dung (chữ Hán, pinyin, thanh điệu, nghĩa, cấp HSK đúng danh sách chính thức): subagent opus, chỉ đọc.
- Khó hoặc ảnh hưởng chung (`loi.js`, `gia-su-ai.js`, `sw.js`, cấu trúc dữ liệu, PR): agent chính tự làm.
- Subagent chỉ sửa đúng file được giao; không tạo nhánh, không commit, không mở PR. Báo lại: file đã sửa, số mục thêm/sửa/xóa, lệnh đã chạy và kết quả, chỗ chưa chắc.
- Agent chính tự đọc đoạn nguồn trước khi kết luận, không dựa chỉ vào bản tóm tắt.

### Không được làm

- Không đổi `KEY` (`giasu_hsk4_v1`), `DEFAULT_STATE`, `mergeState`, tên/id từ đã có, thứ tự bài: tiến độ lưu theo đó, đổi là người dùng mất tiến độ.
- Không đổi tên `S.settings.aiKey` / `S.settings.aiUrl`, không ghi khóa AI ra console.
- Không đặt file `.md`, `.dev.vars` hay khóa bí mật trong `public/`. Không bao giờ commit hay hỏi xin khóa.
- Không đọc `.env`, `.dev.vars` (và `.env.*`, `.dev.vars.*`) bằng bất kỳ lệnh hay công cụ nào (`cat`, `grep`, `head`, `less`, `sed`, script, Read…), kể cả khi luật trong `.claude/settings.json` chưa chặn lệnh đó.
- Không dùng `confirm()`; dùng hộp hỏi chung `hoi` (`js/loi.js`).
- Không sửa `.claude/settings.json`.

## Tài liệu chi tiết: chỉ đọc file liên quan đến việc đang làm

| Khi làm việc với… | Đọc |
| --- | --- |
| Cây thư mục, thứ tự nạp script, file gọi chéo | `huong-dan/cau-truc.md` |
| Thêm từ, bài, ngữ pháp; định dạng dữ liệu | `huong-dan/du-lieu.md` |
| Service worker, cache, offline | `huong-dan/cau-truc.md` (mục Service worker), `gia-su-hsk/public/sw.js` |
| Lưu trữ, tiến độ, cài đặt mặc định | `gia-su-hsk/public/js/loi.js` (`KEY`, `DEFAULT_STATE`, `mergeState`) |
| Gia sư AI | `gia-su-hsk/public/js/gia-su-ai.js` |
| Kiểm tra sau khi sửa | `tools/kiem-tra-tach.mjs` |
| Deploy, Cloudflare | `huong-dan/deploy.md` |
| Lỗi đã thấy, chưa sửa | `huong-dan/viec-con-lai.md` |
| Khuôn mẫu tham khảo | repo `ninhxu95/Gia-su-iels` (`CLAUDE.md`, `huong-dan/cau-truc.md`) |
