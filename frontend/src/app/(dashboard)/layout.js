'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getToken, getUser } from '@/lib/api';
import Sidebar from '@/components/layout/Sidebar';
import Topbar  from '@/components/layout/Topbar';
import styles  from './layout.module.css';

export default function DashboardLayout({ children }) {
  const router = useRouter();
  const [ready, setReady]     = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [user, setUser]       = useState(null);

  useEffect(() => {
    const token = getToken();
    if (!token) { router.replace('/login'); return; }
    setUser(getUser());
    setReady(true);
  }, [router]);

  if (!ready) {
    return (
      <div style={{ display:'flex', alignItems:'center', justifyContent:'center', height:'100dvh', background:'var(--bg)' }}>
        <div style={{ textAlign:'center' }}>
          <div style={{ fontSize:32, marginBottom:12 }}>💹</div>
          <div style={{ fontSize:14, fontWeight:700, color:'var(--text2)' }}>Memuat DIDIMAX...</div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.shell}>
      {/* Sidebar overlay (mobile) */}
      {sidebarOpen && <div className={styles.overlay} onClick={() => setSidebarOpen(false)} />}

      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        user={user}
      />

      <div className={styles.mainWrap}>
        <Topbar
          user={user}
          onMenuClick={() => setSidebarOpen(true)}
        />
        <main className={styles.content}>
          {children}
        </main>
      </div>
    </div>
  );
}
