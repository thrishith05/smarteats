# SmartEats

SmartEats is a deployable MERN-based food delivery skeleton featuring JWT auth, restaurant browsing, ordering, Redis caching, a Celery worker for async notifications, and a Prometheus/Grafana/Logstash monitoring stack.

## Architecture
- **Frontend**: React (Vite) single-page app with React Router, Zustand state, and Axios for API calls.
- **Backend**: Node.js + Express + Mongoose REST API with role-based JWT auth, Redis caching, request metrics, and structured logging.
- **Database**: MongoDB for users, restaurants, menu items, and orders.
- **Cache**: Redis caches restaurant list/detail responses and acts as Celery broker/backend.
- **Worker**: Python Celery worker + FastAPI bridge enqueuing `send_order_confirmation` tasks that log + persist notifications.
- **Monitoring**: Prometheus scrapes `/metrics`, Grafana dashboard visualizes latency & throughput, Logstash pipeline prepared for JSON logs.
- **CI/CD**: GitHub Actions installs deps, runs lint/tests, and builds Docker images.

## Repository layout
```
backend/      Express API, models, tests, Dockerfile
frontend/     React app, RTL tests, Dockerfile
worker/       Celery worker, FastAPI bridge, Dockerfile
infra/        Prometheus, Grafana, Logstash configs
scripts/      Database seed script
.github/      CI workflow
```

## Getting started
1. Copy `.env.example` to `.env` and adjust secrets/URLs.
2. Install dependencies (optional for local dev):
   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   ```
3. Seed sample data:
   ```bash
   node scripts/seed.js
   ```
4. Run locally with Docker:
   ```bash
   docker-compose up --build
   ```
5. Access services:
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:4000
   - Prometheus: http://localhost:9090
   - Grafana: http://localhost:3000 (import `infra/grafana/dashboard.json`)
   - Logstash: listening on 5044

## Key endpoints
- `POST /api/auth/register` / `POST /api/auth/login`
- `GET /api/restaurants` (cached) and `GET /api/restaurants/:id`
- `POST /api/restaurants` (owner) and `POST /api/restaurants/:id/menu`
- `POST /api/orders` (customer) and `GET /api/orders/:id`
- `GET /api/delivery/available`, `POST /api/delivery/:orderId/accept`
- `GET /metrics` for Prometheus

## Testing & linting
```bash
cd backend && npm run lint && npm test
cd ../frontend && npm run lint && npm run test
```

## Docker images
- `backend`: Node API
- `frontend`: Static build served via `serve`
- `worker`: Celery worker + FastAPI dispatcher

## Monitoring/logging
- Prometheus config at `infra/prometheus/prometheus.yml` scrapes backend.
- Grafana dashboard JSON in `infra/grafana/dashboard.json` (import via Grafana UI).
- Logstash pipeline `infra/logstash/logstash.conf` ingests JSON logs from `/var/log/smarteats`.

## Acceptance criteria checklist
- Users can register/login, browse restaurants, add to cart, checkout, and track orders.
- Orders stored in MongoDB; Celery worker logs + stores confirmation notifications via Redis broker.
- Redis caches restaurant endpoints with invalidation on mutations.
- `/metrics` exposes Prometheus metrics consumed by Grafana dashboard.
- `docker-compose up --build` starts the entire stack; README documents env/running/testing.
- GitHub Actions workflow runs lint/tests and builds Docker images.

## Stretch ideas
- Real-time tracking via Socket.IO.
- RabbitMQ broker and/or push notifications.
- Kubernetes manifests or Helm charts.
- Cypress end-to-end coverage.
