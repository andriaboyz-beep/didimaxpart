// ============================================================
// DIDIMAX Backend — SQLite via sql.js (pure WASM, no native)
// Persists to didimax.sqlite file on disk
// ============================================================
const path  = require('path');
const fs    = require('fs');
const bcrypt = require('bcryptjs');

const DB_FILE = path.join(__dirname, 'didimax.sqlite');

// We use a single persistent DB instance
let _db = null;

async function getDb() {
  if (_db) return _db;

  const initSqlJs = require('sql.js');
  const SQL = await initSqlJs();

  if (fs.existsSync(DB_FILE)) {
    const buf = fs.readFileSync(DB_FILE);
    _db = new SQL.Database(buf);
  } else {
    _db = new SQL.Database();
  }

  // Auto-save every 3 seconds
  setInterval(() => saveDb(), 3000);

  return _db;
}

function saveDb() {
  if (!_db) return;
  try {
    const data = _db.export();
    fs.writeFileSync(DB_FILE, Buffer.from(data));
  } catch (e) { /* ignore */ }
}

// Synchronous helpers that match better-sqlite3's API
function run(sql, params = []) {
  _db.run(sql, params);
}

function get(sql, params = []) {
  const stmt = _db.prepare(sql);
  stmt.bind(params);
  if (stmt.step()) {
    const row = stmt.getAsObject();
    stmt.free();
    return row;
  }
  stmt.free();
  return null;
}

function all(sql, params = []) {
  const rows = [];
  const stmt = _db.prepare(sql);
  stmt.bind(params);
  while (stmt.step()) rows.push(stmt.getAsObject());
  stmt.free();
  return rows;
}

// Returns lastInsertRowId
function insert(sql, params = []) {
  _db.run(sql, params);
  return _db.exec('SELECT last_insert_rowid() as id')[0].values[0][0];
}

async function setupDb() {
  await getDb();

  _db.run(`PRAGMA foreign_keys = ON`);

  _db.run(`CREATE TABLE IF NOT EXISTS users (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    email         TEXT    NOT NULL UNIQUE,
    password_hash TEXT    NOT NULL,
    name          TEXT    NOT NULL,
    role          TEXT    NOT NULL DEFAULT 'trader',
    verified      INTEGER NOT NULL DEFAULT 0,
    created_at    TEXT    NOT NULL DEFAULT (datetime('now'))
  )`);

  _db.run(`CREATE TABLE IF NOT EXISTS workspaces (
    id           INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id      INTEGER NOT NULL,
    type         TEXT    NOT NULL DEFAULT 'area_trader',
    name         TEXT    NOT NULL,
    balance      REAL    NOT NULL DEFAULT 0,
    equity       REAL    NOT NULL DEFAULT 0,
    margin       REAL    NOT NULL DEFAULT 0,
    free_margin  REAL    NOT NULL DEFAULT 0,
    floating_pl  REAL    NOT NULL DEFAULT 0,
    bonus        REAL    NOT NULL DEFAULT 0,
    created_at   TEXT    NOT NULL DEFAULT (datetime('now'))
  )`);

  _db.run(`CREATE TABLE IF NOT EXISTS instruments (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    symbol     TEXT    NOT NULL,
    name       TEXT    NOT NULL,
    category   TEXT    NOT NULL,
    base_price REAL    NOT NULL,
    spread     REAL    NOT NULL DEFAULT 0.1,
    decimals   INTEGER NOT NULL DEFAULT 2
  )`);

  _db.run(`CREATE TABLE IF NOT EXISTS prices (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    instrument_id INTEGER NOT NULL,
    bid           REAL    NOT NULL,
    ask           REAL    NOT NULL,
    change_pct    REAL    NOT NULL DEFAULT 0,
    high          REAL    NOT NULL,
    low           REAL    NOT NULL,
    updated_at    TEXT    NOT NULL DEFAULT (datetime('now'))
  )`);

  _db.run(`CREATE TABLE IF NOT EXISTS positions (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id       INTEGER NOT NULL,
    workspace_id  INTEGER NOT NULL,
    symbol        TEXT    NOT NULL,
    type          TEXT    NOT NULL,
    lot           REAL    NOT NULL,
    open_price    REAL    NOT NULL,
    current_price REAL    NOT NULL DEFAULT 0,
    pl            REAL    NOT NULL DEFAULT 0,
    swap          REAL    NOT NULL DEFAULT 0,
    commission    REAL    NOT NULL DEFAULT 0,
    status        TEXT    NOT NULL DEFAULT 'open',
    opened_at     TEXT    NOT NULL DEFAULT (datetime('now')),
    closed_at     TEXT
  )`);

  _db.run(`CREATE TABLE IF NOT EXISTS transactions (
    id           INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id      INTEGER NOT NULL,
    workspace_id INTEGER NOT NULL,
    type         TEXT    NOT NULL,
    amount       REAL    NOT NULL,
    status       TEXT    NOT NULL DEFAULT 'Berhasil',
    method       TEXT,
    note         TEXT,
    created_at   TEXT    NOT NULL DEFAULT (datetime('now'))
  )`);

  _db.run(`CREATE TABLE IF NOT EXISTS news (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    title      TEXT    NOT NULL,
    summary    TEXT,
    tag        TEXT,
    source     TEXT,
    icon       TEXT    DEFAULT '📰',
    created_at TEXT    NOT NULL DEFAULT (datetime('now'))
  )`);

  _db.run(`CREATE TABLE IF NOT EXISTS calendar (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    event_time  TEXT    NOT NULL,
    currency    TEXT    NOT NULL,
    event_name  TEXT    NOT NULL,
    impact      TEXT    NOT NULL DEFAULT 'low',
    actual      TEXT    DEFAULT '',
    forecast    TEXT    DEFAULT '',
    previous    TEXT    DEFAULT '',
    event_date  TEXT    NOT NULL DEFAULT (date('now'))
  )`);

  // Seed if empty
  const userCount = get('SELECT COUNT(*) as c FROM users').c;
  if (parseInt(userCount) === 0) {
    await seedData();
  }

  saveDb();
  console.log('✅  Database ready:', DB_FILE);
}

