'use client';
import { useEffect, useState } from 'react';
import { getNews } from '@/lib/api';

export default function AnalisaPage() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const data = await getNews(null, 20); // fetch more news
        setNews(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  return (
    <>
      <div style={{ marginBottom: '20px' }}>
        <h1 style={{ fontSize: '22px', fontWeight: '800' }}>Berita &amp; Analisa</h1>
        <p style={{ fontSize: '12px', color: 'var(--text2)', marginTop: '4px' }}>Berita pasar terbaru dan analisa teknikal harian dari expert kami</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
        {loading && <div style={{ padding: '20px' }}>Memuat berita...</div>}
        {news.map(n => (
          <div key={n.id} className="card slide-up" style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ height: '140px', background: 'var(--bg-input)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '48px', borderBottom: '1px solid var(--border-light)' }}>
              {n.icon || '📰'}
            </div>
            <div style={{ padding: '16px', flex: 1, display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '10px' }}>
                <span className="badge badge-primary">{n.tag}</span>
                <span style={{ color: 'var(--text-muted)' }}>{new Date(n.created_at).toLocaleDateString('id-ID')}</span>
              </div>
              <h3 style={{ fontSize: '14px', fontWeight: '700', marginBottom: '8px', lineHeight: 1.4 }}>{n.title}</h3>
              <p style={{ fontSize: '12px', color: 'var(--text2)', lineHeight: 1.5, flex: 1, marginBottom: '16px' }}>{n.summary}</p>
              <div style={{ fontSize: '11px', color: 'var(--brand-primary)', fontWeight: '600', cursor: 'pointer' }}>Baca Selengkapnya →</div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
