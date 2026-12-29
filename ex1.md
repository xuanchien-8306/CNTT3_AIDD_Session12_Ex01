# Bài 1: Đỏ đúng lý do hay sai lý do

Họ tên: ...
Lớp: ...

Hà viết năm bản nháp test cho Task 1 của plan "tìm kiếm và lọc" (hàm `foldText(text)` trong `src/utils/text.js`, chưa có code). Các bản nháp nằm ở `todo-api/draft-tests/`. Đề và tiêu chí: `todo-api/docs/specs/search-and-filter.md` (tiêu chí 2 đến 6), Task 1 trong `todo-api/docs/plans/search-and-filter.md`.

**Chạy từng tệp** (đứng trong thư mục `todo-api`, Git Bash hoặc PowerShell):

```
node --test draft-tests/a-lowercase.test.js
node ../check.mjs red draft-tests/a-lowercase.test.js
```

Làm tương tự với `b-letter-d`, `c-real-titles`, `d-spaces`, `e-no-diacritics`.

## Phần A. Ghi kết quả trước khi sửa, rồi sửa

Cột "Trước khi sửa" ghi đúng một trong ba cụm: `Đỏ đúng lý do`, `Đỏ sai lý do`, `Xanh khi chưa có code`.
Cột "Dòng lỗi hoặc dấu hiệu" chép dòng lỗi thật (ví dụ `Cannot find module ...`) hoặc điều bạn thấy (ví dụ `pass 2` khi chưa có code).
Cột cuối trả lời câu của buổi 11: sau khi sửa, code `foldText` sai chỗ nào thì test này đỏ?

| Tệp | Trước khi sửa | Dòng lỗi hoặc dấu hiệu | Đã sửa gì | Code sai chỗ nào thì test này đỏ |
|---|---|---|---|---|
| a-lowercase | Đỏ đúng lý do | `Cannot find module '../src/utils/text'` | giữ nguyên | Kiểm tra đổi chữ hoa thành chữ thường, bỏ dấu, đổi `Đ` thành `d` và xử lý chuỗi rỗng. Test đỏ nếu `foldText` không hạ chữ hoa, không bỏ dấu, không đổi `Đ` thành `d`, hoặc không trả `""` khi đầu vào là `""`. |
| b-letter-d | Đỏ sai lý do | `SyntaxError: missing ) after argument list` | Thêm dấu `)` bị thiếu cuối dòng gọi `assert.equal` ở test 1 | Kiểm tra đổi chữ `Đ` (hoa) và `đ` (thường) thành `d` kèm bỏ dấu. Test đỏ nếu `foldText` chỉ dùng `normalize('NFD')` mà quên đổi riêng `đ`/`Đ` thành `d`. |
| c-real-titles | Đỏ sai lý do | `Cannot find module '../data/task.json'` | Sửa đường dẫn require từ `../data/task.json` thành `../data/tasks.json` | Kiểm tra chuẩn hóa tên việc thật trong `data/tasks.json` (việc #1 và #4). Test đỏ nếu `foldText` không hạ chữ thường, không bỏ dấu hoặc không đổi `Đ` thành `d` trên tiêu đề thật. |
| d-spaces | Xanh khi chưa có code | `pass 2` (xanh cả 2 test khi chưa có `src/utils/text.js`) | Đổi import sang `foldText` từ `../src/utils/text`, gọi `foldText` và sửa kết quả mong đợi thành `'dang nhap'` và `''` | Kiểm tra bỏ khoảng trắng thừa đầu/cuối/giữa và xử lý chuỗi chỉ gồm khoảng trắng. Test đỏ nếu `foldText` không cắt/gộp khoảng trắng thừa, không bỏ dấu/đổi `đ`, hoặc trả `null`/khoảng trắng thay vì `""` khi đầu vào là `'   '`. |
| e-no-diacritics | Đỏ đúng lý do | `Cannot find module '../src/utils/text'` | Thay `console.log` ở test 1 và `assert.ok` ở test 2 bằng `assert.equal` so với `'sua loi dang nhap'` và `'viet huong dan'` | Kiểm tra bỏ dấu tiếng Việt và đổi chữ hoa có dấu thành chữ thường không dấu. Test đỏ nếu `foldText` không bỏ dấu, không hạ chữ thường hoặc không đổi `đ` thành `d`. |

Tệp nào đã đúng thì cột "Đã sửa gì" ghi `giữ nguyên`.

## Phần B. Một câu

Tệp `e-no-diacritics` đỏ đúng lý do. Vì sao vẫn phải sửa? Vì lúc chưa có code tệp chỉ đỏ do thiếu module, còn thân test không so sánh kết quả mong đợi (test 1 chỉ `console.log`, test 2 dùng `assert.ok` nên xanh với mọi chuỗi khác rỗng), khiến test vẫn xanh dù `foldText` viết sai logic.

## Tự kiểm trước khi nộp

- [ ] Không tạo `src/utils/text.js` (bài này chỉ sửa test, code là việc của agent ở buổi sau).
- [ ] Không xóa test nào trong năm tệp; không dùng `skip`, `todo`, `only`.
- [ ] Đứng trong thư mục `ex1`, chạy `node check-ex1.mjs`: mọi dòng là `Đạt`.
