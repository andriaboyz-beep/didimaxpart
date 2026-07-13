'use client';
import styles from './OpenPositions.module.css';

function fmt(n) {
  if (!n && n !== 0) return '—';
  return 'Rp ' + Math.abs(Math.round(n)).toLocaleString('id-ID');
}

export default function OpenPositions({ positions, instruments, onClose }) {
  const totalPL = positions.reduce((s, p) => s + (p.pl || 0), 0);
  const totalLot = positions.reduce((s, p) => s + (p.lot || 0), 0);

  // Enrich positions with current live price from WS
  const enriched = positions.map(p => {
    const live = instruments?.find(i => i.symbol === p.symbol);
    const livePrice = live?.bid || p.current_price || p.open_price;
    const pipValue  = p.symbol.includes('JPY') ? 0.01 : 0.0001;
    const livePL = p.type === 'Buy'
      ? (livePrice - p.open_price) / pipValue * p.lot * 1000
      : (p.open_price - livePrice) / pipValue * p.lot * 1000;
    return { ...p, livePrice, livePL };
  });

  return (
    <div className={`card ${styles.card}`} role="region" aria-label="Posisi Terbuka">
      <div className={styles.head}>
        <div className={styles.title}><span className={styles.dot} /> Open Position</div>
        <button className={styles.viewAll}>Lihat Semua »</button>
      </div>

      <div className="table-wrap">
        <table className="data-table" aria-label="Posisi terbuka">
          <thead>
            <tr>
              <th>Ticket</th>
              <th>Instrumen</th>
              <th>Type</th>
              <th>Lot</th>
              <th>Open Price</th>
              <th>Harga Saat Ini</th>
              <th>P/L</th>
              <th>Swap</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {enriched.length === 0 && (
              <tr><td colSpan={9} style={{textAlign:'center',color:'var(--text-muted)',padding:'20px'}}>Tidak ada posisi terbuka</td></tr>
            )}
            {enriched.map(p => {
              const pl    = Math.round(p.livePL || p.pl || 0);
              const isPos = pl >= 0;
              return (
                <tr key={p.id}>
                  <td>#{p.id}</td>
                  <td><strong>{p.symbol}</strong></td>
                  <td className={p.type === 'Buy' ? styles.buy : styles.sell}>{p.type}</td>
                  <td>{parseFloat(p.lot).toFixed(2)}</td>
                  <td style={{fontVariantNumeric:'tabular-nums'}}>{p.open_price}</td>
                  <td style={{fontVariantNumeric:'tabular-nums'}}>{p.livePrice?.toFixed?.(2) || '—'}</td>
                  <td className={isPos ? styles.pos : styles.neg}>
                    {isPos?'+':'-'}{fmt(pl)}
                  </td>
                  <td className={styles.neg}>{fmt(p.swap)}</td>
                  <td>
                    <button className="btn btn-sm btn-outline" style={{marginRight:4}}>Edit</button>
                    <button className="btn btn-sm btn-danger" onClick={() => onClose?.(p.id)}>Close</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className={styles.summary}>
        <span>Total Posisi: <strong>{positions.length}</strong></span>
        <span>Total Lot: <strong>{totalLot.toFixed(2)}</strong></span>
        <span>Net P/L: <strong className={totalPL >= 0 ? styles.pos : styles.neg}>
          {totalPL >= 0 ? '+' : '-'}{fmt(totalPL)}
        </strong></span>
      </div>
    </div>
  );
}
