'use client';
import styles from './BalanceCards.module.css';

function fmt(n) {
  if (!n && n !== 0) return '—';
  const abs = Math.abs(n);
  if (abs >= 1e9) return 'Rp ' + (n/1e9).toFixed(2) + ' M';
  return 'Rp ' + Math.round(n).toLocaleString('id-ID');
}

export default function BalanceCards({ summary }) {
  if (!summary) {
    return (
      <div className={styles.grid}>
        {Array.from({length:6}).map((_,i) => (
          <div key={i} className={`card ${styles.card}`}>
            <div className={`skeleton ${styles.skLabel}`} />
            <div className={`skeleton ${styles.skValue}`} />
          </div>
        ))}
      </div>
    );
  }

  const cards = [
    { label: 'Balance',     icon: '💰', value: fmt(summary.balance),    change: '+2.25% Hari Ini', changePos: true  },
    { label: 'Equity',      icon: '⚖️', value: fmt(summary.equity),     change: '+0.18% Hari Ini', changePos: true, id:'stat-equity'  },
    { label: 'Margin',      icon: '🔒', value: fmt(summary.margin),     change: `${summary.margin && summary.equity ? ((summary.margin/summary.equity)*100).toFixed(2) : 0}%`, changePos: false, warn: true },
    { label: 'Free Margin', icon: '🆓', value: fmt(summary.free_margin),change: null,               link: 'Lihat Detail →'  },
    { label: 'Floating P/L',icon: '📊', value: fmt(summary.floating_pl),change: `${summary.floating_pl >= 0 ? '+' : ''}${summary.balance ? ((summary.floating_pl/summary.balance)*100).toFixed(2) : 0}%`, changePos: (summary.floating_pl||0) >= 0, id:'stat-floating', highlight: true },
    { label: 'Bonus',       icon: '🎁', value: fmt(summary.bonus),      change: null,               link: 'Lihat Detail →'  },
  ];

  return (
    <div className={styles.grid} role="region" aria-label="Ringkasan Akun">
      {cards.map((c, i) => (
        <div key={i} className={`card ${styles.card}`}>
          <div className={styles.label}>
            <span>{c.icon}</span> {c.label}
          </div>
          <div className={`${styles.value} ${c.warn ? styles.warn : ''} ${c.highlight ? (summary.floating_pl >= 0 ? styles.pos : styles.neg) : ''}`}
               id={c.id}>
            {c.value}
          </div>
          {c.change && (
            <div className={`${styles.change} ${c.changePos ? styles.pos : styles.neg}`}>
              {c.change}
            </div>
          )}
          {c.link && <button className={styles.link}>{c.link}</button>}
        </div>
      ))}
    </div>
  );
}
