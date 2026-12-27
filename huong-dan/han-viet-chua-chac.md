# Âm Hán Việt chưa chắc

Những chữ dưới đây đang để **trống** âm Hán Việt trong `data/` (app ẩn dòng Hán Việt). Duyệt xong thì điền âm vào dữ liệu và xóa dòng ở đây. Quy ước: `huong-dan/du-lieu.md`.

Cột "Âm cũ" là âm đã có trước khi duyệt. Cột "Đề xuất" là âm agent đề xuất kèm mức chắc chắn (cao / trung bình / thấp), **chưa phải đáp án**: chưa đối chiếu từ điển. Trợ từ (吗, 呢, 吧, 啊) không đề xuất, cứ để trống.

## Từ vựng — `data/tu-vung.js` (`HSK_RAW`)

| Từ | Pinyin | Cấp | Âm cũ | Đề xuất (mức chắc chắn) | Vì sao chưa chắc |
|---|---|---|---|---|---|
| 哪 | nǎ | 1 | na | na (thấp; có nguồn ghi "nả") | chữ Bạch thoại, âm chưa thống nhất |
| 哪儿 | nǎr | 1 | na nhi | na nhi (thấp) | như 哪 |
| 哪里 | nǎ lǐ | 1 | (từ mới) | na lý (thấp) | như 哪 |
| 有意思 | yǒu yì si | 1 | (từ mới) | hữu ý tư (cao) | như 意思 |
| 吗 | ma | 1 | ma | — để trống (trợ từ) | trợ từ Bạch thoại, ít nguồn |
| 呢 | ne | 1 | ni | — để trống (trợ từ) | trợ từ Bạch thoại |
| 喂 | wéi | 1 | uy | uy (trung bình) | nguồn ghi úy / ủy / uy |
| 睡觉 | shuì jiào | 1 | thụy giác | thụy giác (cao: cách đọc thông dụng) | 觉 jiào (ngủ): có nguồn ghi "giáo", quen đọc "giác" |
| 漂亮 | piào liang | 1 | phiêu lượng | phiêu lượng (trung bình: cách đọc quen) | 漂 piào (đẹp) không khớp nghĩa "phiêu" / "phiếu" |
| 吧 | ba | 2 | ba | — để trống (trợ từ) | trợ từ Bạch thoại |
| 咖啡 | kā fēi | 2 | già phi | già phê (trung bình; khác: ca phê, già phi) | chữ phiên âm, nguồn ghi "già" hoặc "ca" |
| 意思 | yì si | 2 | ý tư | ý tư (cao) | "ý tư" hay "ý tứ" (思 tư / tứ) |
| 啊 | a | 3 | a | — để trống (trợ từ) | thán từ Bạch thoại |
| 啤酒 | pí jiǔ | 3 | bì tửu | bì tửu (trung bình) | chữ phiên âm, nguồn ghi bi / bì / ti |
| 信用卡 | xìn yòng kǎ | 3 | tín dụng tạp | tín dụng tạp (trung bình; khác: tín dụng ca) | 卡 kǎ: "tạp" hay "ca" |
| 打扮 | dǎ ban | 4 | đả phẫn | đả phẫn (trung bình) | 扮: ban / phẫn / biện |
| 胳膊 | gē bo | 4 | cách bạc | cách bác (trung bình) | 膊 có thể là "bác" |
| 够 | gòu | 4 | câu | câu (thấp; khác: cấu, cú) | 夠: câu / cấu / cú |
| 接着 | jiē zhe | 4 | tiếp trước | tiếp trước (trung bình) | 着 zhe: "trước" hay "trứ" |
| 随着 | suí zhe | 4 | tùy trước | tùy trước (trung bình) | như 接着 |
| 尽管 | jǐn guǎn | 4 | tận quản | tận quản (trung bình; khác: tẫn quản) | 尽 jǐn = 儘, có nguồn ghi "tẫn" |
| 填空 | tián kòng | 4 | điền không | điền không (trung bình) | 空 kòng: có nguồn ghi "khống" |
| 咱们 | zán men | 4 | cha môn | cha môn (thấp) | 咱 Bạch thoại, chưa đối chiếu được |
| 脏 | zāng | 4 | tạng | tang (thấp) | nghĩa "bẩn" = 髒; "tạng" là âm của 臟 (nội tạng) |

## Chữ lẻ — `data/am-chu.js` (`AM_CHU_RAW`)

| Chữ | Pinyin | Đề xuất / các âm thấy có | Ghi chú |
|---|---|---|---|
| 觉 | jiào | giáo | quen đọc "giác", chờ cùng 睡觉 |
| 漂 | piào | phiếu / phiêu | chờ cùng 漂亮 |
| 咖 | kā | — | chữ phiên âm, chờ cùng 咖啡 |
| 啡 | fēi | — | chữ phiên âm, chờ cùng 咖啡 |
| 空 | kòng | khống | |
| 啤 | pí | bì / ti / tỳ | |
| 卡 | kǎ | ca / tạp | |
| 扮 | bàn | ban / phẫn | |
| 胳 | gē | cách | |
| 尽 | jǐn | tẫn / tận | |
| 咱 | zán | cha / gia | |

## Viết chữ Hán — `data/ky-nang.js` (`WRITING.chuhan`)

| Chữ | Pinyin | Câu | Đề xuất (mức chắc chắn) | Vì sao chưa chắc |
|---|---|---|---|---|
| 担 | dān | 别___心 | đảm (trung bình) | 擔: "đam" hay "đảm" (担心 trong từ vựng đang ghi "đảm tâm") |
