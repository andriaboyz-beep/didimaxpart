'use client';
import { useEffect, useRef, useState } from 'react';
import styles from './MitraDashboard.module.css';

// Line chart for Campaigns
function drawLineChart(canvas, isDark) {
  if (!canvas) return;
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  canvas.width = rect.width * dpr; canvas.height = rect.height * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  const W = rect.width, H = rect.height;
  const data = [0, 1.2, 2.5, 2.0, 3.8, 3.1, 4.5, 6.77];
  const max = 8;
  
  ctx.clearRect(0, 0, W, H);
  
  // Grid
  ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)';
  ctx.fillStyle = isDark ? '#6e7681' : '#718096';
  ctx.font = '10px sans-serif';
  ctx.textAlign = 'right';
  
  for (let i = 0; i <= 4; i++) {
    const y = H - 20 - (i * (H-30)/4);
    const val = (i * 2).toString();
    ctx.fillText(val, 20, y + 4);
    ctx.beginPath(); ctx.moveTo(30, y); ctx.lineTo(W, y); ctx.stroke();
  }

  // Line
  ctx.beginPath();
  const stepX = (W - 30) / (data.length - 1);
  data.forEach((val, i) => {
    const x = 30 + i * stepX;
    const y = H - 20 - (val / max) * (H - 30);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.strokeStyle = isDark ? '#ffffff' : '#000000';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Dots
  data.forEach((val, i) => {
    const x = 30 + i * stepX;
    const y = H - 20 - (val / max) * (H - 30);
    ctx.beginPath();
    ctx.arc(x, y, 4, 0, 2*Math.PI);
    ctx.fillStyle = isDark ? '#000' : '#fff';
    ctx.fill();
    ctx.stroke();
  });
}

// Pie chart for Top Instruments
function drawPieChart(canvas, isDark) {
  if (!canvas) return;
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  canvas.width = rect.width * dpr; canvas.height = rect.height * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  const W = rect.width, H = rect.height;
  const cx = W/2, cy = H/2 - 10;
  const r = Math.min(W, H)/2 - 30;

  const data = [
    { label: 'XAUUSD', val: 75, color: isDark ? '#ffffff' : '#111111' },
    { label: 'AUDCAD', val: 12, color: '#e74c3c' },
    { label: 'BTCUSD', val: 8,  color: '#8e44ad' },
    { label: 'EURUSD', val: 3,  color: '#95a5a6' },
    { label: 'Others', val: 2,  color: '#2ecc71' }
  ];
  
  const total = data.reduce((s, d) => s + d.val, 0);
  let startAngle = -Math.PI/2;

  ctx.clearRect(0, 0, W, H);

  data.forEach(d => {
    const sliceAngle = (d.val / total) * 2 * Math.PI;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, startAngle, startAngle + sliceAngle);
    ctx.closePath();
    ctx.fillStyle = d.color;
    ctx.fill();
    ctx.strokeStyle = isDark ? '#161b22' : '#ffffff';
    ctx.lineWidth = 2;
    ctx.stroke();
    startAngle += sliceAngle;
  });

  // Legend
  ctx.font = '10px sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  const legW = W / data.length;
  data.forEach((d, i) => {
    const x = i * legW + 10;
    const y = H - 10;
    ctx.fillStyle = d.color;
    ctx.beginPath(); ctx.arc(x, y, 4, 0, 2*Math.PI); ctx.fill();
    ctx.fillStyle = isDark ? '#fff' : '#000';
    ctx.fillText(d.label, x + 8, y);
  });
}

