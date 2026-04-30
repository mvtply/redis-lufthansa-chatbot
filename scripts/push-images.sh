#!/usr/bin/env bash
set -euo pipefail

IMAGE_REPOSITORY="${IMAGE_REPOSITORY:-docker.io/mannivattapally897/redis-lufthansa-chatbot}"
IMAGE_TAG="${IMAGE_TAG:-dev}"

docker push "${IMAGE_REPOSITORY}:api-${IMAGE_TAG}"
docker push "${IMAGE_REPOSITORY}:web-${IMAGE_TAG}"

echo "Pushed:"
echo "  ${IMAGE_REPOSITORY}:api-${IMAGE_TAG}"
echo "  ${IMAGE_REPOSITORY}:web-${IMAGE_TAG}"
