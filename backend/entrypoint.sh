#!/bin/sh
set -e

node dist/server.js &
API_PID=$!

# aguarda o servidor responder
until curl -s http://localhost:3000/health > /dev/null; do
  echo "Aguardando API..."
  sleep 2
done

# tenta registrar o usuário; ignora erro caso ele já exista
curl -s -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"teste","email":"teste@exemplo.com","password":"teste123"}' \
  || true

wait "$API_PID"