'use client';
import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { logout } from '@/lib/api';
import useTheme from '@/hooks/useTheme';
import styles from './Topbar.module.css';

export default function Topbar({ user, onMenuClick }) {
  const { theme, toggle } = useTheme();
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [msgOpen, setMsgOpen] = useState(false);
  
  const profileRef = useRef(null);
  const notifRef = useRef(null);
  const msgRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setNotifOpen(false);
      }
      if (msgRef.current && !msgRef.current.contains(event.target)) {
        setMsgOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const initials = user?.name?.split(' ').map(w => w[0]).join('').slice(0,2).toUpperCase() || 'AM';

  return (
    <header className={styles.topbar} role="banner">
      <button className={styles.menuBtn} onClick={onMenuClick} aria-label="Toggle sidebar">
        ☰
      </button>

      <div className={styles.searchBox}>
        <span className={styles.searchIcon}>🔍</span>
        <input
          type="text"
          placeholder="Cari instrumen, berita, dll..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className={styles.searchInput}
          aria-label="Pencarian global"
        />
      </div>

      <div className={styles.actions}>
        <button className={styles.iconBtn} onClick={toggle} aria-label="Toggle Theme">
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>

        <div className={styles.iconWrapper} ref={notifRef}>
          <button className={styles.iconBtn} onClick={() => { setNotifOpen(!notifOpen); setMsgOpen(false); setProfileOpen(false); }} aria-label="Notifikasi">
            🔔<span className={styles.notifDot} />
          </button>
          {notifOpen && (
            <div className={styles.notifDropdown}>
              <div className={styles.notifHeader}>
                <h4>Notifications</h4>
                <span>Mark all as read</span>
              </div>
              <div className={styles.notifBody}>
                <div className={styles.notifItem}>
                  <div className={styles.notifIcon}>💰</div>
                  <div className={styles.notifText}>
                    <p>Deposit of $500 was successful</p>
                    <small>2 mins ago</small>
                  </div>
                </div>
                <div className={styles.notifItem}>
                  <div className={styles.notifIcon}>📈</div>
                  <div className={styles.notifText}>
                    <p>EUR/USD has hit your price target</p>
                    <small>1 hour ago</small>
                  </div>
                </div>
                <div className={styles.notifItem}>
                  <div className={styles.notifIcon}>🎉</div>
                  <div className={styles.notifText}>
                    <p>Welcome to DIDIMAX Partnership!</p>
                    <small>1 day ago</small>
                  </div>
                </div>
              </div>
              <div className={styles.notifFooter} onClick={() => { setNotifOpen(false); router.push('/dashboard'); }}>
                View All Notifications
              </div>
            </div>
          )}
        </div>

        <div className={styles.iconWrapper} ref={msgRef}>
          <button className={styles.iconBtn} onClick={() => { setMsgOpen(!msgOpen); setNotifOpen(false); setProfileOpen(false); }} aria-label="Pesan">
            ✉<span className={styles.notifDot} />
          </button>
          {msgOpen && (
            <div className={styles.notifDropdown}>
              <div className={styles.notifHeader}>
                <h4>Messages</h4>
                <span>Mark all as read</span>
              </div>
              <div className={styles.notifBody}>
                <div className={styles.notifItem}>
                  <div className={styles.notifIcon}>👨‍💼</div>
                  <div className={styles.notifText}>
                    <p><strong>Support Team</strong><br/>Your ticket #1234 has been resolved.</p>
                    <small>10 mins ago</small>
                  </div>
                </div>
                <div className={styles.notifItem}>
                  <div className={styles.notifIcon}>🔔</div>
                  <div className={styles.notifText}>
                    <p><strong>System</strong><br/>Maintenance scheduled for tomorrow.</p>
                    <small>5 hours ago</small>
                  </div>
                </div>
              </div>
              <div className={styles.notifFooter} onClick={() => { setMsgOpen(false); router.push('/ticket'); }}>
                View All Messages
              </div>
            </div>
          )}
        </div>

        <div className={styles.userMenuWrapper} ref={profileRef} style={{ position: 'relative' }}>
          <div className={styles.userChip} role="button" tabIndex={0} onClick={() => { setProfileOpen(!profileOpen); setNotifOpen(false); setMsgOpen(false); }}>
            <div className={styles.avatar}>{initials}</div>
            <div className={styles.userInfo}>
              <div className={styles.userName}>Hi {user?.name?.split(' ')[0] || 'Andri'}</div>
              <div className={styles.userRole}>{user?.role === 'admin' ? 'Admin' : 'Master Trader'}</div>
            </div>
          </div>

          {profileOpen && (
            <div className={styles.profileDropdown}>
              <div className={styles.profileHeader}>
                <div className={styles.headerAvatar}>
                  <svg width="36" height="36" viewBox="0 0 24 24" fill="#648299">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                  </svg>
                </div>
                <div className={styles.headerInfo}>
                  <div className={styles.headerName}>{user?.name || 'Muhammad Niftah'}</div>
                  <div className={styles.headerEmail}>an*****@gmail.com</div>
                  <div className={styles.headerWallet}>
                    Wallet ID: <span className={styles.walletId}>880359</span>
                    <button className={styles.copyBtn} onClick={(e) => { e.stopPropagation(); navigator.clipboard.writeText('880359'); }}>Copy</button>
                  </div>
                </div>
              </div>
              <div className={styles.profileBody}>
                <div className={styles.profileItem} onClick={() => { setProfileOpen(false); router.push('/transfer'); }}>
                  <span className={styles.profileItemIcon}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/></svg>
                  </span>
                  <div className={styles.profileItemText}>
                    <div className={styles.profileItemTitle}>My Wallet</div>
                    <div className={styles.profileItemSub}>Finances and Password Change</div>
                  </div>
                </div>
                <div className={styles.profileItem} onClick={() => { setProfileOpen(false); router.push('/profil'); }}>
                  <span className={styles.profileItemIcon}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                  </span>
                  <div className={styles.profileItemText}>
                    <div className={styles.profileItemTitle}>My Profile</div>
                    <div className={styles.profileItemSub}>Account Information and Security</div>
                  </div>
                </div>
                <div className={styles.profileItem} onClick={() => { setProfileOpen(false); router.push('/accounts/view'); }}>
                  <span className={styles.profileItemIcon}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>
                  </span>
                  <div className={styles.profileItemText}>
                    <div className={styles.profileItemTitle}>My Trading Accounts</div>
                    <div className={styles.profileItemSub}>Trading Performance and Settings</div>
                  </div>
                </div>
                <div className={styles.profileItem} onClick={() => { setProfileOpen(false); router.push('/dashboard'); }}>
                  <span className={styles.profileItemIcon}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                  </span>
                  <div className={styles.profileItemText}>
                    <div className={styles.profileItemTitle}>My Notifications</div>
                    <div className={styles.profileItemSub}>Trading News and Account Announcements</div>
                  </div>
                </div>
              </div>
              <div className={styles.profileFooter}>
                <button className={styles.signOutBtn} onClick={logout}>Sign Out</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
