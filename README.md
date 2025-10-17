## leetcode-clone (Redis-backed submission queue)

This repository contains a minimal Express backend and a worker process that use Redis as a queue for submissions.

Project layout

- `express-backend/` — TypeScript Express server that accepts submissions and pushes them to a Redis list (`submissions`).
- `worker/` — TypeScript worker that BRPOP/BRPOPLPUSH or BRPOP blocks on the `submissions` list and processes submissions.

Prerequisites

- Node.js (recommend v16+ or v18+)
- npm
- Docker (to run Redis)
- (optional) TypeScript installed globally, or use `npx tsc`

Quick start

1. Start Redis with Docker (recommended)

Using a single container (recommended, works on Windows cmd.exe):

```cmd
docker run --name leetcode-redis -p 6379:6379 -d redis:alpine3.22
```

This starts Redis and exposes it on the host at port 6379. To stop/remove it later:

```cmd
docker stop leetcode-redis
docker rm leetcode-redis
```

Using docker-compose (create the file below as `docker-compose.yml` in the project root):

```yaml
version: "3.8"
services:
  redis:
    image: redis:7.0-alpine
    container_name: leetcode-redis
    ports:
      - "6379:6379"
    restart: unless-stopped
# Run:
# docker compose up -d
```

Verify Redis is running:

```cmd
docker ps
docker exec -it leetcode-redis redis-cli ping
# should reply: PONG
```

2. Install and run the Express backend

Open a terminal and run:

```cmd
cd express-backend
npm install
# compile TypeScript to JS
npx tsc
# run compiled JS
node dist/index.js
```

Notes:

- The backend's `src/index.ts` connects to Redis using the default connection (127.0.0.1:6379). If your Redis host/port differ, update the code or set the appropriate connection options before connecting.

3. Install and run the worker

Open a second terminal and run:

```cmd
cd worker
npm install
npx tsc
node dist/index.js
```

What these services do

- `express-backend` exposes POST /submit which pushes submissions onto a Redis list named `submissions`.
- `worker` connects to Redis and uses a blocking pop (`BRPOP`) on the same `submissions` list to process submissions one-by-one.

Example request (submit a job)

```cmd
curl -X POST http://localhost:3000/submit -H "Content-Type: application/json" -d "{\"probemId\": 1, \"code\": \"console.log('hi')\", \"language\": \"js\"}"
```

Troubleshooting

- If the backend or worker fails to connect to Redis, ensure Docker Desktop is running and the Redis container is up and accessible on port 6379.
- If you prefer not to install TypeScript globally, use `npx tsc` (as shown above) to compile.
- If you get ESM/module errors, ensure you're using a Node version that supports ES modules (Node 16+). You can also run the code using `ts-node` (install with `npm i -D ts-node typescript`) and then `npx ts-node-esm src/index.ts`.

Next steps / improvements

- Add `scripts` entries in each `package.json` (e.g. `build`, `start`) to simplify running.
- Add a `docker-compose` service for the app + worker to simplify local development.
- Add configuration (dotenv) for Redis host/port and other environment variables.
