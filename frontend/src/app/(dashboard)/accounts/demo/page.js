'use client';
import styles from './OpenDemoAccount.module.css';

export default function OpenDemoAccountPage() {
  const accounts = [
    {
      title: 'Demo Premium',
      description: 'Risk-free testing of trading strategies, Premium spreads, No commission, Live market prices.',
      features: [
        { label: 'Virtual opening balance up to', value: '$100,000' },
        { label: 'Adjustable leverage', value: 'Yes' },
        { label: 'Adjustable balance', value: 'Yes' },
        { label: 'Expires In', value: '60 Days' },
      ]
    },
    {
      title: 'Demo Contest',
      description: 'Live market prices, Monthly round \'Virtual to Real\' Contest.',
      features: [
        { label: 'Virtual opening balance', value: 'Fixed at $10,000' },
        { label: 'Adjustable balance', value: 'No' },
        { label: 'Leverage', value: 'Fixed at 1:200' },
        { label: 'Prizes (live account credits) up to', value: '$2000' },
      ]
    },
    {
      title: 'Demo Zero',
      description: 'Risk-free testing of trading strategies, Zero spreads, Low commissions, Live market prices.',
      features: [
        { label: 'Adjustable balance', value: 'Yes' },
        { label: 'Virtual opening balance up to', value: '$100,000' },
        { label: 'Adjustable leverage', value: 'Yes' },
      ]
    }
  ];

  return (
    <div className={styles.container}>
      <div className={styles.mainCard}>
        <div className={styles.cardHeader}>
          <span className={styles.headerIcon}>▦</span>
          <span className={styles.headerTitle}>Choose a Trading account</span>
        </div>

        <div className={styles.grid}>
          {accounts.map((acc, index) => (
            <div key={index} className={styles.accountTypeCard}>
              <h2 className={styles.accountTitle}>{acc.title}</h2>
              <p className={styles.accountDesc}>{acc.description}</p>
              
              <ul className={styles.featureList}>
                {acc.features.map((feat, i) => (
                  <li key={i} className={styles.featureItem}>
                    <span className={styles.checkIcon}>✓</span>
                    <span>
                      <span className={styles.featureLabel}>{feat.label}:</span>{' '}
                      <span className={styles.featureValue}>{feat.value}</span>
                    </span>
                  </li>
                ))}
              </ul>
              
              <span className={styles.arrowIcon}>→</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
