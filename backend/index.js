// ============================================================
// DIDIMAX Backend — Express Server Entry Point
// ============================================================
const express    = require('express');
const cors       = require('cors');
const http       = require('http');
const { WebSocketServer } = require('ws');
const { setupDb } = require('./db/setup');
const { initPriceFeed, startTicking, registerClient } = require('./services/priceFeed');

// ── Routes ────────────────────────────────────────────────
const authRoutes        = require('./routes/auth');
const accountRoutes     = require('./routes/account');
const instrumentRoutes  = require('./routes/instruments');
const positionRoutes    = require('./routes/positions');
const transactionRoutes = require('./routes/transactions');
const newsRoutes        = require('./routes/news');
const calendarRoutes    = require('./routes/calendar');

const PORT    = process.env.PORT    || 3001;
const WS_PORT = process.env.WS_PORT || 3001; // shared with HTTP

// ── Boot sequence (async) ─────────────────────────────────
async function boot() {
  await setupDb();
  initPriceFeed();

// ── Express App ───────────────────────────────────────────
const app = express();

app.use(cors({ origin: ['http://localhost:3000', 'http://127.0.0.1:3000'], credentials: true }));
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => res.json({
  status: 'ok',
  time: new Date().toISOString(),
  version: '1.0.0',
  name: 'DIDIMAX API',
}));

// Mount routes
app.use('/api/auth',         authRoutes);
app.use('/api/account',      accountRoutes);
app.use('/api/instruments',  instrumentRoutes);
app.use('/api/positions',    positionRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/news',         newsRoutes);
app.use('/api/calendar',     calendarRoutes);

// 404 handler
app.use((req, res) => res.status(404).json({ error: `Route ${req.method} ${req.path} tidak ditemukan` }));

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: err.message || 'Internal Server Error' });
});

// ── HTTP + WebSocket Server ───────────────────────────────
const server = http.createServer(app);

const wss = new WebSocketServer({ server, path: '/ws' });

wss.on('connection', (ws, req) => {
  console.log(`🔌  WS connected [${req.socket.remoteAddress}] total=${wss.clients.size}`);
  registerClient(ws);

  ws.on('message', (raw) => {
    try {
      const msg = JSON.parse(raw.toString());
      // Clients can request a snapshot refresh
      if (msg.type === 'ping') ws.send(JSON.stringify({ type: 'pong', time: Date.now() }));
    } catch {}
  });

  ws.on('close', () => {
    console.log(`🔌  WS disconnected. total=${wss.clients.size}`);
  });
});

// ── Start ─────────────────────────────────────────────────
server.listen(PORT, () => {
  console.log('');
  console.log('╔══════════════════════════════════════════════╗');
  console.log('║   DIDIMAX API Server                         ║');
  console.log(`║   REST  → http://localhost:${PORT}/api          ║`);
  console.log(`║   WS    → ws://localhost:${PORT}/ws             ║`);
  console.log('╚══════════════════════════════════════════════╝');
  console.log('');

  startTicking();
  console.log('📡  Price feed started');
  console.log('✅  Demo: demo@didimax.com / demo123');
});
} // end boot()

boot().catch(console.error);
