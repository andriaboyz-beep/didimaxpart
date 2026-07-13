'use client';
import BalanceCards      from './BalanceCards';
import CandlestickChart  from './CandlestickChart';
import MarketWatch       from './MarketWatch';
import OpenPositions     from './OpenPositions';
import NewsFeed          from './NewsFeed';
import EconomicCalendar  from './EconomicCalendar';
import CtaBanner         from './CtaBanner';
import styles            from '@/app/(dashboard)/dashboard/dashboard.module.css';

export default function TraderDashboard({ summary, instruments, positions, news, calendar, onClosePosition }) {
  const xauInst = instruments.find(i => i.symbol === 'XAUUSD') || null;

  return (
    <>
      <BalanceCards summary={summary} />

      <div className={styles.chartRow}>
        <CandlestickChart instrument={xauInst} />
        <MarketWatch instruments={instruments} />
      </div>

      <div className={styles.bottomRow}>
        <OpenPositions positions={positions} instruments={instruments} onClose={onClosePosition} />
        <NewsFeed news={news} />
        <EconomicCalendar calendar={calendar} />
      </div>

      <CtaBanner />
    </>
  );
}
