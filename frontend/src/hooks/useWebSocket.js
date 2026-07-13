'use client';
import { useEffect, useRef, useState } from 'react';
import { WS_URL, getToken } from '@/lib/api';

export default function useWebSocket() {
  const [prices, setPrices]   = useState([]);
  const [status, setStatus]   = useState('connecting');
  const wsRef                 = useRef(null);
  const reconnectTimer        = useRef(null);

  function connect() {
    const token = getToken();
    if (!token) return;

    const ws = new WebSocket(`${WS_URL}?token=${token}`);
    wsRef.current = ws;

    ws.onopen  = () => { setStatus('connected'); };
    ws.onclose = () => {
      setStatus('disconnected');
      reconnectTimer.current = setTimeout(connect, 3000);
    };
    ws.onerror = () => { ws.close(); };

    ws.onmessage = (e) => {
      try {
        const msg = JSON.parse(e.data);
        if (msg.type === 'snapshot' || msg.type === 'tick') {
          setPrices(msg.data);
        }
      } catch {}
    };
  }

  useEffect(() => {
    connect();
    return () => {
      clearTimeout(reconnectTimer.current);
      if (wsRef.current) wsRef.current.close();
    };
  }, []);

  function getPrice(symbol) {
    return prices.find(p => p.symbol === symbol) || null;
  }

  return { prices, status, getPrice };
}
