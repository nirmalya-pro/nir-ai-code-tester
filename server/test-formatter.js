import assert from 'assert';
import { normalizeCodeSnippet, detectCodeBlockType } from './utils/formatter.js';

console.log('[Test Suite] Running formatter unit tests...');

// Test normalization
const raw = '  const x = 1;\r\n  const y = 2;  ';
const normalized = normalizeCodeSnippet(raw);
assert.strictEqual(normalized, 'const x = 1;\n  const y = 2;');

// Test code block type detection
const asyncCode = 'async function getData() { await fetch("/"); }';
assert.strictEqual(detectCodeBlockType(asyncCode), 'async-javascript');

const classCode = 'class Engine { constructor() {} }';
assert.strictEqual(detectCodeBlockType(classCode), 'oop-javascript');

console.log('[Test Suite] Formatter tests passed successfully!');
