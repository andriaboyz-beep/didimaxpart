/* ============================================
   DIDIMAX — Candlestick Chart (Canvas)
   ============================================ */

class CandlestickChart {
  constructor(containerId, options = {}) {
    this.containerId = containerId;
    this.container = document.getElementById(containerId);
    if (!this.container) return;

    this.options = Object.assign({
      upColor: '#00b894',
      downColor: '#e74c3c',
      upFill: 'rgba(0, 184, 148, 0.15)',
      downFill: 'rgba(231, 76, 60, 0.15)',
      gridColor: 'rgba(128,128,128,0.1)',
      textColor: '#718096',
      crosshairColor: 'rgba(128,128,128,0.5)',
      wickWidth: 1,
      candleGap: 0.2,
      padding: { top: 20, right: 60, bottom: 30, left: 10 },
    }, options);

    this._data = [];
    this._visibleStart = 0;
    this._zoom = 1;
    this._isDragging = false;
    this._dragStartX = 0;
    this._dragStartOffset = 0;
    this._crosshair = null;

    this._createCanvas();
    this._bindEvents();

    this._animFrame = null;
    this._lastTime = 0;
  }

  _createCanvas() {
    this.canvas = document.createElement('canvas');
    this.canvas.style.width = '100%';
    this.canvas.style.height = '100%';
    this.canvas.style.display = 'block';
    this.container.appendChild(this.canvas);
    this.ctx = this.canvas.getContext('2d');
    this._resize();
  }

  _resize() {
    const dpr = window.devicePixelRatio || 1;
    const rect = this.container.getBoundingClientRect();
    this.canvas.width  = rect.width  * dpr;
    this.canvas.height = rect.height * dpr;
    this.ctx.scale(dpr, dpr);
    this._w = rect.width;
    this._h = rect.height;
    this.render();
  }

  _bindEvents() {
    window.addEventListener('resize', () => this._resize());

    // Crosshair
    this.canvas.addEventListener('mousemove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      this._crosshair = { x: e.clientX - rect.left, y: e.clientY - rect.top };
      this.render();
    });
    this.canvas.addEventListener('mouseleave', () => {
      this._crosshair = null;
      this.render();
    });

    // Drag to scroll
    this.canvas.addEventListener('mousedown', (e) => {
      this._isDragging = true;
      this._dragStartX = e.clientX;
      this._dragStartOffset = this._visibleStart;
    });
    window.addEventListener('mousemove', (e) => {
      if (!this._isDragging) return;
      const dx = e.clientX - this._dragStartX;
      const candleW = this._candleWidth();
      const delta = Math.round(-dx / candleW);
      this._visibleStart = Math.max(0, Math.min(
        this._data.length - this._visibleCount(),
        this._dragStartOffset + delta
      ));
      this.render();
    });
    window.addEventListener('mouseup', () => { this._isDragging = false; });

    // Touch
    let lastTouchX = 0;
    this.canvas.addEventListener('touchstart', (e) => {
      lastTouchX = e.touches[0].clientX;
      this._dragStartOffset = this._visibleStart;
    });
    this.canvas.addEventListener('touchmove', (e) => {
      e.preventDefault();
      const dx = e.touches[0].clientX - lastTouchX;
      const candleW = this._candleWidth();
      const delta = Math.round(-dx / candleW * 0.5);
      this._visibleStart = Math.max(0, Math.min(
        this._data.length - this._visibleCount(),
        this._dragStartOffset + delta
      ));
      lastTouchX = e.touches[0].clientX;
      this.render();
    }, { passive: false });

