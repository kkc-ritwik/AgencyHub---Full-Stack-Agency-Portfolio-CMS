// Single place for all API calls. The Vite dev server proxies /api to
// http://localhost:8080 (see vite.config.js), so no base URL is needed
// in development. In production, serve the built frontend from the
// Spring Boot jar or set VITE_API_BASE accordingly.
const BASE = import.meta.env.VITE_API_BASE || '';

export function getToken() {
  return localStorage.getItem('ah_token');
}

export function setToken(token) {
  if (token) localStorage.setItem('ah_token', token);
  else localStorage.removeItem('ah_token');
}

async function request(path, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${BASE}${path}`, { ...options, headers });

  if (res.status === 401 && path.startsWith('/api/admin')) {
    setToken(null);
    window.location.href = '/admin/login';
    throw new Error('Session expired');
  }
  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const body = await res.json();
      message = body.error || body.message || message;
    } catch { /* keep default */ }
    throw new Error(message);
  }
  if (res.status === 204) return null;
  return res.json();
}

export const api = {
  get: (path) => request(path),
  post: (path, body) => request(path, { method: 'POST', body: JSON.stringify(body) }),
  put: (path, body) => request(path, { method: 'PUT', body: JSON.stringify(body) }),
  patch: (path) => request(path, { method: 'PATCH' }),
  delete: (path) => request(path, { method: 'DELETE' }),
};
