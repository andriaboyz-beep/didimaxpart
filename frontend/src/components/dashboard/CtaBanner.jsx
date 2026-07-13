'use client';
import styles from './CtaBanner.module.css';

export default function CtaBanner() {
  return (
    <div className={styles.banner} role="complementary" aria-label="Ajakan Bertindak">
      <div className={styles.bg} />
      <div className={styles.content}>
        <div className={styles.left}>
          <div className={styles.eyebrow}>🏆 Regulasi BAPPEBTI Terdaftar</div>
          <h2 className={styles.title}>Trading Lebih Mudah Bersama DIDIMAX</h2>
          <p className={styles.sub}>
            Spread mulai 0.0 pips • Withdraw 1 hari kerja • Support 24/5 • Leverage 1:500
          </p>
          <div className={styles.stats}>
            <div className={styles.stat}><div className={styles.statVal}>150K+</div><div className={styles.statLbl}>Trader Aktif</div></div>
            <div className={styles.stat}><div className={styles.statVal}>1 hari</div><div className={styles.statLbl}>Proses Withdraw</div></div>
            <div className={styles.stat}><div className={styles.statVal}>0.0</div><div className={styles.statLbl}>Spread Mulai</div></div>
            <div className={styles.stat}><div className={styles.statVal}>99.9%</div><div className={styles.statLbl}>Uptime Server</div></div>
          </div>
          <div className={styles.actions}>
            <button className={`btn btn-primary btn-lg ${styles.cta1}`} id="cta-open-account">Buka Akun Gratis</button>
            <button className={`btn btn-outline ${styles.cta2}`} id="cta-demo">Coba Demo Trading</button>
          </div>
        </div>
        <div className={styles.right}>
          <div className={styles.animWrap}>
            <div className={styles.ring1} /><div className={styles.ring2} />
            <div className={styles.centerIcon}>💹</div>
            <div className={styles.floatCard} style={{top:'10%',right:'0'}}>
              <div className={styles.floatLabel}>XAUUSD</div>
              <div className={styles.floatVal} style={{color:'var(--color-positive)'}}>+2.84%</div>
            </div>
            <div className={styles.floatCard} style={{bottom:'15%',left:'0'}}>
              <div className={styles.floatLabel}>BTC/USD</div>
              <div className={styles.floatVal} style={{color:'var(--color-positive)'}}>+5.12%</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
