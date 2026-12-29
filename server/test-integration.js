import assert from 'assert';
import { server } from './server.js';

console.log('[Test Suite] Running end-to-end integration tests...');

server.listen(0, async () => {
  const port = server.address().port;
  const baseUrl = `http://localhost:${port}`;

  try {
    // 1. GET /api/health
    const healthRes = await fetch(`${baseUrl}/api/health`);
    assert.strictEqual(healthRes.ok, true, 'Health check should return 200 OK');
    const healthData = await healthRes.json();
    assert.strictEqual(healthData.status, 'healthy', 'Status should be healthy');
    assert.ok(healthData.metrics, 'Metrics object should be present');
    assert.strictEqual(healthData.metrics.testsExecutedToday, 0, 'testsExecutedToday should start at 0');

    // 2. POST /api/test-code (Valid snippet)
    const validRes = await fetch(`${baseUrl}/api/test-code`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ codeSnippet: 'function add(a, b) { return a + b; }' })
    });
    assert.strictEqual(validRes.ok, true, 'Valid code test should return 200 OK');
    const validData = await validRes.json();
    assert.strictEqual(validData.success, true, 'Success should be true');
    assert.strictEqual(validData.analysis.syntaxValid, true, 'Syntax should be valid');

    // 3. POST /api/test-code (Invalid syntax snippet)
    const invalidRes = await fetch(`${baseUrl}/api/test-code`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ codeSnippet: 'function broken({ { return; }' })
    });
    assert.strictEqual(invalidRes.ok, true, 'API should respond 200 even on syntax error with analysis details');
    const invalidData = await invalidRes.json();
    assert.strictEqual(invalidData.analysis.syntaxValid, false, 'Syntax should be invalid');
    assert.ok(typeof invalidData.analysis.syntaxError === 'string' && invalidData.analysis.syntaxError.length > 0, 'Syntax error message should be present');

    // 4. POST /api/test-code (Insecure code with real eval)
    const insecureRes = await fetch(`${baseUrl}/api/test-code`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ codeSnippet: 'const x = eval("2 + 2");' })
    });
    const insecureData = await insecureRes.json();
    const hasEvalWarning = insecureData.analysis.securityWarnings.some(w => w.includes('eval()'));
    assert.strictEqual(hasEvalWarning, true, 'Security warnings should detect real eval()');

    // 5. POST /api/test-code (Missing codeSnippet -> 400 Bad Request)
    const missingRes = await fetch(`${baseUrl}/api/test-code`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({})
    });
    assert.strictEqual(missingRes.status, 400, 'Missing codeSnippet should return 400 Bad Request');
    const missingData = await missingRes.json();
    assert.ok(missingData.error, 'Error message should be present');

    // 6. POST /api/test-code (False-positive check: eval inside comment)
    const commentedEvalRes = await fetch(`${baseUrl}/api/test-code`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ codeSnippet: '// avoid eval() in user code\nfunction add(a,b){return a+b;}' })
    });
    const commentedEvalData = await commentedEvalRes.json();
    assert.strictEqual(commentedEvalData.analysis.securityWarnings.length, 0, 'Commented-out eval() should not trigger security warnings');

    // 7. POST /api/test-code (False-positive check: benign reference like document.getElementById('password'))
    const benignPasswordRes = await fetch(`${baseUrl}/api/test-code`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ codeSnippet: "const pwd = document.getElementById('password').value;" })
    });
    const benignPasswordData = await benignPasswordRes.json();
    const hasBenignWarning = benignPasswordData.analysis.securityWarnings.some(w => w.includes('Hardcoded secret'));
    assert.strictEqual(hasBenignWarning, false, 'Benign reference to password should not trigger hardcoded secret warning');

    // 8. POST /api/test-code (True-positive check: hardcoded secret assignment)
    const secretAssignmentRes = await fetch(`${baseUrl}/api/test-code`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ codeSnippet: 'const password = "hunter2";' })
    });
    const secretAssignmentData = await secretAssignmentRes.json();
    const hasSecretWarning = secretAssignmentData.analysis.securityWarnings.some(w => w.includes('Hardcoded secret'));
    assert.strictEqual(hasSecretWarning, true, 'Hardcoded secret assignment should trigger warning');

    // 9. POST /api/test-code (> 200kb payload -> 413 Payload Too Large)
    const largeSnippet = 'x'.repeat(250 * 1024);
    const largePayloadRes = await fetch(`${baseUrl}/api/test-code`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ codeSnippet: largeSnippet })
    });
    assert.strictEqual(largePayloadRes.status, 413, 'Payload exceeding 200kb should return 413 Payload Too Large');

    console.log('[Test Suite] All integration tests passed successfully!');
    server.close(() => {
      process.exit(0);
    });
  } catch (err) {
    console.error('[Test Suite] Integration test failed:', err);
    server.close(() => {
      process.exit(1);
    });
  }
});
