#!/usr/bin/env bash
set -euo pipefail

IMAGE_REPOSITORY="${IMAGE_REPOSITORY:-docker.io/mannivattapally897/redis-lufthansa-chatbot}"
IMAGE_TAG="${IMAGE_TAG:-dev}"
PLATFORM="${PLATFORM:-linux/amd64}"

docker buildx build --platform "$PLATFORM" --load -f apps/api/Dockerfile -t "${IMAGE_REPOSITORY}:api-${IMAGE_TAG}" .
docker buildx build --platform "$PLATFORM" --load -f apps/web/Dockerfile -t "${IMAGE_REPOSITORY}:web-${IMAGE_TAG}" .

echo "Built:"
echo "  ${IMAGE_REPOSITORY}:api-${IMAGE_TAG}"
echo "  ${IMAGE_REPOSITORY}:web-${IMAGE_TAG}"
echo "Platform: $PLATFORM"
