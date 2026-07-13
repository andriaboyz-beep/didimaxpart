// ============================================================
// DIDIMAX Frontend — API Client
// ============================================================

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';
const WS_URL   = process.env.NEXT_PUBLIC_WS_URL  || 'ws://localhost:3001/ws';

function getToken() {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('didimax_token');
}

function setToken(token) {
  if (typeof window === 'undefined') return;
  localStorage.setItem('didimax_token', token);
}

function clearToken() {
  if (typeof window === 'undefined') return;
  localStorage.removeItem('didimax_token');
  localStorage.removeItem('didimax_user');
}

function getUser() {
  if (typeof window === 'undefined') return null;
  try { return JSON.parse(localStorage.getItem('didimax_user')); } catch { return null; }
}

function setUser(user) {
  if (typeof window === 'undefined') return;
  localStorage.setItem('didimax_user', JSON.stringify(user));
}

async function apiFetch(path, options = {}) {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });

  if (res.status === 401) {
    clearToken();
    if (typeof window !== 'undefined') window.location.href = '/login';
    throw new Error('Sesi berakhir, silakan login kembali');
  }

  const data = await res.json();
  if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
  return data;
}

// ── Auth ─────────────────────────────────────────────────
async function login(email, password) {
  const data = await apiFetch('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
  setToken(data.token);
  setUser(data.user);
  return data;
}

async function register(email, password, name) {
  const data = await apiFetch('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify({ email, password, name }),
  });
  setToken(data.token);
  setUser(data.user);
  return data;
}

function logout() {
  clearToken();
  window.location.href = '/login';
}

// ── Account ───────────────────────────────────────────────
const getWorkspaces = ()              => apiFetch('/api/account/workspaces');
const getSummary    = (workspace_id)  => apiFetch(`/api/account/summary${workspace_id ? `?workspace_id=${workspace_id}` : ''}`);

// ── Instruments ───────────────────────────────────────────
const getInstruments = (category)    => apiFetch(`/api/instruments${category ? `?category=${category}` : ''}`);
const getInstrument  = (symbol)      => apiFetch(`/api/instruments/${symbol}`);

// ── Positions ─────────────────────────────────────────────
const getPositions   = ()            => apiFetch('/api/positions');
const openPosition   = (data)        => apiFetch('/api/positions', { method: 'POST', body: JSON.stringify(data) });
const closePosition  = (id)          => apiFetch(`/api/positions/${id}`, { method: 'DELETE' });

// ── Transactions ──────────────────────────────────────────
const getTransactions = (type, limit) => {
  const p = new URLSearchParams();
  if (type) p.append('type', type);
  if (limit) p.append('limit', limit);
  const qs = p.toString();
  return apiFetch(`/api/transactions${qs ? '?'+qs : ''}`);
};
const deposit         = (data)        => apiFetch('/api/transactions/deposit', { method: 'POST', body: JSON.stringify(data) });
const withdraw        = (data)        => apiFetch('/api/transactions/withdraw', { method: 'POST', body: JSON.stringify(data) });

// ── News & Calendar ───────────────────────────────────────
const getNews = (tag, limit) => {
  const p = new URLSearchParams();
  if (tag) p.append('tag', tag);
  if (limit) p.append('limit', limit);
  const qs = p.toString();
  return apiFetch(`/api/news${qs ? '?'+qs : ''}`);
};
const getCalendar = (params = {}) => apiFetch(`/api/calendar?${new URLSearchParams(params)}`);

export {
  API_BASE, WS_URL,
  getToken, setToken, clearToken, getUser, setUser,
  login, register, logout,
  getWorkspaces, getSummary,
  getInstruments, getInstrument,
  getPositions, openPosition, closePosition,
  getTransactions, deposit, withdraw,
  getNews, getCalendar,
};
