'use client';
import styles from './EconomicCalendar.module.css';

const IMPACT_LEVELS = { high: 3, medium: 2, low: 1 };

export default function EconomicCalendar({ calendar }) {
  return (
    <div className={`card ${styles.card}`} role="region" aria-label="Kalender Ekonomi">
      <div className={styles.head}>
        <div className={styles.title}><span className={styles.dot} /> Kalender Ekonomi</div>
        <button className={styles.viewAll}>Lihat Kalender »</button>
      </div>
      <div className={styles.list}>
        {(!calendar || calendar.length === 0) && <div className={styles.empty}>Memuat kalender...</div>}
        {(calendar || []).map((ev, i) => {
          const lvl = IMPACT_LEVELS[ev.impact] || 1;
          return (
            <div key={ev.id || i} className={styles.item}>
              <div className={styles.time}>{ev.event_time}</div>
              <div className={styles.ccy}>{ev.currency}</div>
              <div className={styles.evBody}>
                <div className={styles.evName}>{ev.event_name}</div>
                <div className={styles.dots}>
                  {[1,2,3].map(n => (
                    <span key={n}
                      className={`${styles.dot2} ${n<=lvl ? styles['fill_'+ev.impact] : ''}`}
                    />
                  ))}
                </div>
              </div>
              <div className={styles.forecast}>
                {ev.actual && <div className={`${styles.actual} ${ev.actual.startsWith('-') ? styles.neg : styles.pos}`}>{ev.actual}</div>}
                {ev.forecast && <div className={styles.fcast}>{ev.forecast}</div>}
                {ev.previous && <div className={styles.prev}>{ev.previous}</div>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
