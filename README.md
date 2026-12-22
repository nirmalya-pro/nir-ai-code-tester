<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=6,11,24,30&height=220&section=header&text=NIR%20AI%20:%20CODE%20TESTER&fontSize=42&fontColor=34d399&animation=fadeIn&fontAlignY=38&desc=Real-Time%20Code%20Intelligence%20&%20Security%20Auditing%20Engine&descSize=16&descColor=9ca3af" alt="NIR AI Header" />

<p align="center">
  <a href="https://github.com/nirmalya-pro/nir-ai-code-tester"><img src="https://img.shields.io/badge/Status-Active%20Production-34d399?style=for-the-badge&logo=codeforces&logoColor=0f1117" alt="Status"></a>
  <a href="https://github.com/nirmalya-pro/nir-ai-code-tester/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MIT-3b82f6?style=for-the-badge&logo=opensourceinitiative&logoColor=white" alt="License"></a>
  <img src="https://img.shields.io/badge/Node.js-v20%2B-68a063?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js">
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind">
  <img src="https://img.shields.io/badge/WebSockets-Realtime-818cf8?style=for-the-badge&logo=socketdotio&logoColor=white" alt="WebSockets">
</p>

</div>

---

## 📖 Overview

**NIR AI : CODE TESTER** is a lightweight, zero-configuration local code intelligence and security auditing engine designed for developers who want instant feedback without enterprise bloat. It combines real-time AST syntax parsing, static security vulnerability scanning, and live WebSocket telemetry into a gorgeous glassmorphic dashboard.

---

## 💡 Why NIR AI : CODE TESTER? (How We Compare)

Traditional tools like **ESLint**, **Snyk**, or **SonarQube** are powerful, but they come with heavy baggage for indie developers and solo hackers. Here is how NIR AI is different:

| Feature / Pain Point | Traditional Linters & Scanners (ESLint / Snyk) | NIR AI : CODE TESTER |
|---|---|---|
| **Setup & Configuration** | Requires complex `.yaml` files, cloud accounts, and CLI plugins. | **Zero Config:** Instant local startup with no accounts required. |
| **Speed & Bloat** | Often tied to slow cloud CI/CD pipelines (takes 5–10 mins). | **Sub-millisecond Local AST:** Instantaneous feedback in your browser. |
| **Actionability** | Throws cryptic error codes and leaves the code rewriting to you. | **Direct Diagnostics:** Pinpoints security sinks and syntax flaws instantly. |
| **Privacy** | Often sends repository code to third-party cloud servers. | **100% Local-First:** Your code never leaves your machine. |

---

## ✨ Key Features

- **⚡ Real-Time AST Syntax Parsing:** Instantly compiles and validates JavaScript/TypeScript code snippets inside a secure Node.js VM sandbox to catch syntax errors immediately.
- **🛡️ Advanced Security Static Analysis:** Automatically flags dangerous execution sinks (`eval()`), hardcoded credentials, API keys, and process execution risks before code ever hits production.
- **📡 Live WebSocket Telemetry:** Streams real-time active test runner statistics, uptime, and system health directly to the browser interface.
- **🎨 Glassmorphic Developer UI:** Built with Tailwind CSS and Red Hat Mono typography for a sleek, distraction-free testing environment.

---

## 🏗️ System Architecture

```mermaid
flowchart LR
    subgraph Client [Glassmorphic Web UI]
        UI[index.html + Tailwind]
    end

    subgraph Server [Node.js / Express Core]
        API[/api/test-code]
        HEALTH[/api/health]
        WSS((WebSocket Stream))
    end

    subgraph Engine [Security & AST Sandbox]
        VM[VM Code Parser]
        SEC[Static Vulnerability Scanner]
    end

    UI -->|HTTP POST| API
    UI -->|WS Live Feed| WSS
    API --> VM
    API --> SEC
    style Client fill:#191c24,stroke:#34d399,stroke-width:2px,color:#fff
    style Server fill:#191c24,stroke:#3b82f6,stroke-width:2px,color:#fff
    style Engine fill:#191c24,stroke:#f43f5e,stroke-width:2px,color:#fff
```

---

## 🚀 Quick Start Guide

> [!IMPORTANT]
> Ensure you have **Node.js (v18 or higher)** and **npm** installed on your system before proceeding.

### 1. Clone the Repository
```bash
git clone https://github.com/nirmalya-pro/nir-ai-code-tester.git
cd nir-ai-code-tester
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start the Server
```bash
npm start
```

Open your web browser and navigate to **`http://localhost:4000`** to access the interactive testing sandbox.

---

## 🔌 API Reference

| Endpoint | Method | Payload / Query | Description |
|---|---|---|---|
| `/api/health` | `GET` | *None* | Returns system health status, active test runners, and uptime metrics. |
| `/api/test-code` | `POST` | `{"codeSnippet": "..."}` | Executes AST syntax validation and static security analysis on the provided code. |

---

## 📊 Example Test Payload & Response

<details>
<summary><b>Click to view example API Request & Response</b></summary>

### Request (`POST /api/test-code`)
```json
{
  "codeSnippet": "function test(user) { const secret = 'sk_live_12345'; return eval(user); }"
}
```

### Response (`200 OK`)
```json
{
  "success": true,
  "analysis": {
    "syntaxValid": true,
    "syntaxError": null,
    "securityWarnings": [
      "CRITICAL: Usage of eval() detected. Potential remote code execution risk.",
      "WARNING: Hardcoded secret or credential pattern detected."
    ],
    "metrics": {
      "linesOfCode": 4,
      "characterCount": 76,
      "hasAsyncPatterns": false,
      "containsTestAssertions": false,
      "executionTimeMs": 0.42
    },
    "verdict": "REVIEW REQUIRED"
  }
}
```
</details>

---

## 🛠️ Troubleshooting & FAQ

> [!TIP]
> If port `4000` is already occupied on your machine, you can launch the server on a custom port by setting the `PORT` environment variable: `PORT=5000 npm start`.

<details>
<summary><b>Common Questions</b></summary>

- **Q: Does my code get sent to an external server?**
  - **A:** No. NIR AI runs entirely as a local Node.js process on your machine, keeping your source code 100% private.
- **Q: What languages does the AST parser support?**
  - **A:** Currently optimized for JavaScript and TypeScript syntax parsing and security linting.
</details>

---

## 🛡️ License

Distributed under the **MIT License**. See `LICENSE` for more information.
