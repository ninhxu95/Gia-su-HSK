# Việc còn lại

Lỗi và việc đã thấy nhưng chưa làm. Mỗi việc một dòng, xong thì xóa dòng.

## Đang làm

Không có.

## Lỗi đã thấy, chưa sửa

### Viết, nháp, lưu trữ

- Viết đoạn văn: đoạn chưa sửa tay, sửa câu ở bước 3 rồi bấm thẳng "Chấm bài" thì hiện "Chưa có đoạn văn", vì đoạn chỉ được ghép khi vào bước 4 (`js/viet.js`).
- Viết đoạn văn: đoạn đã sửa tay thì câu sửa ở bước 3 không tự vào đoạn và app không nhắc.
- Nháp đoạn văn 5 bước không tự xóa sau khi chấm, vì người học còn sửa tiếp; xóa bằng nút "Viết lại từ đầu".
- Câu tự đặt ở trang Ngữ pháp và chữ gõ ở "Viết chữ Hán theo pinyin" chỉ ở bộ nhớ: AI lỗi thì còn, tải lại trang thì mất.
- Sửa nghĩa, pinyin của một từ hoặc đáp án câu sắp xếp trong dữ liệu: đề thi thử đang làm dở có từ, câu đó không mở lại được, app ra đề mới (`moDe`, `js/thi-thu.js`).
- Nhập file sao lưu có hơn 300 lỗi thì cắt theo vị trí, kể cả mục chưa sửa (`js/tien-do.js`); file do app xuất ra không quá 300 mục.
- "Xóa toàn bộ tiến độ" không xóa bản lưu trước lần nhập file, nên nút "Hoàn tác lần nhập" vẫn còn.
- Mở app ở hai tab: tab cũ có thể ghi đè tiến độ của tab kia, kể cả bản vừa nhập từ file.
- Mạng yếu đúng lúc app vừa có bản mới: một lần mở có thể trộn file mới và file cũ (`sw.js` lưu từng file); mở lại là hết.

### Nội dung

- HSK 2, 3 mỗi cấp chỉ có 1 bài nghe và 1 bài đọc, HSK 1 có 3 bài nghe và 2 bài đọc (`LISTENING`, `READING`, `data/ky-nang.js`), nên bước "Nghe" hằng ngày lặp lại cùng một bài; cần soạn và duyệt thêm theo đợt.
- Ngữ pháp HSK 3 tăng từ 13 lên 19 bài (23/12/2026): ai đã xong 13/13 sẽ thấy bước này trong Lộ trình thành 13/19; tiến độ cũ không mất.
- HSK 1 (27/12/2026) tăng từ 9 lên 19 bài ngữ pháp, 150 lên 168 từ, 2 lên 5 bài nghe và đọc: bước đã xong trong Lộ trình có thể thành chưa xong; tiến độ cũ không mất.

### Ôn tập

- Từ "đã thuộc" bị thổi phồng (trước 22/12/2026, từ mới bấm "Dễ" 2 lần một ngày là lên hộp 4): cân nhắc hạ cấp, chỉ đoán được qua dấu hiệu như `box >= 4` mà `right <= 2`.
- Chấm một thẻ từ ở "Ôn hôm nay" thì mọi lỗi về từ đó cũng lên hộp, kể cả lỗi chưa đến hạn (`rvGrade`, `js/on-tap.js`).
- Người học HSK 2–4 tự chọn học phát âm: mục "Làm thêm" ghi "Học 3 từ HSK 1 đầu tiên" nhưng mở từ của cấp đang học (`tasksToday`, `js/trang-chu.js`).
- Câu thanh điệu trong Thi thử đôi khi chỉ có 3 lựa chọn thay vì 4 (khoảng 0,008% số lần với từ 1 âm tiết), do `toneVariants` chỉ thử 40 lần ngẫu nhiên.
- Nút "Ôn chữ hay quên" ở trang Tiến độ (`data-revmist`, `js/tien-do.js`) vẫn mở flashcard cũ, không mở "Ôn hôm nay"; giữ theo yêu cầu.

### Giao diện

- Chữ 学 trên logo có tương phản 3,59; giữ theo yêu cầu (chỉ để trang trí).
- Chữ trắng trên nút chính (`--seal` `#FF4D79`) có tương phản 3,19, khi di chuột (`--seal-hover` `#E63964`) 4,09, dưới mức 4,5; giữ theo bảng màu được yêu cầu.
- `.brand-mark`, `.top-mark` trong `app.css` không còn chỗ nào dùng.
- Popup lời chào: trái tim, đường ECG và sticker chạy liên tục quá 5 giây (WCAG 2.2.2); có thể cho dừng sau vài vòng.

### Âm Hán Việt

