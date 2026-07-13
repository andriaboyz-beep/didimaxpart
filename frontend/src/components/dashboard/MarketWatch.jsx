'use client';
import { useState, useRef } from 'react';
import styles from './MarketWatch.module.css';

const CATS = ['forex','gold','oil','indices','crypto'];
const CAT_LABELS = { forex:'Forex', gold:'Gold', oil:'Oil', indices:'Indices', crypto:'Crypto' };

function fmtPrice(n, dec) {
  if (n == null) return '—';
  return n.toFixed(dec ?? 2);
}

export default function MarketWatch({ instruments }) {
  const [cat, setCat]   = useState('forex');
  const prevRef         = useRef({});

  const filtered = (instruments || []).filter(i => i.category === cat);

  return (
    <div className={`card ${styles.card}`} role="region" aria-label="Market Watch">
      <div className={styles.header}>
        <div className={styles.title}>
          <span className={styles.dot} />Market Watch
        </div>
        <div className={styles.tabs}>
          {CATS.map(c => (
            <button key={c}
              className={`tab-btn ${cat===c ? 'active' : ''}`}
              onClick={() => setCat(c)}
            >{CAT_LABELS[c]}</button>
          ))}
        </div>
      </div>

      <div className={styles.tableWrap}>
        <table className={styles.table} aria-label="Harga instrumen">
          <thead>
            <tr>
              <th>Instrumen</th>
              <th>Bid</th>
              <th>Ask</th>
              <th>Change</th>
              <th>High</th>
              <th>Low</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr><td colSpan={6} className={styles.empty}>Memuat harga...</td></tr>
            )}
            {filtered.map(inst => {
              const dec = inst.decimals ?? 2;
              const isPos = (inst.change_pct || 0) >= 0;
              const dir   = inst.direction || 'up';
              const key   = inst.symbol + inst.category;
              const prev  = prevRef.current[key];
              const flash = prev != null && prev !== inst.bid ? (dir === 'up' ? styles.flashUp : styles.flashDown) : '';
              prevRef.current[key] = inst.bid;

              return (
                <tr key={key} className={flash}>
                  <td>
                    <div className={styles.sym}>{inst.symbol}</div>
                    <div className={styles.name}>{inst.name}</div>
                  </td>
                  <td className={`${styles.num} ${dir==='up' ? styles.up : styles.dn}`}>
                    {fmtPrice(inst.bid, dec)}
                  </td>
                  <td className={styles.num}>{fmtPrice(inst.ask, dec)}</td>
                  <td className={isPos ? styles.up : styles.dn}>
                    {isPos?'+':''}{(inst.change_pct||0).toFixed(2)}%
                  </td>
                  <td className={styles.num}>{fmtPrice(inst.high, dec)}</td>
                  <td className={styles.num}>{fmtPrice(inst.low, dec)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className={styles.viewAll}>Lihat Semua Instrumen »</div>
    </div>
  );
}
