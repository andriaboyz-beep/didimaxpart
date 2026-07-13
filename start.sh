#!/bin/bash
# ============================================================
# DIDIMAX — Start Both Servers
# ============================================================
NODE="/Users/mac/Library/Caches/ms-playwright-go/1.57.0/node"
NPM_CLI="/Users/mac/Documents/DIDIMAX New Website/.npm-local/npm-pkg/bin/npm-cli.js"
ROOT="/Users/mac/Documents/DIDIMAX New Website"

export PATH="/Users/mac/Library/Caches/ms-playwright-go/1.57.0:$PATH"

echo ""
echo "╔══════════════════════════════════════════════╗"
echo "║   DIDIMAX Full-Stack Launcher                ║"
echo "╚══════════════════════════════════════════════╝"
echo ""

# Start backend
echo "🚀  Starting Backend (port 3001)..."
cd "$ROOT/backend"
$NODE index.js &
BACKEND_PID=$!
echo "    PID: $BACKEND_PID"

sleep 2

# Start frontend
echo "🎨  Starting Frontend (port 3000)..."
cd "$ROOT/frontend"
$NODE "$NPM_CLI" run dev &
FRONTEND_PID=$!
echo "    PID: $FRONTEND_PID"

echo ""
echo "✅  Both servers starting!"
echo ""
echo "   🌐 Frontend  →  http://localhost:3000"
echo "   🔧 Backend   →  http://localhost:3001/api/health"
echo "   📡 WebSocket →  ws://localhost:3001/ws"
echo ""
echo "   📧 Demo: demo@didimax.com"
echo "   🔑 Pass:  demo123"
echo ""
echo "Press CTRL+C to stop all servers."
echo ""

# Wait for both
trap "echo 'Stopping...'; kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit 0" INT TERM
wait
