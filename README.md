# AI Powered Regulatory Compliance Intelligence Platform

Milestone **v0.1** establishes a production-oriented monorepo scaffold for incremental delivery of the enterprise regulatory compliance platform.

## Architecture at a glance

- `apps/web` — React + TypeScript + Vite + TailwindCSS shell with Router, Redux Toolkit, React Query
- `apps/api` — FastAPI (Python 3.12, Pydantic v2) with health endpoints and clean-architecture starter layers
- `services/worker` — asynchronous worker placeholder scaffold
- `packages/ui` — shared UI package placeholder
- `packages/config` — shared config package placeholder
- `infra/docker` — local compose stack (PostgreSQL, Redis, Qdrant, Neo4j, MinIO, API, Web)
- `infra/k8s` — base Kubernetes placeholders
- `docs` — milestone documentation

## Prerequisites

- Node.js 20+
- Python 3.12+
- Docker + Docker Compose
- (Optional) `pre-commit` for local hooks

## One-command local bootstrap

From repository root:

```bash
docker compose -f infra/docker/docker-compose.yml up --build
```

Services exposed by default:

- Web: `http://localhost:5173`
- API: `http://localhost:8000`
- API docs: `http://localhost:8000/docs`
- PostgreSQL: `localhost:5432`
- Redis: `localhost:6379`
- Qdrant: `http://localhost:6333`
- Neo4j Browser: `http://localhost:7474`
- MinIO: `http://localhost:9001`

## Local development commands

### Frontend

```bash
cd apps/web
npm install
npm run lint
npm run test
npm run build
```

### Backend

```bash
cd apps/api
pip install -e ".[dev]"
ruff check app tests
pytest
```

## Milestone roadmap

See [`docs/milestones.md`](docs/milestones.md).
