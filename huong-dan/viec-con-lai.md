# Việc còn lại

Lỗi và việc đã thấy nhưng chưa sửa. Sửa xong thì xóa dòng tương ứng.

## `confirm()` cần thay bằng modal chung

App chưa có modal xác nhận chung (modal hiện có chỉ là chi tiết từ: `openWord`/`closeModal` trong `js/tu-vung.js`). Ba chỗ còn dùng `confirm()`:

| File | Chỗ | Nội dung |
|---|---|---|
| `js/viet.js` | nút viết lại đoạn văn (`nw.onclick`) | "Xóa bản nháp này và viết lại từ đầu?" |
| `js/thi-thu.js` | nộp bài khi còn câu chưa làm | "Còn … câu chưa làm. Vẫn nộp bài?" |
| `js/tien-do.js` | nút `[data-reset]` | "Xóa toàn bộ tiến độ, từ đã học và sổ lỗi? Không hoàn tác được." |

Không thêm `confirm()` mới.

## `apple-touch-icon.png` không có

`index.html` có `<link rel="apple-touch-icon" href="/apple-touch-icon.png">` nhưng `public/` không có file này: iPhone/iPad dùng ảnh chụp trang làm biểu tượng khi thêm vào màn hình chính. File này cố ý không có trong `SHELL` (thêm file không tồn tại thì service worker cài hỏng). Sửa: thêm ảnh PNG 180×180 rồi đưa vào `SHELL`, tăng `CACHE`; hoặc bỏ thẻ `<link>`.
