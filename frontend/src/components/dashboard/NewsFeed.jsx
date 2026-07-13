'use client';
import styles from './NewsFeed.module.css';

export default function NewsFeed({ news }) {
  const icons = ['📈','🏦','🌏','₿','📊'];
  return (
    <div className={`card ${styles.card}`} role="region" aria-label="Berita dan Analisa">
      <div className={styles.head}>
        <div className={styles.title}><span className={styles.dot} /> Berita &amp; Analisa</div>
        <button className={styles.viewAll}>Lihat Semua »</button>
      </div>
      <div className={styles.list}>
        {(!news || news.length === 0) && (
          <div className={styles.empty}>Memuat berita...</div>
        )}
        {(news || []).map((n, i) => (
          <div key={n.id || i} className={`${styles.item} slide-up`} style={{ animationDelay: `${i*0.07}s` }}>
            <div className={styles.thumb}>{n.icon || icons[i % icons.length]}</div>
            <div className={styles.tag}>
              <span className="badge badge-primary">{n.tag}</span>
              <span style={{fontSize:9,color:'var(--text-muted)',marginLeft:6}}>
                {new Date(n.created_at).toLocaleDateString('id-ID')}
              </span>
            </div>
            <div className={styles.newsTitle}>{n.title}</div>
            <div className={styles.meta}>📍 {n.source}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