    // Wheel zoom
    this.canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      this._zoom = Math.max(0.4, Math.min(3, this._zoom + e.deltaY * -0.002));
      this._visibleStart = Math.max(0, Math.min(
        this._data.length - this._visibleCount(),
        this._visibleStart
      ));
      this.render();
    }, { passive: false });
  }

  setData(data) {
    this._data = data;
    this._visibleStart = Math.max(0, data.length - this._visibleCount());
    this.render();
  }

  appendCandle(candle) {
    if (!this._data.length) return;
    this._data[this._data.length - 1] = candle; // update last live candle
    const shouldFollow = this._visibleStart >= this._data.length - this._visibleCount() - 2;
    if (shouldFollow) {
      this._visibleStart = Math.max(0, this._data.length - this._visibleCount());
    }
    this.render();
  }

  _candleWidth() {
    const { padding } = this.options;
    const plotW = this._w - padding.left - padding.right;
    return Math.max(2, (plotW / this._visibleCount()) * 1);
  }

  _visibleCount() {
    return Math.max(20, Math.round(60 / this._zoom));
  }

  _visibleData() {
    const start = this._visibleStart;
    const count = this._visibleCount();
    return this._data.slice(start, start + count);
  }

  render() {
    if (!this.ctx || !this._data.length) return;

    const ctx = this.ctx;
    const { padding, upColor, downColor, gridColor, textColor, crosshairColor } = this.options;
    const W = this._w, H = this._h;

    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const bg = isDark ? '#161b22' : '#ffffff';
    const gridCol = isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.06)';
    const txtCol  = isDark ? '#6e7681' : '#718096';
    const crossCol = isDark ? 'rgba(200,200,200,0.3)' : 'rgba(0,0,0,0.25)';

    // Clear
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const data = this._visibleData();
    if (!data.length) return;

    const plotX = padding.left;
    const plotW = W - padding.left - padding.right;
    const plotY = padding.top;
    const plotH = H - padding.top - padding.bottom;

    // Price range
    let minP = Infinity, maxP = -Infinity;
    data.forEach(c => { minP = Math.min(minP, c.low); maxP = Math.max(maxP, c.high); });
    const pRange = maxP - minP || 1;
    const pad = pRange * 0.08;
    const pMin = minP - pad;
    const pMax = maxP + pad;
    const pTotal = pMax - pMin;

    const toY = (p) => plotY + plotH - ((p - pMin) / pTotal) * plotH;

    // Grid lines
    const gridLevels = 5;
    ctx.strokeStyle = gridCol;
    ctx.lineWidth = 0.5;
    ctx.setLineDash([]);

    for (let i = 0; i <= gridLevels; i++) {
      const p = pMin + (pTotal / gridLevels) * i;
      const y = toY(p);
      ctx.beginPath();
      ctx.moveTo(plotX, y);
      ctx.lineTo(W - padding.right, y);
      ctx.stroke();

      // Price label
      ctx.fillStyle = txtCol;
      ctx.font = '10px Inter, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(p.toFixed(p > 1000 ? 1 : p > 10 ? 2 : 4), W - padding.right + 4, y + 3);
    }

    // Candles
    const totalWidth = plotW / data.length;
    const bodyWidth  = Math.max(1.5, totalWidth * (1 - this.options.candleGap) - 1);
    const halfBody   = bodyWidth / 2;

    data.forEach((candle, i) => {
      const x = plotX + (i + 0.5) * totalWidth;
      const isUp = candle.close >= candle.open;
      const color = isUp ? upColor : downColor;

      const openY  = toY(candle.open);
      const closeY = toY(candle.close);
      const highY  = toY(candle.high);
      const lowY   = toY(candle.low);

      const bodyTop = Math.min(openY, closeY);
      const bodyH   = Math.max(1, Math.abs(closeY - openY));

      // Wick
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x, highY);
      ctx.lineTo(x, bodyTop);
      ctx.moveTo(x, bodyTop + bodyH);
      ctx.lineTo(x, lowY);
      ctx.stroke();

      // Body
      ctx.fillStyle = isUp ? color : color;
      ctx.fillRect(x - halfBody, bodyTop, bodyWidth, bodyH);
    });

    // Time labels (x-axis)
    ctx.fillStyle = txtCol;
    ctx.font = '9px Inter, sans-serif';
    ctx.textAlign = 'center';

    const labelInterval = Math.max(1, Math.round(data.length / 6));
    data.forEach((candle, i) => {
      if (i % labelInterval === 0) {
        const x = plotX + (i + 0.5) * totalWidth;
        const d = new Date(candle.time);
        const label = d.getHours().toString().padStart(2,'0') + ':' + d.getMinutes().toString().padStart(2,'0');
        ctx.fillText(label, x, H - 6);
      }
    });

    // Crosshair
    if (this._crosshair) {
      const { x, y } = this._crosshair;
      ctx.strokeStyle = crossCol;
      ctx.lineWidth = 0.75;
      ctx.setLineDash([4, 4]);

      ctx.beginPath();
      ctx.moveTo(x, plotY);
      ctx.lineTo(x, H - padding.bottom);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(plotX, y);
      ctx.lineTo(W - padding.right, y);
      ctx.stroke();

      ctx.setLineDash([]);

      // Price callout
      const priceAtY = pMin + (1 - (y - plotY) / plotH) * pTotal;
      ctx.fillStyle = isDark ? '#30363d' : '#4a5568';
      const labelW = 60, labelH = 18;
      ctx.fillRect(W - padding.right, y - labelH/2, labelW, labelH);
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 10px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(priceAtY.toFixed(2), W - padding.right + labelW/2, y + 4);
    }
  }

  destroy() {
    if (this.canvas && this.canvas.parentNode) {
      this.canvas.parentNode.removeChild(this.canvas);
    }
  }
}

window.CandlestickChart = CandlestickChart;
