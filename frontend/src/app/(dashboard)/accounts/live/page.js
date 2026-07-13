'use client';
import styles from './OpenLiveAccount.module.css';

export default function OpenLiveAccountPage() {
  const accounts = [
    {
      title: 'Premium',
      minDeposit: 'No',
      leverage: '1:2000',
      commissions: 'No',
      spreads: '1.4 pip',
      swapFree: 'Yes'
    },
    {
      title: 'Cent',
      minDeposit: 'No',
      leverage: '1:2000',
      commissions: 'No',
      spreads: '1.4 pip',
      swapFree: 'Yes'
    },
    {
      title: 'Zero Spread',
      minDeposit: 'No',
      leverage: '1:2000',
      commissions: 'Yes',
      spreads: '0.0 pip',
      swapFree: 'Yes'
    },
    {
      title: 'Pro',
      minDeposit: '$100',
      leverage: '1:2000',
      commissions: 'No',
      spreads: '0.6 pip',
      swapFree: 'Yes'
    }
  ];

  return (
    <div className={styles.container}>
      <h1 className={styles.pageTitle}>Open Live Account</h1>
      
      <div className={styles.mainCard}>
        <div className={styles.cardHeader}>
          <span className={styles.headerIcon}>▦</span>
          <span className={styles.headerTitle}>Choose a Trading account</span>
        </div>

        <div className={styles.grid}>
          {accounts.map((acc, index) => (
            <div key={index} className={styles.accountTypeCard}>
              <h2 className={styles.accountTitle}>{acc.title}</h2>
              <ul className={styles.featureList}>
                <li className={styles.featureItem}>
                  <span className={styles.checkIcon}>✓</span>
                  <span><span className={styles.featureLabel}>Minimum Deposit:</span> <span className={styles.featureValue}>{acc.minDeposit}</span></span>
                </li>
                <li className={styles.featureItem}>
                  <span className={styles.checkIcon}>✓</span>
                  <span><span className={styles.featureLabel}>Leverage up to:</span> <span className={styles.featureValue}>{acc.leverage}</span></span>
                </li>
                <li className={styles.featureItem}>
                  <span className={styles.checkIcon}>✓</span>
                  <span><span className={styles.featureLabel}>Commissions charged:</span> <span className={styles.featureValue}>{acc.commissions}</span></span>
                </li>
                <li className={styles.featureItem}>
                  <span className={styles.checkIcon}>✓</span>
                  <span><span className={styles.featureLabel}>Spreads from:</span> <span className={styles.featureValue}>{acc.spreads}</span></span>
                </li>
                <li className={styles.featureItem}>
                  <span className={styles.checkIcon}>✓</span>
                  <span><span className={styles.featureLabel}>Swap Free:</span> <span className={styles.featureValue}>{acc.swapFree}</span></span>
                </li>
              </ul>
              <span className={styles.arrowIcon}>→</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
