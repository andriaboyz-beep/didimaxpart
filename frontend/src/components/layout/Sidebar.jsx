'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { logout } from '@/lib/api';
import styles from './Sidebar.module.css';

const NAV = [
  { group: 'Menu Utama' },
  { href: '/dashboard', icon: '⊞', label: 'Dashboard' },
  { href: '/trading',   icon: '📈', label: 'Trading',  badge: 'LIVE' },
  { href: '/market',    icon: '🌐', label: 'Market' },
  { 
    label: 'Trading Accounts', icon: '💳', 
    subItems: [
      { href: '/accounts/view', label: 'View Accounts' },
      { href: '/accounts/live', label: 'Open Live Account' },
      { href: '/accounts/demo', label: 'Open Demo Account' },
      { href: '/accounts/volume', label: 'Volume Conditions' },
      { href: '/accounts/symbols', label: 'Add Symbols Guide' },
      { href: '/accounts/reports', label: 'Requested Reports' },
    ]
  },
  { href: '/transfer', icon: '⇄', label: 'Transfer Funds' },
  { group: 'Keuangan' },
  { href: '/transaksi', icon: '⬇',  label: 'Deposit' },
  { href: '/withdraw',  icon: '⬆',  label: 'Withdraw' },
  { href: '/transfer',  icon: '↔',  label: 'Transfer Internal' },
  { href: '/bonus',     icon: '🎁', label: 'Bonus' },
  { group: 'Edukasi & Analisa' },
  { href: '/analisa',   icon: '📰', label: 'Analisa' },
  { href: '/edukasi',   icon: '🎓', label: 'Edukasi' },
  { href: '/kalender',  icon: '📅', label: 'Kalender Ekonomi' },
  { group: 'Lainnya' },
  { href: '/ticket',    icon: '🎫', label: 'Ticket' },
  { href: '/profil',    icon: '👤', label: 'Profil' },
];

const MITRA_NAV = [
  { href: '/dashboard',     icon: '📊', label: 'Home' },
  { href: '/transaksi',     icon: '⬇',  label: 'Deposit' },
  { href: '/withdraw',      icon: '⬆',  label: 'Withdraw' },
  { href: '/transfer',      icon: '↔',  label: 'Transfer Funds' },
  { href: '/local-deposit', icon: '📍', label: 'Local Depositors' },
  { href: '/wallet',        icon: '💳', label: 'My Wallet' },
  { divider: true },
  { href: '/performance',   icon: '📈', label: 'Performance' },
  { href: '/marketing',     icon: '📢', label: 'Marketing Tools' },
  { href: '/copy-collab',   icon: '🤝', label: 'Copy Collaboration', badge: 'new' },
  { href: '/promotions',    icon: '🎁', label: 'Promotions', badge: 'new' },
];

const WORKSPACES = [
  { key: 'area_trader', label: 'Area Trader', sub: '3 akun aktif',  color: '#1a6ff4', abbr: 'AT' },
  { key: 'area_mitra',  label: 'Area Mitra',  sub: 'Referral & bonus', color: '#6c5ce7', abbr: 'AM' },
];

