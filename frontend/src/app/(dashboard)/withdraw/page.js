'use client';
import { useState } from 'react';
import { withdraw } from '@/lib/api';

export default function WithdrawPage() {
  const [amount, setAmount] = useState('');
  const [bank, setBank] = useState('Bank BCA');
  const [accountNo, setAccountNo] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleWithdraw(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const workspaces = await (await fetch('http://localhost:3001/api/account/workspaces', {
        headers: { Authorization: `Bearer ${localStorage.getItem('didimax_token')}` }
      })).json();
      
      await withdraw({
        workspace_id: workspaces[0].id,
        amount: Number(amount),
        method: bank,
        // In a real app, accountNo would be sent as well
      });
      alert('Withdrawal berhasil diproses (Simulasi). Dana akan dikirim ke rekening Anda dalam waktu maksimal 1 hari kerja.');
      setAmount('');
      setAccountNo('');
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div style={{ marginBottom: '20px' }}>
        <h1 style={{ fontSize: '22px', fontWeight: '800' }}>Penarikan Dana (Withdraw)</h1>
        <p style={{ fontSize: '12px', color: 'var(--text2)', marginTop: '4px' }}>
          Proses withdraw di DIDIMAX hanya memakan waktu maksimal 1 hari kerja. Pastikan nama rekening bank sama dengan nama profil Anda.
        </p>
      </div>

      <div className="card slide-up" style={{ padding: '24px', maxWidth: '500px' }}>
        <h3 style={{ marginBottom: '20px', fontSize: '16px', fontWeight: '700' }}>Form Withdraw (Simulasi)</h3>
        
        <form onSubmit={handleWithdraw} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '12px', marginBottom: '6px', color: 'var(--text2)' }}>Bank Tujuan</label>
            <select value={bank} onChange={e => setBank(e.target.value)} className="input-field" required>
              <option value="Bank BCA">Bank BCA</option>
              <option value="Bank Mandiri">Bank Mandiri</option>
              <option value="Bank BNI">Bank BNI</option>
              <option value="Bank BRI">Bank BRI</option>
            </select>
          </div>
          
          <div>
            <label style={{ display: 'block', fontSize: '12px', marginBottom: '6px', color: 'var(--text2)' }}>Nomor Rekening</label>
            <input type="text" value={accountNo} onChange={e => setAccountNo(e.target.value)} className="input-field" placeholder="Masukkan nomor rekening..." required />
          </div>
          
          <div>
            <label style={{ display: 'block', fontSize: '12px', marginBottom: '6px', color: 'var(--text2)' }}>Jumlah Penarikan (IDR)</label>
            <input type="number" value={amount} onChange={e => setAmount(e.target.value)} className="input-field" placeholder="1000000" min="100000" required />
            <small style={{ color: 'var(--text-muted)', fontSize: '10px', marginTop: '6px', display: 'block' }}>Minimal penarikan adalah Rp 100.000</small>
          </div>

          <button type="submit" className="btn btn-primary" style={{ marginTop: '10px', height: '44px' }} disabled={loading}>
            {loading ? 'Memproses...' : 'Kirim Permintaan Withdraw'}
          </button>
        </form>
      </div>
    </>
  );
}
