#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"

open_url() {
  if command -v xdg-open >/dev/null 2>&1; then
    xdg-open http://localhost:3000 >/dev/null 2>&1 || true
  elif command -v open >/dev/null 2>&1; then
    open http://localhost:3000 >/dev/null 2>&1 || true
  fi
}

echo "Starting Santa Cruz Civic Pulse at http://localhost:3000"
echo "No API keys or secrets are required."

if command -v docker >/dev/null 2>&1 && docker info >/dev/null 2>&1; then
  echo "Docker detected. Building and starting the app..."
  if command -v docker-compose >/dev/null 2>&1; then
    docker-compose up --build -d
  else
    docker compose up --build -d
  fi
  open_url
  echo "App is starting. Visit http://localhost:3000"
  exit 0
fi

if ! command -v npm >/dev/null 2>&1; then
  echo "Docker is unavailable and npm was not found."
  echo "Install Docker Desktop or Node.js 20+, then run this launcher again."
  exit 1
fi

echo "Docker unavailable. Falling back to Node/npm..."
npm install
open_url
npm run dev
