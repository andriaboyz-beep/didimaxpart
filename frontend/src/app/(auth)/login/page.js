'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { login, register } from '@/lib/api';
import styles from './login.module.css';

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode]       = useState('login'); // 'login' | 'register'
  const [email, setEmail]     = useState('demo@didimax.com');
  const [password, setPassword] = useState('demo123');
  const [name, setName]       = useState('');
  const [error, setError]     = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      if (mode === 'login') await login(email, password);
      else                  await register(email, password, name);
      router.replace('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally { setLoading(false); }
  }

  return (
    <div className={styles.shell}>
      {/* Left panel — branding */}
      <div className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={styles.heroContent}>
          <div className={styles.heroLogo}>
            <img src="/logo-partnership-white.png" alt="DIDIMAX Partnership" style={{ width: '300px', maxWidth: '100%', height: 'auto', objectFit: 'contain' }} />
          </div>
          <h1 className={styles.heroTitle}>
            Empowering Your<br /><span>Trading Partnership</span>
          </h1>
          <p className={styles.heroSub}>
            Kelola kemitraan, pantau performa, dan tumbuh bersama ekosistem trading terpercaya di Indonesia.
          </p>
          
          <div className={styles.statCards}>
            <div className={styles.statCard}>
              <div className={styles.statIcon}>👥</div>
              <div className={styles.statValue}>150K+</div>
              <div className={styles.statLabel}>Trader Aktif</div>
              <div className={styles.statChart}></div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statIcon}>🌐</div>
              <div className={styles.statValue}>24/5</div>
              <div className={styles.statLabel}>Live Support</div>
              <div className={styles.statChart}></div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statIcon}>⚡</div>
              <div className={styles.statValue}>0.0</div>
              <div className={styles.statLabel}>Spread Mulai</div>
              <div className={styles.statChart}></div>
            </div>
          </div>

          <div className={styles.heroFooter}>
            🛡️ Secured by <span>DIDIMAX</span> Infrastructure
          </div>
        </div>
      </div>

      {/* Right panel — form */}
      <div className={styles.formPanel}>
        <div className={styles.formCard}>
          <div className={styles.formHeader}>
            <div className={styles.formLogo}>
              <img src="/logo-partnership-blue.png" alt="DIDIMAX Partnership" style={{ width: '220px', maxWidth: '100%', height: 'auto', objectFit: 'contain' }} />
            </div>
            <h2 className={styles.formTitle}>
              {mode === 'login' ? 'Welcome Back 👋' : 'Create Account 👋'}
            </h2>
            <p className={styles.formSub}>
              {mode === 'login'
                ? 'Sign in to continue to your account'
                : 'Sign up for free and start trading now'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className={styles.form}>
            {mode === 'register' && (
              <div className={styles.field}>
                <label className={styles.label}>Full Name</label>
                <div className={styles.inputWrapper}>
                  <span className={styles.inputIcon}>👤</span>
                  <input className={styles.inputField} type="text" placeholder="Muhammad Niftah"
                    value={name} onChange={e => setName(e.target.value)} required />
                </div>
              </div>
            )}
            <div className={styles.field}>
              <label className={styles.label}>Email</label>
              <div className={styles.inputWrapper}>
                <span className={styles.inputIcon}>👤</span>
                <input className={styles.inputField} type="email" placeholder="demo@didimax.com"
                  value={email} onChange={e => setEmail(e.target.value)} required />
              </div>
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Password</label>
              <div className={styles.inputWrapper}>
                <span className={styles.inputIcon}>🔒</span>
                <input className={styles.inputField} type={showPassword ? "text" : "password"} placeholder="••••••••"
                  value={password} onChange={e => setPassword(e.target.value)} required />
                <span className={styles.inputRightIcon} onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? '👁️' : '👁️'}
                </span>
              </div>
            </div>

            {mode === 'login' && (
              <div className={styles.formOptions}>
                <label className={styles.rememberMe}>
                  <input type="checkbox" defaultChecked />
                  Remember Me
                </label>
                <a href="#" className={styles.forgotPwd}>Forgot Password?</a>
              </div>
            )}

            {error && <div className={styles.errorBox}>⚠ {error}</div>}

            <button type="submit" className={styles.submitBtn} disabled={loading}>
              {loading ? '⏳ Memproses...' : mode === 'login' ? '🔒 MASUK' : '✅ DAFTAR'}
            </button>
          </form>

          {mode === 'login' && (
            <>
              <div className={styles.divider}><span>atau</span></div>
              <button className={styles.demoBtn} type="button"
                onClick={() => { setEmail('demo@didimax.com'); setPassword('demo123'); setMode('login'); }}>
                🚀 Demo Account
              </button>
            </>
          )}

          <div className={styles.registerLink}>
            {mode === 'login' ? (
              <>Belum punya akun? <span onClick={() => setMode('register')}>Daftar Sekarang</span></>
            ) : (
              <>Sudah punya akun? <span onClick={() => setMode('login')}>Masuk</span></>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
