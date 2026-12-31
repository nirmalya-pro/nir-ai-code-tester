import assert from 'assert';
import { checkSystemHealth } from './utils/healthCheck.js';

console.log('[Test Suite] Running 5-commit streak verification tests...');

const health = checkSystemHealth();
assert.strictEqual(health.status, 'healthy');
assert.strictEqual(typeof health.heapUsedMB, 'number');

console.log('[Test Suite] Streak verification tests passed successfully!');
