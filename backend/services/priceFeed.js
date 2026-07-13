// ============================================================
// DIDIMAX — Live Price Feed (sql.js version)
// ============================================================
const db = require('../db/setup');

const priceState    = new Map();
const connectedClients = new Set();

function initPriceFeed() {
  const instruments = db.all(`
    SELECT i.id, i.symbol, i.category, i.base_price, i.spread, i.decimals,
           p.bid, p.ask, p.change_pct, p.high, p.low
    FROM instruments i LEFT JOIN prices p ON p.instrument_id = i.id
  `);

  instruments.forEach(inst => {
    priceState.set(inst.id, {
      id: inst.id, symbol: inst.symbol, category: inst.category,
      spread: inst.spread, decimals: inst.decimals,
      bid: inst.bid || inst.base_price,
      ask: inst.ask || (inst.base_price + inst.spread),
      change_pct: inst.change_pct || 0,
      high: inst.high || inst.base_price,
      low:  inst.low  || inst.base_price,
    });
  });
  console.log(`📡  Price feed init: ${priceState.size} instruments`);
}

function getVolatility(inst) {
  switch (inst.category) {
    case 'forex':   return inst.symbol.includes('JPY') ? 0.008 : inst.symbol.startsWith('XAU') ? 0.12 : 0.00008;
    case 'gold':    return 0.12;
    case 'oil':     return 0.05;
    case 'indices': return 2.5;
    case 'crypto':  return inst.symbol.startsWith('BTC') ? 40 : 4;
    default:        return 0.001;
  }
}

function tick(inst) {
  const delta = (Math.random() - 0.498) * getVolatility(inst);
  const dec   = inst.decimals;
  inst.bid        = +Math.max(0.0001, inst.bid + delta).toFixed(dec);
  inst.ask        = +(inst.bid + inst.spread).toFixed(dec);
  if (inst.bid > inst.high) inst.high = inst.bid;
  if (inst.bid < inst.low)  inst.low  = inst.bid;
  inst.change_pct = +(inst.change_pct + (Math.random() - 0.498) * 0.04).toFixed(2);
  inst.direction  = delta > 0 ? 'up' : 'down';
}

function formatInst(inst) {
  return {
    id: inst.id, symbol: inst.symbol, category: inst.category,
    bid: inst.bid, ask: inst.ask, change_pct: inst.change_pct,
    high: inst.high, low: inst.low,
    direction: inst.direction || 'up',
    spread: inst.spread, decimals: inst.decimals,
  };
}

function persistPrices() {
  priceState.forEach(inst => {
    try {
      db.run(
        'UPDATE prices SET bid=?, ask=?, change_pct=?, high=?, low=?, updated_at=datetime("now") WHERE instrument_id=?',
        [inst.bid, inst.ask, inst.change_pct, inst.high, inst.low, inst.id]
      );
    } catch {}
  });
  db.saveDb();
}

function registerClient(ws) {
  connectedClients.add(ws);
  const snapshot = Array.from(priceState.values()).map(formatInst);
  ws.send(JSON.stringify({ type: 'snapshot', data: snapshot }));
  ws.on('close', () => connectedClients.delete(ws));
  ws.on('error', () => connectedClients.delete(ws));
}

function startTicking() {
  setInterval(() => {
    const updates = [];
    priceState.forEach(inst => { tick(inst); updates.push(formatInst(inst)); });
    const msg = JSON.stringify({ type: 'tick', data: updates });
    connectedClients.forEach(ws => {
      if (ws.readyState === 1) { try { ws.send(msg); } catch { connectedClients.delete(ws); } }
    });
  }, 600);

  setInterval(persistPrices, 5000);
}

function getPriceState() { return priceState; }
module.exports = { initPriceFeed, startTicking, registerClient, getPriceState };
