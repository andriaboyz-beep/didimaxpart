/* ============================================
   DIDIMAX — Mock Data & Price Simulation
   ============================================ */

const DM = window.DM = {};

// ── Account Info ─────────────────────────────
DM.account = {
  name: 'Muhammad Niftah',
  role: 'Verified Trader',
  workspace: 'Area Trader',
  avatar: 'MN',
  balance: 125430000,
  equity: 128250300,
  margin: 18430000,
  marginPct: 14.36,
  freeMargin: 109820300,
  floatingPL: 2820300,
  floatingPLPct: 2.25,
  bonus: 1250000,
};

// ── Instruments ──────────────────────────────
DM.instruments = [
  // Forex
  { symbol: 'XAUUSD', name: 'Gold / US Dollar',   cat: 'forex',  bid: 2384.12, ask: 2384.45, change: +0.65, high: 2396.88, low: 2371.20, spread: 0.33, flag1: '🥇', flag2: '🇺🇸' },
  { symbol: 'EURUSD', name: 'Euro / US Dollar',    cat: 'forex',  bid: 1.08341, ask: 1.08357, change: +0.18, high: 1.08741, low: 1.08012, spread: 0.16, flag1: '🇪🇺', flag2: '🇺🇸' },
  { symbol: 'GBPUSD', name: 'British Pound / USD', cat: 'forex',  bid: 1.27782, ask: 1.27798, change: -0.42, high: 1.28201, low: 1.27340, spread: 0.16, flag1: '🇬🇧', flag2: '🇺🇸' },
  { symbol: 'USDJPY', name: 'US Dollar / Yen',     cat: 'forex',  bid: 158.324, ask: 158.341, change: +0.35, high: 158.765, low: 157.921, spread: 0.17, flag1: '🇺🇸', flag2: '🇯🇵' },
  { symbol: 'USDCHF', name: 'US Dollar / Franc',   cat: 'forex',  bid: 0.89241, ask: 0.89258, change: -0.11, high: 0.89612, low: 0.88980, spread: 0.17, flag1: '🇺🇸', flag2: '🇨🇭' },
  { symbol: 'AUDUSD', name: 'Aus Dollar / USD',    cat: 'forex',  bid: 0.65781, ask: 0.65795, change: +0.22, high: 0.66120, low: 0.65401, spread: 0.14, flag1: '🇦🇺', flag2: '🇺🇸' },
  { symbol: 'USDCAD', name: 'US Dollar / CAD',     cat: 'forex',  bid: 1.36512, ask: 1.36528, change: -0.08, high: 1.36901, low: 1.36200, spread: 0.16, flag1: '🇺🇸', flag2: '🇨🇦' },
  // Gold
  { symbol: 'XAUUSD', name: 'Gold / USD',          cat: 'gold',   bid: 2384.12, ask: 2384.45, change: +0.65, high: 2396.88, low: 2371.20, spread: 0.33, flag1: '🥇', flag2: '🇺🇸' },
  { symbol: 'XAGUSD', name: 'Silver / USD',        cat: 'gold',   bid: 29.341,  ask: 29.368,  change: +1.12, high: 29.712,  low: 28.921,  spread: 0.27, flag1: '🥈', flag2: '🇺🇸' },
  // Oil
  { symbol: 'USOIL',  name: 'US Crude Oil',        cat: 'oil',    bid: 76.45,   ask: 76.53,   change: -0.62, high: 77.12,   low: 75.89,   spread: 0.08, flag1: '🛢️', flag2: '🇺🇸' },
  { symbol: 'UKOIL',  name: 'Brent Crude Oil',     cat: 'oil',    bid: 80.12,   ask: 80.21,   change: -0.45, high: 80.98,   low: 79.54,   spread: 0.09, flag1: '🛢️', flag2: '🇬🇧' },
  // Indices
  { symbol: 'US30',   name: 'Dow Jones',           cat: 'indices',bid: 38245.1, ask: 38248.4, change: +0.32, high: 38512.0, low: 38010.0, spread: 3.3,  flag1: '📈', flag2: '🇺🇸' },
  { symbol: 'NAS100', name: 'Nasdaq 100',          cat: 'indices',bid: 19841.2, ask: 19844.8, change: +0.58, high: 20012.0, low: 19654.0, spread: 3.6,  flag1: '📊', flag2: '🇺🇸' },
  { symbol: 'GER40',  name: 'Germany DAX',         cat: 'indices',bid: 18412.3, ask: 18416.1, change: -0.24, high: 18604.0, low: 18320.0, spread: 3.8,  flag1: '📉', flag2: '🇩🇪' },
  // Crypto
  { symbol: 'BTCUSD', name: 'Bitcoin / USD',       cat: 'crypto', bid: 67241.5, ask: 67285.4, change: +2.14, high: 68120.0, low: 65801.0, spread: 43.9, flag1: '₿',  flag2: '🇺🇸' },
  { symbol: 'ETHUSD', name: 'Ethereum / USD',      cat: 'crypto', bid: 3241.12, ask: 3243.88, change: +1.87, high: 3312.00, low: 3180.00, spread: 2.76, flag1: 'Ξ',  flag2: '🇺🇸' },
];

// ── Open Positions ────────────────────────────
DM.openPositions = [
  { ticket: '10293', instrument: 'XAUUSD', type: 'Buy',  lot: 1.00, openPrice: 2348.12, price: 2384.45, pl: +689000,  swap: -2100,  commission: -500 },
  { ticket: '10241', instrument: 'XAUUSD', type: 'Sell', lot: 0.50, openPrice: 2380.34, price: 2384.45, pl: -100800,  swap: -1050,  commission: -250 },
  { ticket: '10188', instrument: 'GBPUSD', type: 'Buy',  lot: 2.00, openPrice: 1.27980, price: 1.27782, pl: -2231800, swap: -4200,  commission: -1000 },
];

