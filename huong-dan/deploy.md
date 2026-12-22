# Deploy

## Cloudflare Pages

- **Deploy tự động qua GitHub**: project Cloudflare `gia-su-hsk` kết nối repo này, gộp vào `main` là lên production. Mỗi nhánh có link xem trước `https://<tên-nhánh>.gia-su-hsk.pages.dev`. Thử trên link xem trước, bằng trình duyệt thật, rồi mới gộp.
- **Cài đặt build**: Build command để trống, Build output directory = `gia-su-hsk/public`, Root directory để trống. Không có bước build. **Đổi tên hoặc chuyển thư mục `gia-su-hsk/public/` thì phải sửa cài đặt Cloudflare ngay lúc gộp**, nếu không trang sẽ 404.
- Chỉ `gia-su-hsk/public/` được deploy. `huong-dan/`, `tools/`, `CLAUDE.md` nằm ngoài nên không lên web.
- **Không tạo project Cloudflare mới sau khi đã có người dùng**: tên miền mới thì `localStorage` mới, người học mất tiến độ.
- Chưa có `_worker.js`, binding hay secret. Gia sư AI hiện gọi thẳng nhà cung cấp bằng khóa người học dán, hoặc qua Worker riêng `gia-su-ai` (`DEFAULT_AI_URL` trong `js/gia-su-ai.js`). Khi chuyển sang `_worker.js` + mã truy cập thì chép khuôn của Gia-su-iels (`_worker.js`, `huong-dan/ma-truy-cap.md`) và thêm bảng binding/secret vào đây (chỉ ghi tên).
- Trước khi gộp: `node tools/kiem-tra-tach.mjs --cau-truc` phải báo **ĐẠT**.

## Kiểm tra sau mỗi lần deploy

Cả bản xem trước lẫn production:

- `/` mở được app, console không có lỗi, đi được hết các mục trong menu;
- tiến độ cũ vẫn còn (cùng tên miền);
- DevTools → Application → Service Workers: `sw.js` đang chạy, Cache Storage có `giasu-hsk-goc-v<số mới>`; tắt mạng rồi tải lại vẫn mở được;
- `/CLAUDE.md` **không** hiện nội dung file (trả về trang app hoặc 404 là đúng).

## Các bước kiểm trên link xem trước (trước khi gộp)

Trên `https://<tên-nhánh>.gia-su-hsk.pages.dev`, bằng trình duyệt thật:

1. **Tắt mạng rồi tải lại**: mở trang một lần khi có mạng, đợi vài giây cho service worker cài xong (DevTools → Application → Service Workers: `activated`, Cache Storage có `giasu-hsk-goc-v<số mới>` với đủ file trong `SHELL`). Tắt mạng (DevTools → Network → Offline, hoặc tắt Wi-Fi), tải lại: app vẫn mở, chuyển qua vài mục trong menu không lỗi.
2. **Cài lên màn hình chính trên iPhone**: mở link bằng Safari → nút Chia sẻ → Thêm vào MH chính. Biểu tượng là chữ 学 trên nền hồng, không có góc đen (ảnh `apple-touch-icon.png`), tên là "Gia Sư". Mở từ màn hình chính: chạy toàn màn hình, không có thanh địa chỉ Safari.
3. **Gọi thử gia sư AI một lần**: vào Tài liệu HSK 1–4 → thẻ "Kết nối gia sư AI" → bấm "Thử gia sư". Đúng là hiện "✓ Gia sư trả lời" kèm một câu chào tiếng Trung. Nếu báo lỗi thì xem dòng trạng thái ngay trong thẻ (Worker `gia-su-ai` hay khóa dán trên máy). Không dán khóa thật vào máy dùng chung, và không chụp màn hình có khóa.
4. **Luyện nét khi mất mạng**: có mạng, mở Viết → Luyện nét một lần, đợi chữ hiện (nếu vừa cài service worker lần đầu thì tải lại trang rồi mở tab). Cache Storage có `giasu-hsk-net-v1` với 2 file (`net-chu.js`, `hanzi-writer.min.js`). Tắt mạng, tải lại, mở lại tab: vẫn xem và viết được.

Lưu ý: link xem trước là tên miền khác production, nên `localStorage` riêng. Tiến độ ở đó không phải tiến độ thật của người học.
