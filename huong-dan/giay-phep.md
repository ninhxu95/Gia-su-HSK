# Giấy phép thư viện và dữ liệu bên ngoài

Dùng cho tab Luyện nét.

## Hanzi Writer 3.7.3 (MIT)

`gia-su-hsk/public/js/vendor/hanzi-writer.min.js` (npm `hanzi-writer@3.7.3`, chỉ bỏ dòng `sourceMappingURL`). Bản quyền giữ ở đầu file, chép nguyên văn:

```
The MIT License (MIT)

Copyright (c) 2014 David Chanin

Permission is hereby granted, free of charge, to any person obtaining a copy of
this software and associated documentation files (the "Software"), to deal in
the Software without restriction, including without limitation the rights to
use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of
the Software, and to permit persons to whom the Software is furnished to do so,
subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS
FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR
COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER
IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN
CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
```

## Dữ liệu nét: Make Me a Hanzi / hanzi-writer-data 2.0.1 (Arphic Public License)

`gia-su-hsk/public/data/net-chu.js`. © 1999 Arphic Technology Co., Ltd., © 2016 Shaunak Kishore. Toàn văn giấy phép ở `gia-su-hsk/public/data/ARPHICPL.TXT`: **phải giữ nguyên file này và để đi kèm dữ liệu**.

Thay đổi so với bản gốc (điều 2a), ngày 22/12/2026, cũng ghi ở đầu `net-chu.js`:

- chỉ lấy chữ HSK 1–4, gộp thành một file;
- sửa `radStrokes` của 11 chữ (`RAD_SUA` trong `tools/tao-net-chu.mjs`);
- thêm mã tên nét `t` và số bộ thủ `b` (hai nguồn dưới).

## cnchar-order 3.2.6 (MIT)

Copyright (c) 2017 - present theajack. Chỉ lấy mã tên nét (đã đổi/tách một số mã), không đưa thư viện vào app. Điều khoản MIT như đoạn trên; bản gốc ở `tools/.nhap/net/cnchar-order/LICENSE` (chỉ có trên máy, không commit).

## Unihan (Unicode License)

© Unicode, Inc., https://www.unicode.org/license.txt. Lấy số bộ thủ và đối chiếu pinyin.
