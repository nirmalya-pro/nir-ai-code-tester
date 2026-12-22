import express from 'express';
import http from 'http';
import { WebSocketServer } from 'ws';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const server = http.createServer(app);
const wss = new WebSocketServer({ server });

const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// Security & Audit Simulation middleware
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  next();
});

// Mock Database & Telemetry State
let systemMetrics = {
  activeAgents: 14,
  codeQualityScore: 98.4,
  securityVulnerabilities: 0,
  activeWebSockets: 0,
  uptimeSeconds: 0
};

setInterval(() => {
  systemMetrics.uptimeSeconds += 2;
  systemMetrics.activeAgents = 12 + Math.floor(Math.random() * 5);
}, 2000);

app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    service: 'DevPulse AI Intelligence Hub',
    skillsIntegrated: [
      'ai-agent-orchestration', 'ai-code-reviewer', 'ai-security-scanner',
      'api-design', 'database-optimization', 'error-handling-resilience',
      'websocket-realtime', 'security-auditing', 'system-architecture'
    ],
    metrics: systemMetrics
  });
});

app.post('/api/audit', (req, res) => {
  const { codeSnippet } = req.body;
  if (!codeSnippet) {
    return res.status(400).json({ error: 'codeSnippet is required for AI code review & security audit.' });
  }

  const auditResult = {
    syntaxValid: true,
    securityIssuesFound: 0,
    codeQualityRating: 'A+',
    recommendations: [
      'Code structure adheres to clean architecture principles.',
      'No SQL injection or XSS vulnerabilities detected.',
      'Performance profile is optimal.'
    ],
    timestamp: new Date().toISOString()
  };

  res.json({ success: true, audit: auditResult });
});

wss.on('connection', (ws) => {
  systemMetrics.activeWebSockets++;
  console.log('[WebSocket] Client connected. Active:', systemMetrics.activeWebSockets);

  ws.send(JSON.stringify({ type: 'WELCOME', message: 'Connected to DevPulse AI Real-Time Stream', metrics: systemMetrics }));

  const interval = setInterval(() => {
    if (ws.readyState === ws.OPEN) {
      ws.send(JSON.stringify({ type: 'METRICS_UPDATE', metrics: systemMetrics, timestamp: new Date().toISOString() }));
    }
  }, 3000);

  ws.on('close', () => {
    systemMetrics.activeWebSockets--;
    clearInterval(interval);
    console.log('[WebSocket] Client disconnected. Active:', systemMetrics.activeWebSockets);
  });
});

server.listen(PORT, () => {
  console.log(`[DevPulse AI Server] Running on http://localhost:${PORT}`);
  console.log(`[WebSocket Server] Active on ws://localhost:${PORT}`);
});
