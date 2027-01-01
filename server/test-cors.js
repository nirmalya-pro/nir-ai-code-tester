import assert from 'assert';
import { getAllowedOrigins } from './utils/corsConfig.js';

console.log('[Test Suite] Running CORS configuration tests...');

const origins = getAllowedOrigins();
assert.ok(Array.isArray(origins));
assert.ok(origins.includes('http://localhost:4000'));

console.log('[Test Suite] CORS configuration tests passed successfully!');
