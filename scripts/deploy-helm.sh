#!/usr/bin/env bash
set -euo pipefail

RELEASE="${RELEASE:-redis-lufthansa-chatbot}"
NAMESPACE="${NAMESPACE:-redis-lufthansa}"
IMAGE_REPOSITORY="${IMAGE_REPOSITORY:-docker.io/mannivattapally897/redis-lufthansa-chatbot}"
IMAGE_TAG="${IMAGE_TAG:-dev}"

helm upgrade --install "$RELEASE" charts/redis-lufthansa-chatbot \
  --namespace "$NAMESPACE" \
  --create-namespace \
  --set image.repository="$IMAGE_REPOSITORY" \
  --set image.tag="$IMAGE_TAG"

echo
echo "Release: $RELEASE"
echo "Namespace: $NAMESPACE"
echo "Images:"
echo "  ${IMAGE_REPOSITORY}:api-${IMAGE_TAG}"
echo "  ${IMAGE_REPOSITORY}:web-${IMAGE_TAG}"
echo
echo "Access locally with:"
echo "  kubectl -n $NAMESPACE port-forward svc/${RELEASE}-web 8088:80"
echo "  open http://localhost:8088"
