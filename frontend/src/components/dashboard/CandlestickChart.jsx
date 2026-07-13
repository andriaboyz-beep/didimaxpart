'use client';
import { useRef, useEffect, useState } from 'react';
import styles from './CandlestickChart.module.css';

const TF = ['1m','5m','15m','1H','4H','D1','W1'];

function generateCandles(count = 80, basePrice = 2350, volatility = 14) {
  const candles = [];
  let price = basePrice;
  const now = Date.now();
  const interval = 15 * 60 * 1000;
  for (let i = count; i >= 0; i--) {
    const open  = price;
    const move  = (Math.random() - 0.48) * volatility;
    const close = open + move;
    const high  = Math.max(open, close) + Math.random() * volatility * 0.4;
    const low   = Math.min(open, close) - Math.random() * volatility * 0.4;
    candles.push({ time: new Date(now - i * interval).toISOString(), open: +open.toFixed(2), high: +high.toFixed(2), low: +low.toFixed(2), close: +close.toFixed(2) });
    price = close;
  }
  return candles;
}

function drawChart(canvas, data, isDark) {
  if (!canvas || !data.length) return;
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  const W = rect.width, H = rect.height;
  canvas.width  = W * dpr;
  canvas.height = H * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  const pad = { top: 16, right: 56, bottom: 28, left: 4 };
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top  - pad.bottom;
  const bg = isDark ? '#161b22' : '#ffffff';
  const gridCol  = isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)';
  const textCol  = isDark ? '#6e7681' : '#718096';
  const UP   = '#00b894', DOWN = '#e74c3c';

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  let minP = Infinity, maxP = -Infinity;
  data.forEach(c => { minP = Math.min(minP, c.low); maxP = Math.max(maxP, c.high); });
  const range = maxP - minP || 1;
  const pMin = minP - range * 0.08, pMax = maxP + range * 0.08;
  const pTotal = pMax - pMin;
  const toY = p => pad.top + plotH - ((p - pMin) / pTotal) * plotH;

  // Grid
  ctx.strokeStyle = gridCol; ctx.lineWidth = 0.5;
  for (let i = 0; i <= 5; i++) {
    const p = pMin + (pTotal / 5) * i;
    const y = toY(p);
    ctx.beginPath(); ctx.moveTo(pad.left, y); ctx.lineTo(W - pad.right, y); ctx.stroke();
    ctx.fillStyle = textCol; ctx.font = '9px Inter,sans-serif'; ctx.textAlign = 'left';
    ctx.fillText(p.toFixed(2), W - pad.right + 3, y + 3);
  }

  // Candles
  const cw = plotW / data.length;
  const bw = Math.max(1.5, cw * 0.7);

  data.forEach((c, i) => {
    const x    = pad.left + (i + 0.5) * cw;
    const isUp = c.close >= c.open;
    const col  = isUp ? UP : DOWN;
    const top  = Math.min(toY(c.open), toY(c.close));
    const bh   = Math.max(1, Math.abs(toY(c.open) - toY(c.close)));

    ctx.strokeStyle = col; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(x, toY(c.high)); ctx.lineTo(x, top); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x, top + bh);    ctx.lineTo(x, toY(c.low)); ctx.stroke();

    ctx.fillStyle = col;
    ctx.fillRect(x - bw/2, top, bw, bh);
  });

  // X-axis labels
  ctx.fillStyle = textCol; ctx.font = '9px Inter,sans-serif'; ctx.textAlign = 'center';
  const step = Math.max(1, Math.floor(data.length / 6));
  data.forEach((c, i) => {
    if (i % step === 0) {
      const x = pad.left + (i + 0.5) * cw;
      const d = new Date(c.time);
      ctx.fillText(`${d.getHours().toString().padStart(2,'0')}:${d.getMinutes().toString().padStart(2,'0')}`, x, H - 6);
    }
  });
}

export default function CandlestickChart({ instrument }) {
  const canvasRef = useRef(null);
  const [candles, setCandles] = useState([]);
  const [activeTF, setActiveTF] = useState('1H');
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const check = () => setIsDark(document.documentElement.getAttribute('data-theme') === 'dark');
    check();
    const obs = new MutationObserver(check);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const base = instrument?.bid || 2384;
    const data = generateCandles(80, base * 0.994, base * 0.006);
    setCandles(data);
  }, [activeTF, instrument?.symbol]);

  // Live last candle update
  useEffect(() => {
    if (!instrument?.bid || candles.length === 0) return;
    setCandles(prev => {
      if (!prev.length) return prev;
      const last = { ...prev[prev.length - 1], close: instrument.bid };
      last.high = Math.max(last.high, instrument.bid);
      last.low  = Math.min(last.low,  instrument.bid);
      return [...prev.slice(0, -1), last];
    });
  }, [instrument?.bid]);

  useEffect(() => {
    if (candles.length && canvasRef.current) drawChart(canvasRef.current, candles, isDark);
  }, [candles, isDark]);

  useEffect(() => {
    const ro = new ResizeObserver(() => {
      if (canvasRef.current && candles.length) drawChart(canvasRef.current, candles, isDark);
    });
    if (canvasRef.current) ro.observe(canvasRef.current.parentElement);
    return () => ro.disconnect();
  }, [candles, isDark]);

  const sym   = instrument?.symbol || 'XAUUSD';
  const price = instrument?.bid?.toFixed(2) || '2,384.45';
  const chg   = instrument?.change_pct || 0;
  const isPos = chg >= 0;

  return (
    <div className={`card ${styles.card}`} role="region" aria-label="Grafik XAUUSD">
      <div className={styles.header}>
        <div>
          <div className={styles.label}>Grafik {sym} ★</div>
          <div className={styles.symbol}>{sym}</div>
          <div className={styles.desc}>Gold Spot / U.S. Dollar</div>
          <div className={styles.priceRow}>
            <span className={styles.price}>{price}</span>
            <span className={`${styles.change} ${isPos ? styles.pos : styles.neg}`}>
              {isPos?'+':''}{chg.toFixed(2)}% {isPos?'▲':'▼'}
            </span>
          </div>
        </div>
        <div className={styles.controls}>
          <div className={styles.tfGroup} role="group" aria-label="Timeframe">
            {TF.map(tf => (
              <button key={tf}
                className={`${styles.tfBtn} ${activeTF===tf ? styles.tfActive : ''}`}
                onClick={() => setActiveTF(tf)}
              >{tf}</button>
            ))}
          </div>
        </div>
      </div>
      <div className={styles.canvasWrap}>
        <canvas ref={canvasRef} className={styles.canvas} />
      </div>
    </div>
  );
}
