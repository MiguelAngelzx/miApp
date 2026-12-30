#!/bin/bash
echo "=== Levantando contenedores de miApp ==="
cd "$(dirname "$0")/.."
docker compose up -d --build
docker compose ps