async function seedData() {
  console.log('🌱  Seeding demo data…');
  const hash = bcrypt.hashSync('demo123', 10);
  const userId = insert(
    `INSERT INTO users (email, password_hash, name, role, verified) VALUES (?,?,?,?,1)`,
    ['demo@didimax.com', hash, 'Muhammad Niftah', 'trader']
  );

  const adminHash = bcrypt.hashSync('admin123', 10);
  insert(
    `INSERT INTO users (email, password_hash, name, role, verified) VALUES (?,?,?,?,1)`,
    ['admin@didimax.com', adminHash, 'Admin DIDIMAX', 'admin']
  );

  const ws1 = insert(
    `INSERT INTO workspaces (user_id,type,name,balance,equity,margin,free_margin,floating_pl,bonus) VALUES (?,?,?,?,?,?,?,?,?)`,
    [userId,'area_trader','Area Trader',125430000,128250300,18430000,109820300,2820300,1250000]
  );
  const ws2 = insert(
    `INSERT INTO workspaces (user_id,type,name,balance,equity,margin,free_margin,floating_pl,bonus) VALUES (?,?,?,?,?,?,?,?,?)`,
    [userId,'area_mitra','Area Mitra',18250000,18250000,0,18250000,0,3500000]
  );

  const instruments = [
    ['XAUUSD','Gold / US Dollar',   'forex',   2384.12,0.33,2],
    ['EURUSD','Euro / US Dollar',   'forex',   1.08341,0.00016,5],
    ['GBPUSD','British Pound / USD','forex',   1.27782,0.00016,5],
    ['USDJPY','US Dollar / Yen',    'forex',   158.324,0.017,3],
    ['USDCHF','US Dollar / Franc',  'forex',   0.89241,0.00017,5],
    ['AUDUSD','Aus Dollar / USD',   'forex',   0.65781,0.00014,5],
    ['USDCAD','US Dollar / CAD',    'forex',   1.36512,0.00016,5],
    ['XAGUSD','Silver / USD',       'gold',    29.341,0.027,3],
    ['USOIL', 'US Crude Oil',       'oil',     76.45,0.08,2],
    ['UKOIL', 'Brent Crude Oil',    'oil',     80.12,0.09,2],
    ['US30',  'Dow Jones',          'indices', 38245.1,3.3,1],
    ['NAS100','Nasdaq 100',         'indices', 19841.2,3.6,1],
    ['GER40', 'Germany DAX',        'indices', 18412.3,3.8,1],
    ['BTCUSD','Bitcoin / USD',      'crypto',  67241.5,43.9,1],
    ['ETHUSD','Ethereum / USD',     'crypto',  3241.12,2.76,2],
  ];

  instruments.forEach(([sym,name,cat,base,spread,dec]) => {
    const instId = insert(
      `INSERT INTO instruments (symbol,name,category,base_price,spread,decimals) VALUES (?,?,?,?,?,?)`,
      [sym,name,cat,base,spread,dec]
    );
    const change = +(Math.random()*2-1).toFixed(2);
    insert(
      `INSERT INTO prices (instrument_id,bid,ask,change_pct,high,low) VALUES (?,?,?,?,?,?)`,
      [instId, base, +(base+spread).toFixed(dec), change, +(base*1.005).toFixed(dec), +(base*0.995).toFixed(dec)]
    );
  });

  insert(`INSERT INTO positions (user_id,workspace_id,symbol,type,lot,open_price,current_price,pl,swap,commission) VALUES (?,?,?,?,?,?,?,?,?,?)`,
    [userId,ws1,'XAUUSD','Buy',1.00,2348.12,2384.45,689000,-2100,-500]);
  insert(`INSERT INTO positions (user_id,workspace_id,symbol,type,lot,open_price,current_price,pl,swap,commission) VALUES (?,?,?,?,?,?,?,?,?,?)`,
    [userId,ws1,'XAUUSD','Sell',0.50,2380.34,2384.45,-100800,-1050,-250]);
  insert(`INSERT INTO positions (user_id,workspace_id,symbol,type,lot,open_price,current_price,pl,swap,commission) VALUES (?,?,?,?,?,?,?,?,?,?)`,
    [userId,ws1,'GBPUSD','Buy',2.00,1.27980,1.27782,-231800,-4200,-1000]);

  const txs = [
    [userId,ws1,'Deposit',10000000,'Berhasil','Bank Transfer','2024-07-12 15:00:00'],
    [userId,ws1,'Withdraw',-5000000,'Berhasil','Bank BCA','2024-07-10 10:22:00'],
    [userId,ws1,'Transfer Internal',-2000000,'Berhasil','Area Mitra','2024-05-08 11:00:00'],
    [userId,ws1,'Deposit',25000000,'Berhasil','Bank Mandiri','2024-05-01 09:15:00'],
    [userId,ws1,'Withdraw',-8000000,'Berhasil','Bank BNI','2024-04-15 14:30:00'],
    [userId,ws2,'Deposit',18000000,'Berhasil','Transfer Mitra','2024-03-20 09:00:00'],
  ];
  txs.forEach(t => insert(
    `INSERT INTO transactions (user_id,workspace_id,type,amount,status,method,created_at) VALUES (?,?,?,?,?,?,?)`, t
  ));

  const newsList = [
    ['XAUUSD Berpotensi Menguji Zona Emas Antara Dollar AS Inflasi A3','Emas (XAU/USD) bergerak naik di sesi Asia karena sentimen risk-off mendorong permintaan safe haven.','XAUUSD','DIDIMAX Analysis','📈'],
    ['The Fed Pertahankan Suku Bunga di Level Saat Ini','Federal Reserve mempertahankan suku bunga acuan di kisaran 5.25%-5.50% dengan komentar hawkish.','USD','Market Update','🏦'],
    ['Pasar Asia Dibuka Menguat Didukung Data Manufaktur','Mayoritas indeks Asia membuka sesi perdagangan dengan penguatan didukung PMI China.','INDICES','Market Update','🌏'],
    ['Bitcoin Tembus $67,000 di Tengah Optimisme ETF','Bitcoin melonjak menembus $67,000 seiring meningkatnya minat institusional.','CRYPTO','Crypto Update','₿'],
  ];
  newsList.forEach(n => insert(
    `INSERT INTO news (title,summary,tag,source,icon) VALUES (?,?,?,?,?)`, n
  ));

  const cals = [
    ['13:30','USD','Core CPI m/m','high','0.3%','0.3%','0.4%'],
    ['13:30','USD','FOMC Meeting Minutes','high','','',''],
    ['15:00','USD','Retail Sales m/m','medium','','0.4%','-0.3%'],
    ['16:30','USD','Crude Oil Inventories','medium','','-1.2M','3.7M'],
    ['17:00','EUR','Unemployment Change','low','','10K','-18K'],
    ['19:00','GBP','BOE Gov Bailey Speaks','high','','',''],
    ['21:30','USD','Initial Jobless Claims','medium','','215K','212K'],
  ];
  cals.forEach(c => insert(
    `INSERT INTO calendar (event_time,currency,event_name,impact,actual,forecast,previous) VALUES (?,?,?,?,?,?,?)`, c
  ));

  console.log('✅  Seed complete. Demo: demo@didimax.com / demo123');
}

module.exports = { getDb, setupDb, get, all, run, insert, saveDb };
