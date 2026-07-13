/* ============================================
   DIDIMAX — Web App Main Logic
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Sidebar toggle (mobile) ─────────────── */
  const sidebar  = document.getElementById('sidebar');
  const overlay  = document.getElementById('sidebar-overlay');
  const menuBtn  = document.getElementById('menu-btn');

  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      sidebar.classList.toggle('open');
      overlay.classList.toggle('show');
    });
  }
  if (overlay) {
    overlay.addEventListener('click', () => {
      sidebar.classList.remove('open');
      overlay.classList.remove('show');
    });
  }

  /* ── Navigation ──────────────────────────── */
  document.querySelectorAll('.nav-item[data-page]').forEach(item => {
    item.addEventListener('click', () => {
      document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
      item.classList.add('active');
      sidebar.classList.remove('open');
      overlay.classList.remove('show');
    });
  });

  /* ── Workspace tabs ──────────────────────── */
  document.querySelectorAll('.ws-tab[data-ws]').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.ws-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
    });
  });

  /* ── Market Watch Chart Timeframe ────────── */
  let activeTF = '15m';
  document.querySelectorAll('.tf-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tf-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeTF = btn.dataset.tf;
      const candles = DM.generateCandles(80, 2350 + Math.random() * 40, 12);
      mainChart.setData(candles);
    });
  });

  /* ── Market Watch Tabs ───────────────────── */
  let mwFilter = 'forex';
  let marketWatch = null;

  document.querySelectorAll('.mw-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.mw-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      mwFilter = btn.dataset.cat;
      marketWatch.setFilter(mwFilter);
    });
  });

  /* ── Live Price Header update ────────────── */
  const priceEl  = document.getElementById('chart-price');
  const changeEl = document.getElementById('chart-change');
  const xauInst  = DM.instruments.find(i => i.symbol === 'XAUUSD' && i.cat === 'forex');

  function updateChartHeader() {
    if (!xauInst || !priceEl) return;
    DM.simulateTick(xauInst);
    priceEl.textContent = xauInst.bid.toFixed(2);
    const isPos = xauInst.change >= 0;
    changeEl.textContent = (isPos ? '+' : '') + xauInst.change.toFixed(2) + '%  ' +
      (isPos ? '▲' : '▼') + Math.abs(xauInst.bid - 2369.11).toFixed(2);
    changeEl.className = 'chart-change ' + (isPos ? 'positive' : 'negative');
  }

  /* ── Candlestick Chart ───────────────────── */
  const mainChart = new CandlestickChart('main-chart-container');
  const candles   = DM.generateCandles(120, 2350, 14);
  mainChart.setData(candles);

  // Live candle update
  let liveCandle = { ...candles[candles.length - 1] };
  setInterval(() => {
    const delta = (Math.random() - 0.48) * 2.5;
    liveCandle.close = +(liveCandle.close + delta).toFixed(2);
    liveCandle.high  = Math.max(liveCandle.high,  liveCandle.close);
    liveCandle.low   = Math.min(liveCandle.low,   liveCandle.close);
    mainChart.appendCandle({ ...liveCandle });
    updateChartHeader();
  }, 1500);

  /* ── Market Watch Table ──────────────────── */
  marketWatch = new MarketWatch('mw-tbody', 'forex', DM.instruments);
  marketWatch.start(1100);

  /* ── Open Positions ──────────────────────── */
  renderPositions();

  function renderPositions() {
    const tbody = document.getElementById('positions-tbody');
    if (!tbody) return;
    tbody.innerHTML = DM.openPositions.map(p => {
      const pl     = p.pl;
      const plClass = pl >= 0 ? 'positive' : 'negative';
      const plStr   = (pl >= 0 ? '+' : '') + 'Rp ' + Math.abs(pl).toLocaleString('id-ID');
      const typeClass = p.type === 'Buy' ? 'type-buy' : 'type-sell';
      return `
        <tr>
          <td>${p.ticket}</td>
          <td><strong>${p.instrument}</strong></td>
          <td class="${typeClass}">${p.type}</td>
          <td>${p.lot.toFixed(2)}</td>
          <td>${DM.formatPrice(p.openPrice)}</td>
          <td>${DM.formatPrice(p.price)}</td>
          <td class="${plClass}">${plStr}</td>
          <td>${'Rp ' + Math.abs(p.swap).toLocaleString('id-ID')}</td>
          <td>
            <button class="btn btn-sm btn-outline" style="margin-right:4px;">Modify</button>
            <button class="btn btn-sm" style="background:var(--color-negative);color:#fff;border-radius:4px;padding:4px 10px;font-size:10px;font-weight:700;border:none;cursor:pointer;">Close</button>
          </td>
        </tr>
      `;
    }).join('');
  }

  /* ── News ────────────────────────────────── */
  renderNews();

  function renderNews() {
    const el = document.getElementById('news-list');
    if (!el) return;
    const icons = ['📰','📊','🌏'];
    el.innerHTML = DM.news.map((n, i) => `
      <div class="news-item slide-up" style="animation-delay:${i*0.08}s">
        <div class="news-img">${icons[i % icons.length]}</div>
        <div class="news-tag">
          <span class="badge badge-primary">${n.tag}</span>
          <span class="badge" style="background:transparent;color:var(--text-muted);margin-left:4px">${n.time}</span>
        </div>
        <div class="news-title">${n.title}</div>
        <div class="news-meta">
          <span>📍 ${n.source}</span>
        </div>
      </div>
    `).join('');
  }

  /* ── Economic Calendar ───────────────────── */
  renderCalendar();

  function renderCalendar() {
    const el = document.getElementById('calendar-list');
    if (!el) return;
    el.innerHTML = DM.calendar.map(ev => {
      const dots = ['high','medium','low'].map(level => {
        const filled = level === ev.impact ||
          (ev.impact === 'high' && level !== 'low') ? 'fill-' + ev.impact : '';
        return `<span class="impact-dot ${filled}"></span>`;
      }).join('');

      return `
        <div class="cal-item">
          <div class="cal-time">${ev.time}</div>
          <div class="cal-currency">${ev.currency}</div>
          <div>
            <div class="cal-event">${ev.event}</div>
            <div class="impact" style="margin-top:4px">${dots}</div>
          </div>
          <div class="cal-forecast">
            ${ev.actual ? `<div class="cal-actual ${ev.actual.startsWith('-') ? 'negative' : 'positive'}">${ev.actual}</div>` : ''}
            <div style="color:var(--text-muted)">${ev.forecast || '—'}</div>
            <div style="color:var(--text-tertiary)">${ev.previous || '—'}</div>
          </div>
        </div>
      `;
    }).join('');
  }

  /* ── Balance cards live update ───────────── */
  setInterval(() => {
    const balEl = document.getElementById('stat-equity');
    const flEl  = document.getElementById('stat-floating');
    if (!balEl) return;

    const eq = DM.account.equity + (Math.random() - 0.48) * 50000;
    const fl = DM.account.floatingPL + (Math.random() - 0.48) * 15000;

    balEl.textContent = 'Rp ' + Math.round(eq).toLocaleString('id-ID');
    if (flEl) {
      const isPos = fl >= 0;
      flEl.textContent = (isPos ? '+' : '-') + 'Rp ' + Math.abs(Math.round(fl)).toLocaleString('id-ID');
      flEl.className = 'balance-card-value ' + (isPos ? 'highlight-pos' : 'negative');
    }
  }, 2000);

  /* ── Chart type buttons ──────────────────── */
  document.querySelectorAll('.chart-type-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.chart-type-btn').forEach(b => b.style.background = '');
      btn.style.background = 'var(--brand-primary)';
      btn.style.color = '#fff';
      btn.style.borderColor = 'var(--brand-primary)';
    });
  });

  /* ── Window resize: re-render chart ─────── */
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => mainChart.render(), 100);
  });

});
