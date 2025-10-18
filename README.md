# leetcode-clone (Redis-backed submission queue)

This repository contains a minimal Express backend and a worker process that use Redis as a queue for submissions.

## Project layout

- `express-backend/` — TypeScript Express server that accepts submissions and pushes them to a Redis list (`submissions`).
- `worker/` — TypeScript worker that blocks on the `submissions` list and processes submissions.

## Prerequisites

- Docker (to run Redis and the worker)
- Node.js and npm (for local development)

---

## Quick start: Using Docker

### 1. Start Redis (Docker)

```cmd
docker run --name leetcode-redis -p 6379:6379 -d redis:7.0-alpine
```

### 2. Build and run the worker (Docker)

From the project root:

```cmd
cd worker
docker build -t leetcode-worker .
docker run --rm --name worker --network host leetcode-worker
```

> On Windows, if `--network host` does not work, remove it and ensure Redis is accessible at `localhost:6379` from inside the container.

### 3. Run the Express backend (locally)

```cmd
cd express-backend
npm install
npx tsc
node dist/index.js
```

---

## Quick start: Using docker-compose

Create a `docker-compose.yml` in the project root:

```yaml
version: "3.8"
services:
  redis:
    image: redis:7.0-alpine
    container_name: leetcode-redis
    ports:
      - "6379:6379"
    restart: unless-stopped
  worker:
    build: ./worker
    depends_on:
      - redis
    environment:
      - REDIS_HOST=redis
    # Uncomment for easier debugging:
    # command: ["node", "index.js"]
    # networks:
    #   - default
```

Then run:

```cmd
docker compose up --build
```

You can still run the Express backend locally as above, or add it as a service in `docker-compose.yml`.

---

## What these services do

- `express-backend` exposes POST /submit which pushes submissions onto a Redis list named `submissions`.
- `worker` connects to Redis and uses a blocking pop (`BRPOP`) on the same `submissions` list to process submissions one-by-one.

## Example request (submit a job)

```cmd
curl -X POST http://localhost:3000/submit -H "Content-Type: application/json" -d "{\"probemId\": 1, \"code\": \"console.log('hi')\", \"language\": \"js\"}"
```

## Troubleshooting

- If the backend or worker fails to connect to Redis, ensure Docker Desktop is running and the Redis container is up and accessible on port 6379.
- If you get ESM/module errors, ensure you're using a Node version that supports ES modules (Node 16+).
- If you want to run everything in Docker, add the Express backend as a service in `docker-compose.yml`.

## Next steps / improvements

- Add `scripts` entries in each `package.json` (e.g. `build`, `start`) to simplify running.
- Add a `docker-compose` service for the app + worker to simplify local development.
- Add configuration (dotenv) for Redis host/port and other environment variables.

---

License: MIT
