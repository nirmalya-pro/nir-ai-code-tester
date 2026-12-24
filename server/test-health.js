import assert from 'assert';
import { calculateCodeMetrics } from './utils/metrics.js';

console.log('[Test Suite] Running metrics and health checks...');

const metrics = calculateCodeMetrics('function test() { if (true) { return 1; } return 0; }');
assert.strictEqual(metrics.lines, 1);
assert.strictEqual(metrics.complexityScore, 2);

console.log('[Test Suite] Metrics and health tests passed successfully!');
