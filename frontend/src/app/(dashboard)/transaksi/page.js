'use client';
import { useEffect, useState } from 'react';
import { getTransactions, deposit } from '@/lib/api';

export default function TransaksiPage() {
  const [txs, setTxs] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Deposit form state
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState('Bank Transfer');
  const [showForm, setShowForm] = useState(false);

  async function loadData() {
    try {
      setLoading(true);
      const data = await getTransactions();
      setTxs(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadData(); }, []);

  async function handleDeposit(e) {
    e.preventDefault();
    try {
      const workspaces = await (await fetch('http://localhost:3001/api/account/workspaces', {
        headers: { Authorization: `Bearer ${localStorage.getItem('didimax_token')}` }
      })).json();
      
      await deposit({
        workspace_id: workspaces[0].id,
        amount: Number(amount),
        method
      });
      alert('Deposit berhasil diproses (Simulasi)');
      setShowForm(false);
      setAmount('');
      loadData();
    } catch (err) {
      alert(err.message);
    }
  }

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: '800' }}>Transaksi Keuangan</h1>
          <p style={{ fontSize: '12px', color: 'var(--text2)', marginTop: '4px' }}>Riwayat deposit, withdraw, dan transfer</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Batal' : 'Deposit Baru'}
        </button>
      </div>

      {showForm && (
        <div className="card slide-up" style={{ padding: '20px', marginBottom: '20px' }}>
          <h3 style={{ marginBottom: '16px', fontSize: '16px', fontWeight: '700' }}>Form Deposit (Simulasi)</h3>
          <form onSubmit={handleDeposit} style={{ display: 'flex', gap: '16px', alignItems: 'flex-end', flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: '200px' }}>
              <label style={{ display: 'block', fontSize: '12px', marginBottom: '6px', color: 'var(--text2)' }}>Jumlah (IDR)</label>
              <input type="number" value={amount} onChange={e => setAmount(e.target.value)} className="input-field" placeholder="10000000" required />
            </div>
            <div style={{ flex: 1, minWidth: '200px' }}>
              <label style={{ display: 'block', fontSize: '12px', marginBottom: '6px', color: 'var(--text2)' }}>Metode Pembayaran</label>
              <select value={method} onChange={e => setMethod(e.target.value)} className="input-field" required>
                <option value="Bank Transfer">Bank Transfer</option>
                <option value="Virtual Account BCA">Virtual Account BCA</option>
                <option value="Virtual Account Mandiri">Virtual Account Mandiri</option>
              </select>
            </div>
            <button type="submit" className="btn btn-primary" style={{ height: '39px' }}>Proses Deposit</button>
          </form>
        </div>
      )}

      <div className="card" style={{ overflow: 'hidden' }}>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Waktu</th>
                <th>ID Trx</th>
                <th>Tipe</th>
                <th>Metode</th>
                <th>Jumlah (IDR)</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {loading && <tr><td colSpan={6} style={{ textAlign: 'center', padding: '20px' }}>Memuat...</td></tr>}
              {!loading && txs.length === 0 && <tr><td colSpan={6} style={{ textAlign: 'center', padding: '20px' }}>Belum ada transaksi</td></tr>}
              {txs.map(tx => (
                <tr key={tx.id}>
                  <td>{new Date(tx.created_at).toLocaleString('id-ID')}</td>
                  <td>#{tx.id}</td>
                  <td><strong>{tx.type}</strong></td>
                  <td>{tx.method}</td>
                  <td style={{ color: tx.amount >= 0 ? 'var(--color-positive)' : 'var(--color-negative)', fontWeight: '600' }}>
                    {tx.amount >= 0 ? '+' : '-'}{Math.abs(tx.amount).toLocaleString('id-ID')}
                  </td>
                  <td>
                    <span className={`badge ${tx.status === 'Berhasil' ? 'badge-success' : 'badge-warning'}`}>
                      {tx.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
