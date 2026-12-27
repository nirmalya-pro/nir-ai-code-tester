import assert from 'assert';
import { calculateCodeMetrics } from './utils/metrics.js';

console.log('[Test Suite] Running calculateCodeMetrics unit tests...');

// Test 1: Simple one-line snippet
const simpleSnippet = 'const x = 10;';
const res1 = calculateCodeMetrics(simpleSnippet);
assert.strictEqual(res1.lines, 1, 'Simple snippet should have 1 line');
assert.strictEqual(res1.chars, simpleSnippet.length, 'Character count should match length');
assert.strictEqual(res1.complexityScore, 1, 'Base complexity for simple snippet should be 1');

// Test 2: Snippet with conditionals/loops
const complexSnippet = 'function test(n) {\n  if (n > 0) {\n    for (let i = 0; i < n; i++) {\n      return n ? true : false;\n    }\n  }\n}';
const res2 = calculateCodeMetrics(complexSnippet);
assert.strictEqual(res2.lines, 7, 'Lines count should be correct');
// conditionals: if, for, ? (3 conditionals -> complexity = 3 + 1 = 4)
assert.strictEqual(res2.complexityScore, 4, 'Complexity score should account for conditionals and base 1');

// Test 3: Empty or null input
const resEmpty = calculateCodeMetrics(null);
assert.deepStrictEqual(resEmpty, { lines: 0, chars: 0, complexityScore: 0 }, 'Null input should return zeroed metrics');

const resEmptyStr = calculateCodeMetrics('');
assert.deepStrictEqual(resEmptyStr, { lines: 0, chars: 0, complexityScore: 0 }, 'Empty string should return zeroed metrics');

console.log('[Test Suite] calculateCodeMetrics unit tests passed successfully!');
