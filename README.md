# ⚡ Cross-Platform Task & Asset Tracker (Web & Mobile)

A production-ready full-stack task workflow and hardware asset management platform built with **ReactJS**, **React Native** design patterns, **Node.js/Express**, **PostgreSQL**, **Docker**, and **GitHub Actions**.

---

## 🌟 Key Engineering Features

- **Unified Web & Mobile Interfaces**: Modern React web application featuring a dynamic Kanban board, asset catalog, state management, and an integrated React Native mobile client view simulator.
- **Secure REST APIs with RBAC & JWT**: Node.js/Express backend API protected by JWT Bearer authentication and Role-Based Access Control (`ADMIN`, `MANAGER`, `USER`).
- **Sub-100ms PostgreSQL Schema Optimization**: Relational database schema with composite indexes (`idx_tasks_status_priority`) and GIN indexes (`idx_assets_metadata_gin`) ensuring sub-100ms query SLAs.
- **Containerized Architecture**: Multi-stage `Dockerfile.server`, `Dockerfile.client`, and `docker-compose.yml` orchestrating PostgreSQL, Express API, and Nginx frontend.
- **Automated CI/CD Pipeline**: GitHub Actions workflow (`.github/workflows/ci-cd.yml`) executing linting, integration tests, Docker image verification, and Linux deployment.

---

## 📐 System Architecture

```mermaid
graph TD
    A[Client Web / Mobile UI] -->|JWT Auth Header| B[Express REST API Gateway]
    B -->|RBAC Middleware| C{Role Validator}
    C -->|ADMIN / MANAGER / USER| D[Workflow Controller]
    D -->|Indexed Queries <100ms| E[(PostgreSQL Database Cluster)]
    
    subgraph Containerization & Deployment
        F[Docker Compose] --> E
        F --> B
        F --> G[Nginx Web Server]
        H[GitHub Actions CI/CD] -->|Automated Build & Deploy| F
    end
```

---

## 📊 Database Schema & Query Indexing (<100ms SLA)

```sql
-- Composite B-Tree Index for Task Workflow Queries
CREATE INDEX idx_tasks_status_priority ON tasks (status, priority);

-- GIN Index for Fast JSONB Metadata Filtering
CREATE INDEX idx_assets_metadata_gin ON assets USING gin (metadata);
```

---

## 🚀 Quick Start

### 1. Run Development Server
```bash
# Install root dependencies
npm install

# Start Express REST API (Port 5000) & React Client (Port 3000)
npm run dev
```

### 2. Run with Docker Compose
```bash
docker compose up --build -d
```

### 3. Access Interfaces
- **Web Client App**: `http://localhost:3000` (or `http://localhost:80` via Docker Nginx)
- **Express REST API**: `http://localhost:5000/api/health`

---

## 🛡️ Role-Based Access Control (RBAC) Matrix

| Action / Endpoint | USER | MANAGER | ADMIN |
|---|:---:|:---:|:---:|
| `GET /api/tasks` (View Kanban Board) | ✅ | ✅ | ✅ |
| `PUT /api/tasks/:id/status` (Update Workflow State) | ✅ | ✅ | ✅ |
| `POST /api/tasks` (Create New Task) | ❌ | ✅ | ✅ |
| `POST /api/assets` (Catalog New Asset) | ❌ | ✅ | ✅ |
| `DELETE /api/tasks/:id` (Delete Task Record) | ❌ | ❌ | ✅ |

---

## 📄 License
ISC License.
