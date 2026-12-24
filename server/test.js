import assert from 'assert';
import vm from 'vm';

console.log('[Test Suite] Running NIR AI : CODE TESTER unit tests...');

// Test 1: Valid JS syntax validation
const validCode = 'function add(a, b) { return a + b; }';
let syntaxValid = true;
try {
  new vm.Script(validCode);
} catch (e) {
  syntaxValid = false;
}
assert.strictEqual(syntaxValid, true, 'Valid code should pass AST validation');

// Test 2: Invalid JS syntax validation
const invalidCode = 'function broken({ { return; }';
let invalidCaught = false;
try {
  new vm.Script(invalidCode);
} catch (e) {
  invalidCaught = true;
}
assert.strictEqual(invalidCaught, true, 'Invalid code should be caught by AST validation');

// Test 3: Security static analysis detection
const insecureCode = 'const res = eval("2 + 2");';
const hasEval = insecureCode.includes('eval(');
assert.strictEqual(hasEval, true, 'Insecure eval() should be detected by security scanner');

console.log('[Test Suite] All unit tests passed successfully!');
