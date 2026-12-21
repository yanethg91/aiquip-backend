#!/bin/bash
# Runbook QA: garantiza postgres embebido + backend aiQuip arriba y saludado.
set -u
cd /home/z/my-project/work/aiquip-backend-rama

python3 -c "
import pgserver
srv = pgserver.get_server('/home/z/my-project/work/pgdata', cleanup_mode=None)
print('postgres OK')" || exit 1

pkill -f "node dist/src/main.js" 2>/dev/null
sleep 2

node dist/src/main.js > /tmp/backend-rama.log 2>&1 &
NPID=$!

for i in $(seq 1 45); do
  sleep 2
  if curl -s -m 3 -X POST http://localhost:8888/graphql -H "Content-Type: application/json" -d '{"query":"{ __typename }"}' | grep -q "__typename"; then
    echo "BACKEND ARRIBA (pid $NPID, iter $i)"
    rg -o "Error: .*" /tmp/backend-rama.log | head -3 || true
    exit 0
  fi
done
echo "BACKEND NO ARRIBO; últimos errores:"
rg -v "InstanceLoader|dependencies initialized|Mapped|Retrying" /tmp/backend-rama.log | tail -8
exit 1
