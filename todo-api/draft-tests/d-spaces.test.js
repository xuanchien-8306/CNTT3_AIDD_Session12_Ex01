// Bản nháp D của Hà: test Task 1 (foldText), viết trước khi có src/utils/text.js.
// Hà nghĩ: "cleanTitle đã bỏ khoảng trắng thừa, foldText sẽ dùng nó, nên test cleanTitle là đủ".
const test = require('node:test');
const assert = require('node:assert/strict');
const { foldText } = require('../src/utils/text');

test('foldText: bỏ khoảng trắng thừa ở đầu, cuối, giữa (tiêu chí 5)', () => {
  assert.equal(foldText('  đăng   nhập '), 'dang nhap');
});

test('foldText: chỉ có khoảng trắng thì coi là rỗng (tiêu chí 6)', () => {
  assert.equal(foldText('   '), '');
});
