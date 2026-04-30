# Redis x Lufthansa Chatbot Demo

A full-stack demo that recreates the Lufthansa Elisa assistant experience with Redis-Lufthansa joint branding. The app uses a Vite React frontend, an Express API, and Redis as the mock database for deterministic travel support answers.

## What Is Included

- Chat UI with Lufthansa-style assistant flow and Redis visual identity.
- Fixed Redis-backed answers for common travel support topics.
- REST API endpoints:
  - `GET /api/health`
  - `GET /api/prompts`
  - `POST /api/chat`
- Dockerfiles for web and API images.
- Helm chart for web, API, and Redis.
- Local scripts for asset fetch, image build/push, and Helm deployment.

## Local Development

```sh
npm install
npm run fetch:assets
npm run dev
```

The web app runs on `http://localhost:5173` and proxies API calls to `http://localhost:8080`.

For a local Redis dependency:

```sh
docker run --rm -p 6379:6379 redis:7-alpine
```

If Redis is not available, the API still returns deterministic in-memory answers so the demo remains usable.

## Docker Images

The scripts default to the Docker Hub namespace discovered during planning:

```sh
export IMAGE_REPOSITORY=docker.io/mannivattapally897/redis-lufthansa-chatbot
export IMAGE_TAG=dev
export PLATFORM=linux/amd64
npm run docker:build
npm run docker:push
```

Images use component tags:

- `docker.io/mannivattapally897/redis-lufthansa-chatbot:web-dev`
- `docker.io/mannivattapally897/redis-lufthansa-chatbot:api-dev`

## Kubernetes With Helm

```sh
export IMAGE_REPOSITORY=docker.io/mannivattapally897/redis-lufthansa-chatbot
export IMAGE_TAG=dev
export NAMESPACE=redis-lufthansa
npm run deploy
```

For GKE or another managed cluster, authenticate with the provider first so `kubectl config current-context` points at the target cluster. The chart exposes optional ingress values:

```sh
helm upgrade --install redis-lufthansa-chatbot charts/redis-lufthansa-chatbot \
  --namespace redis-lufthansa \
  --create-namespace \
  --set image.repository=docker.io/mannivattapally897/redis-lufthansa-chatbot \
  --set image.tag=dev \
  --set ingress.enabled=true \
  --set ingress.host=chatbot.example.com
```

## Logo Sources

The fetch script stores copies under `apps/web/public/logos`.

- Redis SVG: `https://upload.wikimedia.org/wikipedia/commons/e/ee/Redis_logo.svg`
- Lufthansa SVG: `https://upload.wikimedia.org/wikipedia/commons/b/b8/Lufthansa_Logo_2018.svg`

Trademarked assets are included for this joint-branded demo only.