export default function MitraDashboard() {
  const lineRef = useRef(null);
  const pieRef = useRef(null);

  useEffect(() => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (lineRef.current) drawLineChart(lineRef.current, isDark);
    if (pieRef.current)  drawPieChart(pieRef.current, isDark);

    const observer = new MutationObserver(() => {
      const dark = document.documentElement.getAttribute('data-theme') === 'dark';
      drawLineChart(lineRef.current, dark);
      drawPieChart(pieRef.current, dark);
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
  }, []);

  return (
    <div className={styles.grid}>
      {/* LEFT COLUMN */}
      <div className={styles.leftCol}>
        
        {/* Level Card */}
        <div className={styles.card}>
          <div className={styles.levelLabel}>Current Level</div>
          <div className={styles.levelName}>
            Amber <span className={styles.badgeIcon}>🏵️</span>
          </div>
          <div className={styles.progressTitle}>Progress to the next level</div>
          <div className={styles.progressBar}>
            <span className={styles.progressStart}>🏵️</span>
            <div className={styles.progressFill}></div>
            <span className={styles.progressEnd}>🔴</span>
          </div>
          <div className={styles.progressText}>9 Qualified clients + 29.015 Million USD to level up</div>
          <button className="btn btn-outline" style={{ fontSize: '12px' }}>View progress</button>
        </div>

        {/* Performance Card */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div className={styles.cardTitle}><span className={styles.cardTitleIcon}>📊</span> Overall Performance</div>
          </div>
          <div style={{ marginBottom: '16px' }}>
            <label style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Period:</label>
            <select className="input-field" style={{ marginTop: '6px' }}>
              <option>This month</option>
              <option>Last month</option>
              <option>This year</option>
            </select>
          </div>
          <div className={styles.perfGrid}>
            <div className={styles.perfBox}><div className={styles.perfBoxLabel}>Trading Account Registrations</div><div className={styles.perfBoxVal}>3</div></div>
            <div className={styles.perfBox}><div className={styles.perfBoxLabel}>Wallet Registrations</div><div className={styles.perfBoxVal}>0</div></div>
            <div className={styles.perfBox}><div className={styles.perfBoxLabel}>Volume (lots)</div><div className={styles.perfBoxVal}>1.6130</div></div>
            <div className={styles.perfBox}><div className={styles.perfBoxLabel}>Internal transfers in</div><div className={styles.perfBoxVal}>$9,533.77</div></div>
            <div className={styles.perfBox}><div className={styles.perfBoxLabel}>Internal transfers out</div><div className={styles.perfBoxVal}>$3,999.31</div></div>
            <div className={styles.perfBox}><div className={styles.perfBoxLabel}>Commission</div><div className={styles.perfBoxVal}>$6.77</div></div>
            <div className={styles.perfBox}><div className={styles.perfBoxLabel}>Activated ⓘ</div><div className={styles.perfBoxVal}>0</div></div>
            <div className={styles.perfBox}><div className={styles.perfBoxLabel}>Verified & Traded ⓘ</div><div className={styles.perfBoxVal}>0</div></div>
          </div>
          <button className="btn btn-outline" style={{ fontSize: '12px', marginTop: '16px' }}>View All</button>
        </div>

        {/* Campaigns Card */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div className={styles.cardTitle}><span className={styles.cardTitleIcon}>📢</span> Campaigns</div>
          </div>
          <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
            <select className="input-field"><option>July 2026</option></select>
            <select className="input-field"><option>Commission Generated</option></select>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
            <div><div className={styles.perfBoxLabel}>Selected Month</div><div className={styles.perfBoxVal}>6.77 USD</div></div>
            <div><div className={styles.perfBoxLabel}>Previous Month</div><div className={styles.perfBoxVal}>0.00 USD</div></div>
            <div><div className={styles.perfBoxLabel}>Difference</div><div className={styles.perfBoxVal}>6.77 USD</div></div>
          </div>
          <div className={styles.canvasWrap}><canvas ref={lineRef} style={{ width: '100%', height: '100%' }}/></div>
        </div>

      </div>

      {/* RIGHT COLUMN */}
      <div className={styles.rightCol}>
        
        {/* Payout Card */}
        <div className={styles.card}>
          <div className={styles.cardHeader} style={{ marginBottom: '12px' }}>
            <div className={styles.cardTitle}><span className={styles.cardTitleIcon}>💳</span> Payout</div>
          </div>
          <div className={styles.payoutRow}>
            <div className={styles.payoutCol}>
              <div className={styles.payoutLabel}>Previous Payout</div>
              <div className={styles.payoutVal}>8.39 USD</div>
            </div>
            <div className={styles.payoutCol}>
              <div className={styles.payoutLabel}>Unpaid Commission ⓘ</div>
              <div className={styles.payoutVal}>0.4 USD <div className={styles.miniProgress}><div className={styles.miniFill}></div></div></div>
            </div>
          </div>
          <button className="btn btn-outline" style={{ fontSize: '12px' }}>View All</button>
        </div>

        {/* Manager Card */}
        <div className={styles.card} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div className={styles.mgrName}>June</div>
            <div className={styles.mgrRole}>(Affiliate Manager)</div>
            <div className={styles.mgrContact}>+6282157038868<br/>jyanti@hflocal.com</div>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Callback Requested</div>
          </div>
          <div style={{ fontSize: '40px', color: 'var(--border)' }}>👤</div>
        </div>

        {/* Referral Card */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div className={styles.cardTitle}><span className={styles.cardTitleIcon}>🔗</span> Referral Links</div>
            <div style={{ display: 'flex', gap: '16px' }}>
              <span style={{ fontSize: '12px', color: 'var(--color-negative)', fontWeight: '600' }}>Main Links</span>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: '600' }}>Generate Link</span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '12px' }}>
            <div style={{ flex: 1 }}>
              <label style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Link for:</label>
              <select className="input-field" style={{ marginTop: '6px' }}><option>HFM Website Homepage</option></select>
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Targeting Country:</label>
              <select className="input-field" style={{ marginTop: '6px' }}><option>Indonesia</option></select>
            </div>
          </div>
          <div style={{ fontSize: '11px', marginTop: '16px' }}>HFM Affiliate Link:</div>
          <div className={styles.refLinkBox}>
            <input type="text" readOnly value="https://www.hfmtrade-ind.com/sv/en/?refid=30493775" className={styles.refLinkInput} />
            <div className={styles.refActions}>
              <button className={styles.refBtn}>♺</button>
              <button className={styles.refBtn}>📋</button>
              <button className={styles.refBtn}>QR</button>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button className="btn btn-outline" style={{ fontSize: '12px' }}>View All</button>
            <button className="btn btn-outline" style={{ fontSize: '12px' }}>View saved links</button>
          </div>
        </div>

        {/* Charts Card */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div className={styles.cardTitle}><span className={styles.cardTitleIcon}>🥧</span> Charts</div>
            <select className="input-field" style={{ width: 'auto', padding: '4px 8px', fontSize: '11px' }}><option>Top 5 Instruments</option></select>
          </div>
          <div className={styles.canvasWrap} style={{ height: '260px' }}><canvas ref={pieRef} style={{ width: '100%', height: '100%' }}/></div>
        </div>

      </div>

      {/* PROMOTIONS CAROUSEL (Full Width) */}
      <div style={{ gridColumn: '1 / -1', marginTop: '16px' }}>
        <div className={styles.promoScroll}>
          <div className={styles.promoImg} style={{ background: 'linear-gradient(to right, #000, #330000)', color: '#fff', padding: '20px' }}>
            <h3>Share+</h3>
            <p style={{ fontSize: '12px', color: '#ffaaaa', marginTop: '8px' }}>$5000 EXTRA BONUS</p>
          </div>
          <div className={styles.promoImg} style={{ background: 'linear-gradient(to right, #000, #4a0a0a)', color: '#fff', padding: '20px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '800' }}>START TRADING WITH TIGHT SPREADS</h3>
            <div style={{ fontSize: '50px', fontWeight: '900', color: '#e74c3c', textAlign: 'right', marginTop: '-10px' }}>%</div>
          </div>
          <div className={styles.promoImg} style={{ background: '#111', color: '#fff', padding: '20px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '800' }}>TRADERS' BOARD</h3>
            <p style={{ fontSize: '11px', color: '#aaa', marginTop: '8px' }}>OFFERS YOU FORECASTS, CLIENT POSITIONS SUMMARY</p>
          </div>
        </div>
        <div style={{ fontSize: '12px', color: 'var(--color-negative)', fontWeight: '600', marginTop: '12px', cursor: 'pointer' }}>View All</div>
      </div>
      
    </div>
  );
}
