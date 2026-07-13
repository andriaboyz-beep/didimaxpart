'use client';
import { useEffect, useState, useCallback } from 'react';
import { getInstruments, getPositions, openPosition, closePosition } from '@/lib/api';
import useWebSocket from '@/hooks/useWebSocket';
import CandlestickChart from '@/components/dashboard/CandlestickChart';
import OpenPositions from '@/components/dashboard/OpenPositions';
import styles from '../dashboard/dashboard.module.css'; // Reuse dashboard styles where possible

export default function TradingPage() {
  const [instruments, setInstruments] = useState([]);
  const [positions, setPositions] = useState([]);
  const [activeInst, setActiveInst] = useState(null);
  const [loading, setLoading] = useState(true);

  // New order state
  const [lot, setLot] = useState(0.1);

  const { prices } = useWebSocket();

  const loadData = useCallback(async () => {
    try {
      const [inst, pos] = await Promise.all([
        getInstruments(),
        getPositions(),
      ]);
      setInstruments(inst);
      setPositions(pos);
      if (inst.length > 0) setActiveInst(inst[0]);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  useEffect(() => {
    if (!prices || prices.length === 0) return;
    setInstruments(prices);
    if (activeInst) {
      const live = prices.find(p => p.symbol === activeInst.symbol);
      if (live) setActiveInst(live);
    }
  }, [prices]);

  async function handleTrade(type) {
    if (!activeInst) return;
    try {
      const ws = JSON.parse(localStorage.getItem('didimax_user') || '{}');
      // For simplicity, just fetch the first workspace of the user 
      const res = await fetch('http://localhost:3001/api/account/workspaces', {
        headers: { Authorization: `Bearer ${localStorage.getItem('didimax_token')}` }
      });
      const data = await res.json();
      if (!data || data.length === 0) throw new Error('No workspace found');
      
      const price = type === 'Buy' ? activeInst.ask : activeInst.bid;
      const pos = await openPosition({
        workspace_id: data[0].id,
        symbol: activeInst.symbol,
        type: type,
        lot: lot,
        open_price: price
      });
      setPositions(prev => [pos, ...prev]);
    } catch (e) {
      alert(e.message);
    }
  }

  async function handleClose(id) {
    try {
      await closePosition(id);
      setPositions(prev => prev.filter(p => p.id !== id));
    } catch (e) {
      alert(e.message);
    }
  }

  if (loading) return <div className={styles.loadingWrap}><div className={styles.loadingSpinner}>💹</div></div>;

  return (
    <>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Trading Terminal</h1>
      </div>

      <div style={{ display: 'flex', gap: '16px', flexDirection: 'row', flexWrap: 'wrap' }}>
        {/* Left side: Chart and Order Panel */}
        <div style={{ flex: '1 1 600px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <CandlestickChart instrument={activeInst} />
          
          <div className="card" style={{ padding: '20px' }}>
            <h3 style={{ marginBottom: '16px', fontSize: '16px', fontWeight: '700' }}>Order Baru: {activeInst?.symbol}</h3>
            <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
              <div>
                <label style={{ display: 'block', fontSize: '12px', marginBottom: '6px', color: 'var(--text2)' }}>Volume (Lot)</label>
                <input type="number" step="0.01" value={lot} onChange={e => setLot(Number(e.target.value))} className="input-field" style={{ width: '120px' }} />
              </div>
              
              <div style={{ flex: 1, display: 'flex', gap: '12px' }}>
                <button onClick={() => handleTrade('Sell')} className="btn btn-danger" style={{ flex: 1, height: '42px', fontSize: '14px', background: 'var(--color-negative)' }}>
                  SELL by Market <br/> <small>{activeInst?.bid.toFixed(activeInst.decimals)}</small>
                </button>
                <button onClick={() => handleTrade('Buy')} className="btn btn-primary" style={{ flex: 1, height: '42px', fontSize: '14px', background: 'var(--color-positive)' }}>
                  BUY by Market <br/> <small>{activeInst?.ask.toFixed(activeInst.decimals)}</small>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right side: Instruments List */}
        <div className="card" style={{ flex: '1 1 300px', maxHeight: '560px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '14px', borderBottom: '1px solid var(--border-light)', fontWeight: '700' }}>Pilih Instrumen</div>
          <div style={{ overflowY: 'auto', flex: 1 }}>
            {instruments.map(inst => (
              <div key={inst.symbol} 
                onClick={() => setActiveInst(inst)}
                style={{ 
                  padding: '10px 14px', 
                  borderBottom: '1px solid var(--border-light)', 
                  cursor: 'pointer',
                  background: activeInst?.symbol === inst.symbol ? 'var(--bg-table-hover)' : 'transparent',
                  display: 'flex', justifyContent: 'space-between'
                }}>
                <div>
                  <div style={{ fontWeight: '700', fontSize: '12px' }}>{inst.symbol}</div>
                  <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>{inst.category.toUpperCase()}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontWeight: '600', color: (inst.change_pct||0) >= 0 ? 'var(--color-positive)' : 'var(--color-negative)' }}>
                    {inst.bid.toFixed(inst.decimals)}
                  </div>
                  <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>Spread: {inst.spread}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <OpenPositions positions={positions} instruments={instruments} onClose={handleClose} />
    </>
  );
}
