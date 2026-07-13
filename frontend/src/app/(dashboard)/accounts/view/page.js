'use client';
import { useState } from 'react';
import styles from './ViewAccounts.module.css';

export default function ViewAccountsPage() {
  const [activeTab, setActiveTab] = useState('live');

  return (
    <div className={styles.container}>
      <h1 className={styles.pageTitle}>My Wallet</h1>

      {/* Wallet Balance Card */}
      <div className={styles.walletCard}>
        <div className={styles.balanceInfo}>
          <h2>Wallet Balance: 8.39 USD</h2>
        </div>
        <div className={styles.walletActions}>
          <button className={styles.btnDeposit}>Deposit</button>
          <button className={styles.btnActions}>Wallet Actions &rsaquo;</button>
        </div>
      </div>

      {/* Accounts Section */}
      <div className={styles.accountsCard}>
        <div className={styles.tabsHeader}>
          <div className={styles.tabs}>
            <button 
              className={`${styles.tab} ${activeTab === 'live' ? styles.activeTab : ''}`}
              onClick={() => setActiveTab('live')}
            >
              Live
            </button>
            <button 
              className={`${styles.tab} ${activeTab === 'demo' ? styles.activeTab : ''}`}
              onClick={() => setActiveTab('demo')}
            >
              Demo
            </button>
          </div>
          <button className={styles.btnOpenAccount}>Open Trading Account</button>
        </div>

        <div className={styles.tableControls}>
          <div className={styles.searchBox}>
            <input type="text" placeholder="Search" />
            <span className={styles.searchIcon}>⌕</span>
          </div>
        </div>

        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>TRADING ACCOUNT ID &darr;</th>
                <th>NICKNAME &darr;</th>
                <th>LEVERAGE &darr;</th>
                <th>BALANCE &darr;</th>
                <th>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan="5" className={styles.emptyState}>No data available in table</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