- 24 từ và 1 chữ viết đang để trống âm Hán Việt, chờ duyệt: `huong-dan/han-viet-chua-chac.md`.
- 32 mục trong bài đọc (`READING`) không có trong danh sách từ nên ô tra chữ không hiện âm Hán Việt (phần lớn là cụm và tên riêng).
- 司 đọc "ty" trong 公司 nhưng "tư" trong 司机: cả hai đều đúng, chưa thống nhất.
- 只 gộp hai cách đọc zhǐ "chỉ" và zhī "chích" (lượng từ), đang ghi "chỉ"; chờ chốt cách tách chữ đa âm.
- Âm có thể đổi, chờ chốt: 松 tùng / tông, 于 vu / ư, 圾 ngập / sắc, 调 diào điều / điệu, 使 trong 大使馆 đọc sứ.

### Luyện nét và nội dung chữ

- `data/tu-vung.js`: dòng 660 "thỉnh giả" → "thỉnh giá", 732 "ứng cai" → "ưng cai", 876 "phóng thử giả" → "phóng thử giá", 923 "hàn giả" → "hàn giá".
- `data/tu-vung.js` thiếu 换 (huàn, hoán, đổi; HSK 3) và 才 (cái, mới; HSK 3, từ khóa của bài ngữ pháp `caijiu`).
- Tên nét nguồn không thống nhất, đang giữ theo cnchar: 撇折 hay 竖折 ở 车 东 互 发 舞 降 概 既; 竖钩 hay 弯钩 ở nét móc của 子 và 了.
- Bộ thủ theo Khang Hy nên có chữ khó nhận ra (为 举 主 bộ 丶; 买 书 习 bộ 乙; 去 参 bộ 厶; 离 bộ 禸).
- Đã dùng bút thì ngón tay bị bỏ qua đến hết lượt; lòng bàn tay chạm trước lần đầu dùng bút có thể bị chấm một nét sai.
- Mức Viết nhớ: biểu tượng app và nút Pinyin ở đầu trang luôn có sẵn 学, 拼 nên vẫn nhìn thấy hai chữ này.
- Viết đúng ở Luyện nét không tự gỡ chữ khỏi sổ lỗi.

## Chưa thử được

- Điện thoại thật (iPhone, iPad, Android): nút Hoàn tác trên thanh trên cùng, trang Cài đặt, xuất và nhập file sao lưu, nút Back với bảng "Thêm".
- VoiceOver, TalkBack thật: lời đọc từ `#docLen`, mặt thẻ úp, nút Hoàn tác.
- Bộ gõ thật và giọng đọc thật.
- Tên mục cài giọng ở trang Nghe (`giongHTML`, `js/nghe.js`) lấy theo tài liệu của hãng, chưa đối chiếu trên máy thật.

## Gia sư AI

- Chưa thử AI thật từ trang Cài đặt: lưu khóa, "Thử gia sư", hủy sau 30 giây.
- Worker `gia-su-ai` (mã ngoài repo): rà model, chỉ dùng `openai/gpt-oss-120b` → `openai/gpt-oss-20b` (chuyển model như `js/gia-su-ai.js`), bỏ mọi model llama, qwen và tham số `reasoning_format`.
- "~30 lượt/phút" trong `gia-su-ai.js` và câu báo "chờ 1 phút" có thể đã cũ: Groq ghi 10 lượt/phút, 100 lượt/ngày cho các model này.
- Nhãn khóa AI vẫn ghi "chưa kiểm tra" sau khi "Thử gia sư" thành công (`chuaThu`, `js/gia-su-ai.js`).
- `logErrors`, `errListHTML` (`js/gia-su-ai.js`) ném lỗi nếu AI trả danh sách `loi` có phần tử null.

## Ý tưởng tính năng

Chưa làm, chờ duyệt. Tham khảo Chinese Grammar Wiki, HSK Online, Hack Chinese, SuperChinese (23/12/2026).

- Nghe chép chính tả: nghe câu trong `LISTENING`, gõ lại chữ Hán hoặc pinyin, chấm từng chữ.
- Thi thử có đồng hồ đếm ngược theo thời gian đề HSK thật, hết giờ tự nộp.
- Bài "phân biệt cặp từ dễ nhầm" (还是/或者, 再/又, 才/就, 有点/一点) dạng chọn đáp án nhanh, gộp lỗi vào sổ lỗi.
- Ngữ pháp HSK 3 còn thiếu: 一…也/都不, từ để hỏi + 都, 刚 / 刚才 (刚 là HSK 4), 以后 / 后来, 极了, 向, 地.
- Chuẩn HSK 3.0 (9 cấp): lập bảng đối chiếu từ cấp 1–4 cũ; trước đó đối chiếu thông báo chính thức (trang luyện thi ghi kỳ đầu 13/12/2026, cấp 1–4 cần 300 / 500 / 1.000 / 2.000 từ), nếu đúng thì `HSK_DOCS` và Thi thử đang theo chuẩn cũ.
