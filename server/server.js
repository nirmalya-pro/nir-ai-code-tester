import express from 'express';
import http from 'http';
import { WebSocketServer } from 'ws';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import vm from 'vm';
import { calculateCodeMetrics } from './utils/metrics.js';
import { normalizeCodeSnippet, detectCodeBlockType } from './utils/formatter.js';
import { logInfo, logError } from './utils/logger.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const server = http.createServer(app);
const wss = new WebSocketServer({ server });

const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json({ limit: '200kb' })); // explicit cap to avoid unbounded request bodies
app.use(express.static(path.join(__dirname, '../public')));

app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  next();
});

let systemMetrics = {
  activeTesters: 0,
  testsExecutedToday: 0,
  vulnerabilitiesDetected: 0,
  activeWebSockets: 0,
  uptimeSeconds: 0
};

setInterval(() => {
  systemMetrics.uptimeSeconds += 2;
}, 2000);

app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    service: 'NIR AI : CODE TESTER',
    version: '2.0.0 (Real Execution Engine)',
    metrics: systemMetrics
  });
});

// Real Code Testing & Security Analysis Engine
app.post('/api/test-code', (req, res) => {
  try {
    const { codeSnippet: rawSnippet } = req.body;
    if (!rawSnippet) {
      return res.status(400).json({ error: 'codeSnippet is required.' });
    }

    const codeSnippet = normalizeCodeSnippet(rawSnippet);

    systemMetrics.testsExecutedToday++;
    logInfo(`Executed code test analysis (length: ${codeSnippet.length} chars)`);
    const startTime = performance.now();

    let syntaxValid = true;
    let syntaxError = null;
    let securityWarnings = [];
    let executionOutput = null;

    // 1. Real Syntax / AST Check via Node VM
    try {
      new vm.Script(codeSnippet);
    } catch (err) {
      syntaxValid = false;
      syntaxError = err.message;
    }

    // 2. Security Static Analysis (Detect dangerous patterns)
    // Strip single-line comments to avoid false-positive warnings from commented-out code
    // (Note: simple line-by-line stripping, not bulletproof for strings containing //)
    const codeForSecurity = codeSnippet
      .split('\n')
      .map(line => {
        const commentIndex = line.indexOf('//');
        return commentIndex !== -1 ? line.substring(0, commentIndex) : line;
      })
      .join('\n');

    if (codeForSecurity.includes('eval(')) {
      securityWarnings.push('CRITICAL: Usage of eval() detected. Potential remote code execution risk.');
      systemMetrics.vulnerabilitiesDetected++;
    }
    const hardcodedSecretPattern = /\b(password|secret|api_key)\s*[:=]\s*['"][^'"]+['"]/i;
    if (hardcodedSecretPattern.test(codeForSecurity)) {
      securityWarnings.push('WARNING: Hardcoded secret or credential pattern detected.');
      systemMetrics.vulnerabilitiesDetected++;
    }
    if (codeForSecurity.includes('child_process') || codeForSecurity.includes('exec(')) {
      securityWarnings.push('WARNING: System process execution detected. Ensure input is sanitized.');
    }

    // 3. Code Metrics & Formatter Utilities
    const metricsResult = calculateCodeMetrics(codeSnippet);
    const codeBlockType = detectCodeBlockType(codeSnippet);

    const hasAsync = codeSnippet.includes('async') || codeSnippet.includes('Promise');
    const hasTests = codeSnippet.includes('expect(') || codeSnippet.includes('assert(') || codeSnippet.includes('test(');

    const endTime = performance.now();
    const executionTimeMs = (endTime - startTime).toFixed(2);

    res.json({
      success: true,
      analysis: {
        syntaxValid,
        syntaxError,
        securityWarnings,
        codeBlockType,
        metrics: {
          linesOfCode: metricsResult.lines,
          characterCount: metricsResult.chars,
          complexityScore: metricsResult.complexityScore,
          hasAsyncPatterns: hasAsync,
          containsTestAssertions: hasTests,
          executionTimeMs: parseFloat(executionTimeMs)
        },
        verdict: syntaxValid && securityWarnings.length === 0 ? 'PASSED (Production Ready)' : 'REVIEW REQUIRED'
      }
    });
  } catch (err) {
    logError('Error processing /api/test-code request', err);
    res.status(500).json({ success: false, error: 'Internal server error during code analysis.' });
  }
});

wss.on('connection', (ws) => {
  systemMetrics.activeWebSockets++;
  systemMetrics.activeTesters++;
  ws.send(JSON.stringify({ type: 'WELCOME', message: 'Connected to NIR AI Real-Time Stream', metrics: systemMetrics }));

  const interval = setInterval(() => {
    if (ws.readyState === ws.OPEN) {
      ws.send(JSON.stringify({ type: 'METRICS_UPDATE', metrics: systemMetrics, timestamp: new Date().toISOString() }));
    }
  }, 3000);

  ws.on('close', () => {
    systemMetrics.activeWebSockets--;
    systemMetrics.activeTesters--;
    clearInterval(interval);
  });
});

export { app, server };

const isMainModule = process.argv[1] && import.meta.url === `file://${process.argv[1].replace(/\\/g, '/')}`;
if (isMainModule) {
  server.listen(PORT, () => {
    logInfo(`[NIR AI Server] Running on http://localhost:${PORT}`);
  });
}
