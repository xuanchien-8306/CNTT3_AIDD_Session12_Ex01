// Bản nháp E của Hà: test Task 1 (foldText), viết trước khi có src/utils/text.js.
const test = require('node:test');
const assert = require('node:assert/strict');
const { foldText } = require('../src/utils/text');

test('foldText: gõ không dấu vẫn ra cùng chữ (tiêu chí 3)', () => {
  assert.equal(foldText('Sửa lỗi đăng nhập'), 'sua loi dang nhap');
});

test('foldText: chữ hoa có dấu thành chữ thường không dấu (tiêu chí 2)', () => {
  assert.equal(foldText('VIẾT HƯỚNG DẪN'), 'viet huong dan');
});
