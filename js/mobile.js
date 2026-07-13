/* ============================================
   DIDIMAX — Mobile App Logic
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Status Bar Clock ────────────────────── */
  function updateClock() {
    const now = new Date();
    const h = now.getHours().toString().padStart(2,'0');
    const m = now.getMinutes().toString().padStart(2,'0');
    document.querySelectorAll('.status-time').forEach(el => {
      el.textContent = h + ':' + m;
    });
  }
  updateClock();
  setInterval(updateClock, 30000);

  /* ── Bottom Nav ──────────────────────────── */
  const screens = document.querySelectorAll('.screen');
  const navTabs = document.querySelectorAll('.nav-tab');

  function showScreen(screenId) {
    screens.forEach(s => s.classList.remove('active'));
    navTabs.forEach(t => t.classList.remove('active'));

    const target = document.getElementById(screenId);
    if (target) {
      target.classList.add('active');
    }
    const tab = document.querySelector(`.nav-tab[data-screen="${screenId}"]`);
    if (tab) tab.classList.add('active');
  }

  navTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const screenId = tab.dataset.screen;
      showScreen(screenId);

      // Lazy init chart on dashboard
      if (screenId === 'screen-dashboard' && !mobChartInit) {
        initMobChart();
      }
    });
  });

  /* ── Workspace Selection ─────────────────── */
  document.querySelectorAll('.ws-card').forEach(card => {
    card.addEventListener('click', () => {
      document.querySelectorAll('.ws-card').forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      setTimeout(() => showScreen('screen-dashboard'), 300);
      if (!mobChartInit) setTimeout(initMobChart, 400);
    });
  });

  /* ── Theme Toggle ────────────────────────── */
  document.querySelectorAll('.theme-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      window.DM && DM.toggleTheme && DM.toggleTheme();
      setTimeout(() => { if (mobChart) mobChart.render(); }, 50);
    });
  });

  /* ── Mini Chart (Dashboard) ──────────────── */
  let mobChart = null;
  let mobChartInit = false;
  const xauInst = DM.instruments.find(i => i.symbol === 'XAUUSD' && i.cat === 'forex');

  function initMobChart() {
    mobChartInit = true;
    const container = document.getElementById('mob-chart-container');
    if (!container || mobChart) return;

    mobChart = new CandlestickChart('mob-chart-container', {
      padding: { top: 8, right: 44, bottom: 20, left: 4 },
    });
    const candles = DM.generateCandles(60, 2360, 12);
    mobChart.setData(candles);

    let liveCandle = { ...candles[candles.length - 1] };
    setInterval(() => {
      const delta = (Math.random() - 0.48) * 2;
      liveCandle.close = +(liveCandle.close + delta).toFixed(2);
      liveCandle.high  = Math.max(liveCandle.high,  liveCandle.close);
      liveCandle.low   = Math.min(liveCandle.low,   liveCandle.close);
      mobChart.appendCandle({ ...liveCandle });
      updateMobPrice();
    }, 2000);
  }

  function updateMobPrice() {
    const priceEl  = document.getElementById('mob-chart-price');
    const changeEl = document.getElementById('mob-chart-change');
    if (!priceEl || !xauInst) return;
    DM.simulateTick(xauInst);
    priceEl.textContent = xauInst.bid.toFixed(2);
    const isPos = xauInst.change >= 0;
    changeEl.textContent = (isPos ? '+' : '') + xauInst.change.toFixed(2) + '%';
    changeEl.className = 'mob-chart-change ' + (isPos ? 'positive' : 'negative');
  }

  /* ── Mobile TF buttons ───────────────────── */
  document.querySelectorAll('.mob-tf-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.mob-tf-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      if (mobChart) {
        const c = DM.generateCandles(60, 2350 + Math.random() * 40, 12);
        mobChart.setData(c);
      }
    });
  });

  /* ── Mobile Market Watch ─────────────────── */
  let mobMwFilter = 'forex';

  function renderMobMarket() {
    const list = document.getElementById('mob-market-list');
    if (!list) return;
    const items = DM.instruments.filter(i => i.cat === mobMwFilter);
    list.innerHTML = items.map((inst, i) => {
      const decimals = inst.bid > 1000 ? 1 : inst.bid > 10 ? 2 : inst.bid > 1 ? 4 : 5;
      const isPos = inst.change >= 0;
      return `
        <div class="mob-market-item slide-up" style="animation-delay:${i*0.04}s" id="mob-mw-${inst.symbol}-${inst.cat}">
          <div class="mob-market-left">
            <div class="mob-market-symbol">${inst.symbol}</div>
            <div class="mob-market-name">${inst.name}</div>
          </div>
          <div class="mob-market-right">
            <div class="mob-market-price" id="mob-price-${inst.symbol}-${inst.cat}">${inst.bid.toFixed(decimals)}</div>
            <span class="mob-market-change ${isPos ? 'up' : 'down'}" id="mob-chg-${inst.symbol}-${inst.cat}">
              ${isPos ? '+' : ''}${inst.change.toFixed(2)}%
            </span>
          </div>
        </div>
      `;
    }).join('');
  }

  document.querySelectorAll('.mob-mw-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.mob-mw-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      mobMwFilter = btn.dataset.cat;
      renderMobMarket();
    });
  });

  renderMobMarket();

  // Ticker for mobile market
  setInterval(() => {
    const items = DM.instruments.filter(i => i.cat === mobMwFilter);
    items.forEach(inst => {
      DM.simulateTick(inst);
      const decimals = inst.bid > 1000 ? 1 : inst.bid > 10 ? 2 : inst.bid > 1 ? 4 : 5;
      const priceEl = document.getElementById(`mob-price-${inst.symbol}-${inst.cat}`);
      const chgEl   = document.getElementById(`mob-chg-${inst.symbol}-${inst.cat}`);
      const rowEl   = document.getElementById(`mob-mw-${inst.symbol}-${inst.cat}`);
      if (priceEl) {
        priceEl.textContent = inst.bid.toFixed(decimals);
        priceEl.style.color = inst._direction === 'up' ? 'var(--color-positive)' : 'var(--color-negative)';
      }
      if (chgEl) {
        const isPos = inst.change >= 0;
        chgEl.textContent = (isPos ? '+' : '') + inst.change.toFixed(2) + '%';
        chgEl.className = `mob-market-change ${isPos ? 'up' : 'down'}`;
      }
    });
  }, 1300);

  /* ── Transaksi Screen ────────────────────── */
  let txFilter = 'all';

  function renderTransaksi() {
    const list = document.getElementById('mob-tx-list');
    if (!list) return;

    const filterMap = { 'all': null, 'deposit': 'Deposit', 'withdraw': 'Withdraw', 'transfer': 'Transfer Internal' };
    const filterValue = filterMap[txFilter];

    const items = filterValue
      ? DM.transactions.filter(t => t.type === filterValue)
      : DM.transactions;

    const iconMap = {
      'Deposit': { icon: '⬇️', cls: 'deposit' },
      'Withdraw': { icon: '⬆️', cls: 'withdraw' },
      'Transfer Internal': { icon: '↔️', cls: 'transfer' },
    };

    list.innerHTML = items.map((tx, i) => {
      const { icon, cls } = iconMap[tx.type] || { icon: '💳', cls: 'deposit' };
      const isPos = tx.amount > 0;
      const amtStr = (isPos ? '+' : '') + 'Rp ' + Math.abs(tx.amount).toLocaleString('id-ID');
      return `
        <div class="mob-tx-item slide-up" style="animation-delay:${i*0.06}s">
          <div class="mob-tx-icon ${cls}">${icon}</div>
          <div class="mob-tx-body">
            <div class="mob-tx-type">${tx.type}</div>
            <div class="mob-tx-date">${tx.date}</div>
          </div>
          <div class="mob-tx-right">
            <div class="mob-tx-amount ${isPos ? 'positive' : 'negative'}">${amtStr}</div>
            <div class="mob-tx-status">${tx.status}</div>
          </div>
        </div>
      `;
    }).join('');
  }

  document.querySelectorAll('.mob-tx-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.mob-tx-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      txFilter = tab.dataset.tx;
      renderTransaksi();
    });
  });

  renderTransaksi();

  /* ── Analisa Screen ──────────────────────── */
  renderAnalisa();

  function renderAnalisa() {
    const list = document.getElementById('mob-analisa-list');
    if (!list) return;
    const icons = ['📈','🏦','🌏'];
    list.innerHTML = DM.news.map((n, i) => `
      <div class="mob-news-item slide-up" style="animation-delay:${i*0.08}s">
        <div class="mob-news-thumb">${icons[i % icons.length]}</div>
        <div class="mob-news-tag">
          <span class="badge badge-primary">${n.tag}</span>
          <span class="badge" style="background:transparent;color:var(--text-muted);margin-left:4px;">${n.time}</span>
        </div>
        <div class="mob-news-title">${n.title}</div>
        <div class="mob-news-meta">
          <span>📍 ${n.source}</span>
          <span>•</span>
          <span>${n.time}</span>
        </div>
      </div>
    `).join('');
  }

  /* ── Init first screen ───────────────────── */
  showScreen('screen-workspace');
});