// ── News & Analysis ───────────────────────────
DM.news = [
  {
    id: 1,
    title: 'XAUUSD Berpotensi Menguji Zona Emas Antara Dollar AS Inflasi A3',
    summary: 'Emas (XAU/USD) bergerak naik di sesi Asia karena sentimen risk-off mendorong permintaan safe haven...',
    time: '0h ago',
    source: 'DIDIMAX Analysis',
    tag: 'XAUUSD',
    img: null,
  },
  {
    id: 2,
    title: 'The Fed Pertahankan Suku Bunga',
    summary: 'The Fed Pertahankan Suku Bunga di level saat ini dengan komentar hawkish yang menahan penguatan emas...',
    time: '2h ago',
    source: 'Market Update',
    tag: 'USD',
    img: null,
  },
  {
    id: 3,
    title: 'Pasar Asia Dibuka Menguat',
    summary: 'Mayoritas indeks Asia membuka sesi perdagangan pagi ini dengan penguatan didukung data manufaktur...',
    time: '4h ago',
    source: 'Market Update',
    tag: 'INDICES',
    img: null,
  },
];

// ── Economic Calendar ─────────────────────────
DM.calendar = [
  { time: '13:30', currency: 'USD', event: 'Core CPI m/m',           impact: 'high',   actual: '0.3%',  forecast: '0.3%', previous: '0.4%' },
  { time: '13:30', currency: 'USD', event: 'FOMC Meeting Minutes',    impact: 'high',   actual: '',      forecast: '',     previous: '' },
  { time: '15:00', currency: 'USD', event: 'Retail Sales m/m',        impact: 'medium', actual: '',      forecast: '0.4%', previous: '-0.3%' },
  { time: '16:30', currency: 'USD', event: 'Crude Oil Inventories',   impact: 'medium', actual: '',      forecast: '-1.2M', previous: '3.7M' },
  { time: '17:00', currency: 'EUR', event: 'Unemployment Demi. Chng', impact: 'low',    actual: '',      forecast: '10K',  previous: '-18K' },
];

// ── Transaction History ───────────────────────
DM.transactions = [
  { type: 'Deposit',           amount: +10000000,  date: '12 Jul 2024 – 15:00', status: 'Berhasil', method: 'Bank Transfer' },
  { type: 'Withdraw',          amount: -5000000,   date: '10 Jul 2024 – 10:22', status: 'Berhasil', method: 'Bank BCA' },
  { type: 'Transfer Internal', amount: -2000000,   date: '8 Mei 2024 – 11:00',  status: 'Berhasil', method: 'Area Mitra' },
  { type: 'Deposit',           amount: +25000000,  date: '1 Mei 2024 – 09:15',  status: 'Berhasil', method: 'Bank Mandiri' },
  { type: 'Withdraw',          amount: -8000000,   date: '15 Apr 2024 – 14:30', status: 'Berhasil', method: 'Bank BNI' },
];

// ── Candle Data Generator ─────────────────────
DM.generateCandles = function(count = 80, basePrice = 2350, volatility = 15) {
  const candles = [];
  let price = basePrice;
  const now = Date.now();
  const interval = 15 * 60 * 1000; // 15 min

  for (let i = count; i >= 0; i--) {
    const open = price;
    const move = (Math.random() - 0.48) * volatility;
    const close = open + move;
    const high = Math.max(open, close) + Math.random() * volatility * 0.4;
    const low  = Math.min(open, close) - Math.random() * volatility * 0.4;
    const volume = Math.floor(Math.random() * 5000 + 1000);

    candles.push({
      time: new Date(now - i * interval).toISOString(),
      open: +open.toFixed(2),
      high: +high.toFixed(2),
      low:  +low.toFixed(2),
      close: +close.toFixed(2),
      volume,
    });

    price = close;
  }
  return candles;
};

// ── Price Ticker (live simulation) ───────────
DM.simulateTick = function(instrument) {
  const volatility = instrument.symbol.includes('USD') && !instrument.symbol.includes('XAU')
    ? 0.0001 : instrument.symbol.includes('JPY') ? 0.01
    : instrument.symbol.includes('XAU') ? 0.15
    : instrument.symbol.includes('BTC') ? 50 : 0.01;

  const delta = (Math.random() - 0.498) * volatility * 4;
  instrument.bid = +(instrument.bid + delta).toFixed(
    instrument.bid < 10 ? 5 : instrument.bid < 100 ? 4 : instrument.bid < 10000 ? 2 : 1
  );
  instrument.ask = +(instrument.bid + instrument.spread).toFixed(
    instrument.bid < 10 ? 5 : instrument.bid < 100 ? 4 : instrument.bid < 10000 ? 2 : 1
  );

  const prevChange = instrument.change;
  instrument.change = +(prevChange + (Math.random() - 0.498) * 0.05).toFixed(2);
  instrument._direction = delta > 0 ? 'up' : 'down';
  return instrument;
};

// ── Format Helpers ────────────────────────────
DM.formatCurrency = (n) => {
  const abs = Math.abs(n);
  if (abs >= 1e9) return 'Rp ' + (n/1e9).toFixed(2) + 'M';
  if (abs >= 1e6) return 'Rp ' + (n/1e6).toFixed(3).replace(/\.?0+$/, '') + ' Jt';
  return 'Rp ' + n.toLocaleString('id-ID');
};

DM.formatPrice = (n, decimals) => {
  if (decimals !== undefined) return n.toFixed(decimals);
  if (n >= 10000) return n.toFixed(1);
  if (n >= 100)   return n.toFixed(2);
  if (n >= 1)     return n.toFixed(4);
  return n.toFixed(5);
};
