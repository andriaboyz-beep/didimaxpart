'use client';
import styles from './VolumeConditions.module.css';

export default function VolumeConditionsPage() {
  const data = [
    { inst: 'USOIL', limit: '100 lots per account' },
    { inst: 'UKOIL', limit: '100 lots per account' },
    { inst: 'USOIL.s', limit: '100 lots per account' },
    { inst: 'UKOIL.s', limit: '100 lots per account' },
    { inst: 'USDTRY', limit: '5 lots per account' },
    { inst: 'ZARJPY', limit: '20 lots per account' },
    { inst: 'USDMXN', limit: '5 lots per account' },
    { inst: 'USDSEK', limit: '5 lots per account' },
    { inst: 'EURNOK', limit: '5 lots per account' },
    { inst: 'USDHUF', limit: '5 lots per account' },
  ];

  return (
    <div className={styles.container}>
      <h1 className={styles.pageTitle}>Volume Conditions</h1>
      
      <div className={styles.mainCard}>
        <p className={styles.introText}>
          Some of the trading products carry trading volume limitation. The volume limitation is applied on a per client basis and in accordance with the table below. (The volume below is expressed on NET standard lot, 1 = $100.000 USD)
        </p>

        <div className={styles.tableControlsTop}>
          <div className={styles.searchBox}>
            <input type="text" placeholder="Search" />
            <span className={styles.searchIcon}>⌕</span>
          </div>
        </div>

        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>INSTRUMENT</th>
                <th>VOLUME LIMIT</th>
              </tr>
            </thead>
            <tbody>
              {data.map((row, index) => (
                <tr key={index}>
                  <td>{row.inst}</td>
                  <td>{row.limit}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className={styles.tableControlsBottom}>
          <div className={styles.entriesControl}>
            Show 
            <select defaultValue="10">
              <option value="10">10</option>
              <option value="25">25</option>
              <option value="50">50</option>
            </select> 
            entries
          </div>
          
          <div className={styles.pagination}>
            <button className={styles.pageBtn}>Previous</button>
            <button className={`${styles.pageBtn} ${styles.pageActive}`}>1</button>
            <button className={styles.pageBtn}>2</button>
            <button className={styles.pageBtn}>3</button>
            <button className={styles.pageBtn}>4</button>
            <button className={styles.pageBtn}>5</button>
            <span style={{ padding: '0 4px', color: '#9ca3af' }}>...</span>
            <button className={styles.pageBtn}>14</button>
            <button className={styles.pageBtn}>Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