export default function Sidebar({ open, onClose, user }) {
  const pathname = usePathname();
  const router = useRouter();
  const [activeWs, setActiveWs] = useState('area_trader');
  const [openMenus, setOpenMenus] = useState({ 'Trading Accounts': false });
  const [wsDropdownOpen, setWsDropdownOpen] = useState(false);

  useEffect(() => {
    const handler = (e) => setActiveWs(e.detail);
    window.addEventListener('workspace-changed', handler);
    return () => window.removeEventListener('workspace-changed', handler);
  }, []);

  function handleWsClick(key) {
    setActiveWs(key);
    onClose();
    window.dispatchEvent(new CustomEvent('workspace-changed', { detail: key }));
    if (pathname !== '/dashboard') {
      router.push('/dashboard');
    }
  }

  return (
    <aside className={`${styles.sidebar} ${open ? styles.open : ''}`} aria-label="Navigasi utama">
      {/* Logo */}
      <div className={styles.logo} style={{ 
        padding: '0', 
        background: 'transparent url(/logo-partnership.png) center center / 110% no-repeat', 
        height: '70px', 
        minHeight: '70px', 
        flexShrink: 0,
        borderBottom: '1px solid var(--border-sidebar)'
      }} />

      {/* Workspaces */}
      <div className={styles.wsSection}>
        <div className={styles.sectionLabel}>Workspace</div>
        
        {/* Active Workspace Toggle */}
        {(() => {
          const active = WORKSPACES.find(w => w.key === activeWs) || WORKSPACES[0];
          return (
            <button
              className={`${styles.wsItem} ${styles.wsActive}`}
              onClick={() => setWsDropdownOpen(!wsDropdownOpen)}
            >
              <div className={styles.wsAvatar} style={{ background: `linear-gradient(135deg,${active.color},${active.color}99)` }}>
                <img src="/favicon.svg" alt="Logo" style={{ width: '20px', height: '20px' }} />
              </div>
              <div className={styles.wsInfo}>
                <div className={styles.wsName}>{active.label}</div>
                <div className={styles.wsSub}>{active.sub}</div>
              </div>
              <span className={`${styles.chevron} ${wsDropdownOpen ? styles.chevronOpen : ''}`}>▼</span>
            </button>
          );
        })()}

        {/* Workspace Dropdown */}
        {wsDropdownOpen && (
          <div className={styles.wsDropdown}>
            {WORKSPACES.map(ws => (
              <button
                key={ws.key}
                className={`${styles.wsItem} ${activeWs === ws.key ? styles.wsSelected : ''}`}
                onClick={() => {
                  handleWsClick(ws.key);
                  setWsDropdownOpen(false);
                }}
              >
                <div className={styles.wsAvatar} style={{ background: `linear-gradient(135deg,${ws.color},${ws.color}99)` }}>
                  <img src="/favicon.svg" alt="Logo" style={{ width: '20px', height: '20px' }} />
                </div>
                <div className={styles.wsInfo}>
                  <div className={styles.wsName}>{ws.label}</div>
                  <div className={styles.wsSub}>{ws.sub}</div>
                </div>
                {activeWs === ws.key && <span className={styles.wsCheck}>✓</span>}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className={styles.nav}>
        {(activeWs === 'area_mitra' ? MITRA_NAV : NAV).map((item, i) => {
          if (item.divider) return <hr key={i} style={{ border: 'none', borderTop: '1px solid var(--border-light)', margin: '16px 20px' }} />;
          if (item.group) return <div key={i} className={styles.navGroup}>{item.group}</div>;
          
          if (item.subItems) {
            const isOpen = openMenus[item.label];
            return (
              <div key={item.label}>
                <button
                  className={styles.navItem}
                  onClick={() => setOpenMenus(prev => ({ ...prev, [item.label]: !prev[item.label] }))}
                >
                  <span className={styles.navIcon}>{item.icon}</span>
                  <span>{item.label}</span>
                  <span className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ''}`}>▼</span>
                </button>
                {isOpen && (
                  <div className={styles.subMenu}>
                    {item.subItems.map(sub => {
                      const subActive = pathname === sub.href;
                      return (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          className={`${styles.subNavItem} ${subActive ? styles.subNavActive : ''}`}
                          onClick={onClose}
                        >
                          {sub.label}
                        </Link>
                      )
                    })}
                  </div>
                )}
              </div>
            );
          }

          const active = pathname === item.href || pathname.startsWith(item.href + '/');
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`${styles.navItem} ${active ? styles.navActive : ''}`}
              onClick={onClose}
            >
              <span className={styles.navIcon}>{item.icon}</span>
              <span>{item.label}</span>
              {item.badge && (
                <span className={styles.navBadge} style={item.badge === 'new' ? { background: '#d32f2f', color: '#fff', fontSize: '9px', padding: '2px 6px', marginLeft: 'auto', borderRadius: '4px' } : {}}>
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className={styles.footer}>
        {activeWs === 'area_mitra' && (
          <div style={{ padding: '0 20px 20px 20px', fontSize: '11px', color: 'var(--text-muted)' }}>
            <div style={{ color: 'var(--text)', fontWeight: 'bold', marginBottom: '4px' }}>REF ID: <span style={{ fontWeight: 'normal' }}>30493775</span></div>
            <div>Server Time: Jul 13 2026 09:18</div>
            <hr style={{ border: 'none', borderTop: '1px solid var(--border-light)', margin: '16px 0 0 0' }} />
          </div>
        )}
        {user && (
          <div className={styles.userInfo}>
            <div className={styles.userAvatar}>
              {user.name?.slice(0,2).toUpperCase() || 'MN'}
            </div>
            <div className={styles.userName}>{user.name}</div>
          </div>
        )}
        <button className={`${styles.navItem} ${styles.logoutBtn}`} onClick={logout}>
          <span className={styles.navIcon}>⎋</span> Logout
        </button>
      </div>
    </aside>
  );
}
