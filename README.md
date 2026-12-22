<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=6,11,24,30&height=220&section=header&text=NIR%20AI%20:%20CODE%20TESTER&fontSize=42&fontColor=34d399&animation=fadeIn&fontAlignY=38&desc=Real-Time%20Code%20Intelligence%20&%20Security%20Auditing%20Engine&descSize=16&descColor=9ca3af" alt="NIR AI Header" />

<p align="center">
  <a href="https://github.com/nirmalya-pro/nir-ai-code-tester"><img src="https://img.shields.io/badge/Status-Active%20Production-34d399?style=for-the-badge&logo=codeforces&logoColor=0f1117" alt="Status"></a>
  <a href="https://github.com/nirmalya-pro/nir-ai-code-tester/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MIT-3b82f6?style=for-the-badge&logo=opensourceinitiative&logoColor=white" alt="License"></a>
  <img src="https://img.shields.io/badge/Node.js-v20%2B-68a063?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js">
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind">
</p>

</div>

---

## ✨ Features

- **⚡ Real-Time AST Syntax Parsing:** Instant static analysis in a secure Node.js VM sandbox.
- **🛡️ Advanced Security Scanner:** Automatically flags hardcoded secrets, credentials, and dangerous execution sinks (`eval()`).
- **📡 Live WebSocket Telemetry:** Real-time agent status streaming and uptime tracking.
- **🎨 Glassmorphic UI:** Modern responsive dashboard styled with Tailwind CSS and Red Hat Mono typography.

---

## 🏗️ Architecture

```mermaid
flowchart LR
    subgraph Frontend [Glassmorphic UI]
        UI[index.html + Tailwind]
    end

    subgraph Backend [Node.js / Express]
        API[/api/test-code]
        WSS((WebSocket Server))
    end

    subgraph Engine [Security & AST Core]
        VM[VM Code Sandbox]
        SEC[Static Security Scanner]
    end

    UI -->|HTTP POST| API
    UI -->|WS Stream| WSS
    API --> VM
    API --> SEC
    style Frontend fill:#191c24,stroke:#34d399,stroke-width:2px,color:#fff
    style Backend fill:#191c24,stroke:#3b82f6,stroke-width:2px,color:#fff
    style Engine fill:#191c24,stroke:#f43f5e,stroke-width:2px,color:#fff
```

---

## 🚀 Quick Start

> [!IMPORTANT]
> Make sure you have **Node.js (v18 or higher)** installed on your machine before starting.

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

Open your browser and navigate to **`http://localhost:4000`** to access the live dashboard!

---

## 🔌 API Endpoints

| Endpoint | Method | Description |
|---|---|---|
| `/api/health` | `GET` | Returns system health status and active metrics. |
| `/api/test-code` | `POST` | Executes AST syntax validation and static security analysis on code snippets. |

---

## 🛡️ License

Distributed under the **MIT License**. See `LICENSE` for more information.
