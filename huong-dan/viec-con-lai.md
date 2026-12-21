# Việc còn lại

Lỗi và việc đã thấy nhưng chưa sửa. Sửa xong thì xóa dòng tương ứng.

## Ôn tập

- Nút "Ôn chữ hay quên" ở trang Tiến độ (`js/tien-do.js`, `data-revmist`) vẫn mở flashcard cũ (`startFlash("mistakes")`, 4 nút, chỉ ôn lỗi là từ có trong danh sách) chứ không mở màn "Ôn hôm nay". Giữ nguyên theo yêu cầu.

## Giao diện

- `.seal` (`app.css`, ô logo 44×44px, xoay −4°) không bị `.btn.seal` ghi đè kích thước và độ xoay, nên mọi nút `btn seal` trên trang chủ ("Bắt đầu", "Tiếp tục buổi học…") chỉ còn ô 47×47px, nghiêng, chữ bị bóp. Có từ trước nhánh `loi-chao`; popup lời chào dùng lớp riêng `greet-go` nên không bị.
- Modal chung (`openWord`, popup lời chào) chưa giữ focus bên trong: bấm Tab đi ra nút của trang phía sau lớp phủ. Đóng modal cũng không trả focus về chỗ cũ. Cách sửa: bắt Tab trên `#modal` hoặc đặt `inert` cho phần còn lại của trang, gỡ trong `closeModal`.
- Popup lời chào: tim bay, icon lắc, blob chạy liên tục quá 5 giây (WCAG 2.2.2), chỉ dừng khi đóng popup hoặc máy bật giảm chuyển động. Có thể cho dừng sau vài vòng.
- Popup lời chào: câu chữ Hán tự xuống dòng giữa một từ (ví dụ 太 / 阳), vì trình duyệt không biết ranh giới từ tiếng Trung. Cách sửa có thể: chèn chỗ ngắt mềm theo từ trong dữ liệu, hoặc chấp nhận.
- Popup lời chào ở chế độ tối: viền răng cưa kiểu tem (nền tím than #2B2438 trên lớp phủ tối) khó thấy; có thể làm viền sáng hơn hoặc tăng vầng sáng.

## `confirm()` cần thay bằng modal chung

App chưa có modal xác nhận chung (modal hiện có chỉ là chi tiết từ: `openWord`/`closeModal` trong `js/tu-vung.js`). Ba chỗ còn dùng `confirm()`:

| File | Chỗ | Nội dung |
|---|---|---|
| `js/viet.js` | nút viết lại đoạn văn (`nw.onclick`) | "Xóa bản nháp này và viết lại từ đầu?" |
| `js/thi-thu.js` | nộp bài khi còn câu chưa làm | "Còn … câu chưa làm. Vẫn nộp bài?" |
| `js/tien-do.js` | nút `[data-reset]` | "Xóa toàn bộ tiến độ, từ đã học và sổ lỗi? Không hoàn tác được." |

Không thêm `confirm()` mới.

## Âm Hán Việt còn thiếu hoặc cần chuẩn hóa

- 22 từ và 1 chữ viết đang để trống âm Hán Việt, chờ duyệt: `huong-dan/han-viet-chua-chac.md`.
- 32 mục trong bài đọc (`READING`, `data/ky-nang.js`) không có trong danh sách từ nên ô tra chữ không hiện âm Hán Việt. Phần lớn là cụm (每天, 六点, 半个, 看了…) và tên riêng (王小明). Nếu cần thì thêm phần tử thứ 4 cho từng mục, soạn và duyệt theo đợt.
- 司 đọc "ty" trong 公司 nhưng "tư" trong 司机. Cả hai đều đúng, chưa thống nhất.
- 只 là một mục gộp hai cách đọc: zhǐ "chỉ" và zhī "chích" (lượng từ). Âm đang ghi "chỉ" theo pinyin của mục. Chờ chốt cách tách chữ đa âm.
