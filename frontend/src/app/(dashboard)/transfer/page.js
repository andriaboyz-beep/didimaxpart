'use client';
import styles from './TransferFunds.module.css';

export default function TransferFundsPage() {
  return (
    <div className={styles.container}>
      <h1 className={styles.topTitle}>Transfer Funds</h1>
      
      <div className={styles.mainCard}>
        <h2 className={styles.cardHeader}>Transfer Funds</h2>
        <p className={styles.descText}>Transfer funds from/to your wallet or any of your trading accounts.</p>

        <div className={styles.formRow}>
          <div className={styles.formGroup}>
            <label className={styles.label}>From</label>
            <select className={styles.select} defaultValue="myWallet - 8.39 USD">
              <option value="myWallet - 8.39 USD">myWallet - 8.39 USD</option>
              <option value="account1">Trading Account 1</option>
            </select>
          </div>

          <div className={styles.arrow}>→</div>

          <div className={styles.formGroup}>
            <label className={styles.label}>To</label>
            <select className={styles.select} defaultValue="myWallet">
              <option value="myWallet">myWallet</option>
              <option value="account1">Trading Account 1</option>
            </select>
          </div>
        </div>

        <div className={styles.formRow} style={{ width: 'calc(50% - 24px)', minWidth: '200px' }}>
          <div className={styles.formGroup}>
            <label className={styles.label}>Transfer Amount</label>
            <input type="text" className={styles.input} />
          </div>
        </div>
      </div>
    </div>
  );
}
