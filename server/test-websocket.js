import assert from 'assert';
import { server } from './server.js';
import WebSocket from 'ws';

console.log('[Test Suite] Running WebSocket integration tests...');

server.listen(0, async () => {
  const port = server.address().port;
  const baseUrl = `http://localhost:${port}`;
  const wsUrl = `ws://localhost:${port}`;

  try {
    // 1. Check initial metrics
    const initialRes = await fetch(`${baseUrl}/api/health`);
    const initialData = await initialRes.json();
    const initialWebSockets = initialData.metrics.activeWebSockets;
    const initialTesters = initialData.metrics.activeTesters;

    // 2. Connect WebSocket client
    const ws = new WebSocket(wsUrl);

    await new Promise((resolve, reject) => {
      ws.on('message', (data) => {
        try {
          const parsed = JSON.parse(data.toString());
          if (parsed.type === 'WELCOME') {
            resolve();
          }
        } catch (e) {
          reject(e);
        }
      });
      ws.on('error', reject);
    });

    // 3. Verify activeWebSockets and activeTesters increased by 1 via GET /api/health
    const connectedRes = await fetch(`${baseUrl}/api/health`);
    const connectedData = await connectedRes.json();
    assert.strictEqual(
      connectedData.metrics.activeWebSockets,
      initialWebSockets + 1,
      'activeWebSockets should increase by 1 after connection'
    );
    assert.strictEqual(
      connectedData.metrics.activeTesters,
      initialTesters + 1,
      'activeTesters should increase by 1 after connection'
    );

    // 4. Close WebSocket connection
    ws.close();

    // Wait briefly for disconnect event to process
    await new Promise((resolve) => setTimeout(resolve, 200));

    // 5. Verify metrics went back down by 1
    const disconnectedRes = await fetch(`${baseUrl}/api/health`);
    const disconnectedData = await disconnectedRes.json();
    assert.strictEqual(
      disconnectedData.metrics.activeWebSockets,
      initialWebSockets,
      'activeWebSockets should return to initial count after disconnect'
    );
    assert.strictEqual(
      disconnectedData.metrics.activeTesters,
      initialTesters,
      'activeTesters should return to initial count after disconnect'
    );

    console.log('[Test Suite] WebSocket integration tests passed successfully!');
    server.close(() => {
      process.exit(0);
    });
  } catch (err) {
    console.error('[Test Suite] WebSocket integration test failed:', err);
    server.close(() => {
      process.exit(1);
    });
  }
});
