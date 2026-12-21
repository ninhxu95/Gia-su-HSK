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
