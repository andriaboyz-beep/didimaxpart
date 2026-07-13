/* ============================================
   DIDIMAX — Market Watch Live Ticker
   ============================================ */

class MarketWatch {
  constructor(tableBodyId, categoryFilter, instruments) {
    this.tbody = document.getElementById(tableBodyId);
    this.filter = categoryFilter || 'forex';
    this.instruments = instruments;
    this._interval = null;
    this._rows = {};
  }

  getFiltered() {
    return this.instruments.filter(i => {
      if (this.filter === 'forex') return i.cat === 'forex';
      return i.cat === this.filter;
    });
  }

  setFilter(filter) {
    this.filter = filter;
    this.render();
  }

  render() {
    if (!this.tbody) return;
    const items = this.getFiltered();
    this.tbody.innerHTML = '';
    this._rows = {};

    items.forEach((inst) => {
      const tr = document.createElement('tr');
      tr.id = 'mw-row-' + inst.symbol + '-' + inst.cat;
      tr.innerHTML = this._rowHTML(inst);
      this.tbody.appendChild(tr);
      this._rows[inst.symbol + inst.cat] = tr;
    });
  }

  _rowHTML(inst) {
    const isPos = inst.change >= 0;
    const changeClass = isPos ? 'price-up' : 'price-down';
    const changeSign = isPos ? '+' : '';
    const decimals = inst.bid > 1000 ? 1 : inst.bid > 10 ? 2 : inst.bid > 1 ? 4 : 5;

    return `
      <td>
        <div class="market-symbol">${inst.symbol}</div>
        <div class="market-name">${inst.name}</div>
      </td>
      <td class="bid-cell">${inst.bid.toFixed(decimals)}</td>
      <td class="ask-cell">${inst.ask.toFixed(decimals)}</td>
      <td class="${changeClass}">${changeSign}${inst.change.toFixed(2)}%</td>
      <td>${inst.high.toFixed(decimals)}</td>
      <td>${inst.low.toFixed(decimals)}</td>
    `;
  }

  tick() {
    const items = this.getFiltered();
    items.forEach((inst) => {
      const prevBid = inst.bid;
      DM.simulateTick(inst);
      const key = inst.symbol + inst.cat;
      const tr = this._rows[key];
      if (!tr) return;

      const decimals = inst.bid > 1000 ? 1 : inst.bid > 10 ? 2 : inst.bid > 1 ? 4 : 5;
      const isPos = inst.change >= 0;
      const changeClass = isPos ? 'price-up' : 'price-down';
      const changeSign = isPos ? '+' : '';
      const dir = inst._direction;

      const bidCell = tr.querySelector('.bid-cell');
      const askCell = tr.querySelector('.ask-cell');

      if (bidCell) {
        bidCell.textContent = inst.bid.toFixed(decimals);
        bidCell.className = `bid-cell ${dir === 'up' ? 'price-up' : 'price-down'}`;
        tr.classList.remove('price-flash-up', 'price-flash-down');
        void tr.offsetWidth;
        tr.classList.add(dir === 'up' ? 'price-flash-up' : 'price-flash-down');
      }
      if (askCell) {
        askCell.textContent = inst.ask.toFixed(decimals);
        askCell.className = `ask-cell ${dir === 'up' ? 'price-up' : 'price-down'}`;
      }

      // Update change cell
      const cells = tr.querySelectorAll('td');
      if (cells[3]) {
        cells[3].textContent = `${changeSign}${inst.change.toFixed(2)}%`;
        cells[3].className = changeClass;
      }
    });
  }

  start(intervalMs = 1200) {
    this.render();
    this._interval = setInterval(() => this.tick(), intervalMs);
  }

  stop() {
    if (this._interval) clearInterval(this._interval);
  }
}

window.MarketWatch = MarketWatch;
