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
