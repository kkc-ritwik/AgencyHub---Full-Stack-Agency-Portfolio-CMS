import { useEffect, useState } from 'react';
import { api } from '../api.js';

const FIELDS = [
  { key: 'siteName', label: 'Site name' },
  { key: 'tagline', label: 'Tagline' },
  { key: 'heroHeadline', label: 'Hero headline' },
  { key: 'heroSub', label: 'Hero subtext', textarea: true },
  { key: 'aboutText', label: 'About text', textarea: true },
  { key: 'email', label: 'Contact email' },
  { key: 'phone', label: 'Phone' },
  { key: 'address', label: 'Address' },
  { key: 'instagram', label: 'Instagram URL' },
  { key: 'linkedin', label: 'LinkedIn URL' },
];

export default function Settings() {
  const [values, setValues] = useState({});
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');

  // Password change form
  const [pw, setPw] = useState({ currentPassword: '', newPassword: '' });
  const [pwStatus, setPwStatus] = useState('');

  useEffect(() => {
    api.get('/api/admin/settings')
      .then((list) => {
        const map = {};
        list.forEach((s) => { map[s.settingKey] = s.settingValue || ''; });
        setValues(map);
      })
      .catch((e) => setError(e.message));
  }, []);

  async function save() {
    setStatus('');
    setError('');
    try {
      await api.put('/api/admin/settings', values);
      setStatus('Settings saved. The public site is already showing the new values.');
    } catch (e) { setError(e.message); }
  }

  async function changePassword() {
    setPwStatus('');
    try {
      const res = await api.post('/api/auth/change-password', pw);
      setPwStatus(res.message);
      setPw({ currentPassword: '', newPassword: '' });
    } catch (e) { setPwStatus(e.message); }
  }

  return (
    <div>
      <div className="admin-header">
        <h1>Site settings</h1>
        <button className="btn btn-primary" onClick={save}>Save changes</button>
      </div>
      {error && <p className="form-status error">{error}</p>}
      {status && <p className="form-status ok">{status}</p>}

      <div className="settings-grid">
        {FIELDS.map((f) => (
          <label key={f.key}>
            {f.label}
            {f.textarea ? (
              <textarea
                rows={3}
                value={values[f.key] ?? ''}
                onChange={(e) => setValues({ ...values, [f.key]: e.target.value })}
              />
            ) : (
              <input
                value={values[f.key] ?? ''}
                onChange={(e) => setValues({ ...values, [f.key]: e.target.value })}
              />
            )}
          </label>
        ))}
      </div>

      <div className="settings-card">
        <h2>Change admin password</h2>
        <div className="form-row">
          <label>
            Current password
            <input type="password" value={pw.currentPassword}
                   onChange={(e) => setPw({ ...pw, currentPassword: e.target.value })} />
          </label>
          <label>
            New password (min 8 chars)
            <input type="password" value={pw.newPassword}
                   onChange={(e) => setPw({ ...pw, newPassword: e.target.value })} />
          </label>
        </div>
        <button className="btn btn-ghost" onClick={changePassword}>Update password</button>
        {pwStatus && <p className="form-status">{pwStatus}</p>}
      </div>
    </div>
  );
}
