'use client';
import styles from './SymbolsGuide.module.css';

export default function AddSymbolsGuidePage() {
  const PlayIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <polygon points="10 8 16 12 10 16 10 8"></polygon>
    </svg>
  );

  return (
    <div className={styles.container}>
      <h1 className={styles.pageTitle}>Add Symbols Guide</h1>
      
      <div className={styles.mainCard}>
        <h2 className={styles.headerText}>HOW TO INSTALL SYMBOL SETS ON MT4/MT5</h2>
        <ul className={styles.instructionList}>
          <li>1. Click on MT4 or MT5 to download the Symbol Sets ZIP file.</li>
          <li>2. Upload the Symbol Sets file to your MT4/MT5.</li>
          <li>3. Restart MT4/MT5 to make the Symbol Sets visible.</li>
        </ul>

        <div className={styles.stepsGrid}>
          {/* Step 1 */}
          <div className={styles.stepItem}>
            <div className={styles.stepNumber}>1</div>
            <p className={styles.stepText}>Click to download the Symbol Sets file</p>
            <div className={styles.buttonGroup}>
              <button className={styles.actionBtn}>MT4</button>
              <button className={styles.actionBtn}>MT5</button>
            </div>
          </div>

          {/* Step 2 */}
          <div className={styles.stepItem}>
            <div className={styles.stepNumber}>2</div>
            <p className={styles.stepText}>Watch the video to upload the file to your MT4/MT5 platform</p>
            <div className={styles.buttonGroup}>
              <button className={styles.actionBtn}>
                <PlayIcon /> MT4
              </button>
              <button className={styles.actionBtn}>
                <PlayIcon /> MT5
              </button>
            </div>
          </div>

          {/* Step 3 */}
          <div className={styles.stepItem}>
            <div className={styles.stepNumber}>3</div>
            <p className={styles.stepText}>Restart MT4/MT5 to make the Symbol Sets visible</p>
          </div>
        </div>
      </div>
    </div>
  );
}
