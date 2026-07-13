'use client';
import { useEffect, useState } from 'react';
import useWebSocket from '@/hooks/useWebSocket';
import MarketWatch from '@/components/dashboard/MarketWatch';

export default function MarketPage() {
  const { prices } = useWebSocket();
  const [instruments, setInstruments] = useState([]);

  useEffect(() => {
    if (prices && prices.length > 0) {
      setInstruments(prices);
    }
  }, [prices]);

  return (
    <>
      <div style={{ marginBottom: '20px' }}>
        <h1 style={{ fontSize: '22px', fontWeight: '800' }}>Market Watch</h1>
        <p style={{ fontSize: '12px', color: 'var(--text2)', marginTop: '4px' }}>Pantau harga instrumen real-time dari seluruh pasar</p>
      </div>
      <MarketWatch instruments={instruments} />
    </>
  );
}
