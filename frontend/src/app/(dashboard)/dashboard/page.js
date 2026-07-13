'use client';
import { useEffect, useState, useCallback } from 'react';
import { getSummary, getWorkspaces, getPositions, getNews, getCalendar } from '@/lib/api';
import useWebSocket from '@/hooks/useWebSocket';
import BalanceCards      from '@/components/dashboard/BalanceCards';
import TraderDashboard   from '@/components/dashboard/TraderDashboard';
import MitraDashboard    from '@/components/mitra/MitraDashboard';
import styles            from './dashboard.module.css';

export default function DashboardPage() {
  const [summary,    setSummary]    = useState(null);
  const [workspaces, setWorkspaces] = useState([]);
  const [activeWs,   setActiveWs]   = useState(null);
  const [positions,  setPositions]  = useState([]);
  const [news,       setNews]       = useState([]);
  const [calendar,   setCalendar]   = useState([]);
  const [instruments, setInstruments] = useState([]);
  const [loading,    setLoading]    = useState(true);
  const [error,      setError]      = useState(null);

  // ── Live prices from WebSocket ──────────────────────
  const { prices } = useWebSocket();

  // Merge WS prices into instruments state
  useEffect(() => {
    if (!prices || prices.length === 0) return;
    setInstruments(prices);
  }, [prices]);

  // ── Fetch all initial data ──────────────────────────
  const loadData = useCallback(async () => {
    try {
      const [ws, pos, n, cal] = await Promise.all([
        getWorkspaces(),
        getPositions(),
        getNews(null, 4),
        getCalendar(),
      ]);
      setWorkspaces(ws);
      setPositions(pos);
      setNews(n);
      setCalendar(cal);
      if (ws.length > 0) {
        setActiveWs(ws[0]);
        setSummary(ws[0]);
      }
    } catch (e) {
      console.error('Dashboard load error:', e);
      setError(e.message || 'Terjadi kesalahan saat memuat data dashboard.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  // ── Sync with Sidebar ───────────────────────────────
  useEffect(() => {
    const handler = (e) => {
      const type = e.detail;
      const ws = workspaces.find(w => w.type === type);
      if (ws) {
        setActiveWs(ws);
        setSummary(ws);
      }
    };
    window.addEventListener('workspace-changed', handler);
    return () => window.removeEventListener('workspace-changed', handler);
  }, [workspaces]);

  // ── Handle workspace switch ─────────────────────────
  function switchWs(ws) {
    setActiveWs(ws);
    setSummary(ws);
    window.dispatchEvent(new CustomEvent('workspace-changed', { detail: ws.type }));
  }

  // ── Close position ──────────────────────────────────
  async function onClosePosition(id) {
    try {
      const { closePosition } = await import('@/lib/api');
      await closePosition(id);
      setPositions(prev => prev.filter(p => p.id !== id));
    } catch (e) { alert(e.message); }
  }

  if (loading) {
    return (
      <div className={styles.loadingWrap}>
        <div className={styles.loadingSpinner}>💹</div>
        <div className={styles.loadingText}>Memuat dashboard...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: '20px', background: 'rgba(231,76,60,0.1)', border: '1px solid var(--color-negative)', borderRadius: '12px', color: 'var(--color-negative)', margin: '20px 0' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '8px' }}>⚠️ Gagal Memuat Data</h3>
        <p style={{ fontSize: '13px', marginBottom: '16px' }}>{error}</p>
        <button onClick={() => { setLoading(true); loadData(); }} className="btn btn-outline" style={{ borderColor: 'var(--color-negative)', color: 'var(--color-negative)' }}>
          Coba Lagi
        </button>
      </div>
    );
  }

  return (
    <>
      {/* Page header */}
      <div className={styles.pageHeader} style={{ marginBottom: '16px' }}>
        <div>
          <h1 className={styles.pageTitle}>Dashboard</h1>
          <div className={styles.pageSub}>
            <span>👤 {summary?.name || 'Area Trader'}</span>
            <span className="badge badge-success" style={{marginLeft:8}}>✓ Verified {activeWs?.type === 'area_mitra' ? 'Partner' : 'Trader'}</span>
          </div>
        </div>
      </div>

      {activeWs?.type === 'area_mitra' ? (
        <MitraDashboard summary={summary} />
      ) : (
        <TraderDashboard 
          summary={summary} 
          instruments={instruments} 
          positions={positions} 
          news={news} 
          calendar={calendar} 
          onClosePosition={onClosePosition} 
        />
      )}
    </>
  );
}
