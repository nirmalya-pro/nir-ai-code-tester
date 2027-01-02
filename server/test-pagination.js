import assert from 'assert';
import { paginateResults } from './utils/pagination.js';

console.log('[Test Suite] Running pagination helper tests...');

const dummyData = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
const result = paginateResults(dummyData, 2, 5);

assert.strictEqual(result.page, 2);
assert.strictEqual(result.limit, 5);
assert.strictEqual(result.totalPages, 3);
assert.deepStrictEqual(result.data, [6, 7, 8, 9, 10]);

console.log('[Test Suite] Pagination helper tests passed successfully!');
