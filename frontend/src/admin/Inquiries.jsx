import { useCallback, useEffect, useState } from 'react';
import { api } from '../api.js';

export default function Inquiries() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState('');
  const [open, setOpen] = useState(null);

  const load = useCallback(() => {
    api.get('/api/admin/inquiries').then(setItems).catch((e) => setError(e.message));
  }, []);

  useEffect(load, [load]);

  async function toggle(item) {
    try {
      await api.patch(`/api/admin/inquiries/${item.id}/resolve`);
      load();
    } catch (e) { setError(e.message); }
  }

  async function remove(item) {
    if (!window.confirm(`Delete inquiry from ${item.name}?`)) return;
    try {
      await api.delete(`/api/admin/inquiries/${item.id}`);
      setOpen(null);
      load();
    } catch (e) { setError(e.message); }
  }

  return (
    <div>
      <div className="admin-header"><h1>Inquiries</h1></div>
      {error && <p className="form-status error">{error}</p>}
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Status</th><th>Name</th><th>Email</th><th>Subject</th><th>Received</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {items.map((i) => (
              <tr key={i.id} className={i.resolved ? 'row-muted' : ''}>
                <td>{i.resolved ? 'Resolved' : <strong>Open</strong>}</td>
                <td>{i.name}</td>
                <td><a href={`mailto:${i.email}`}>{i.email}</a></td>
                <td>{i.subject || '—'}</td>
                <td>{new Date(i.createdAt).toLocaleString()}</td>
                <td className="row-actions">
                  <button onClick={() => setOpen(i)}>View</button>
                  <button onClick={() => toggle(i)}>{i.resolved ? 'Reopen' : 'Resolve'}</button>
                  <button className="danger" onClick={() => remove(i)}>Delete</button>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr><td colSpan={6} className="empty-note">No inquiries yet. They'll appear here when someone uses the contact form.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {open && (
        <div className="modal-backdrop" onClick={() => setOpen(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Inquiry from {open.name}</h2>
            <p><strong>Email:</strong> <a href={`mailto:${open.email}`}>{open.email}</a></p>
            {open.phone && <p><strong>Phone:</strong> {open.phone}</p>}
            {open.subject && <p><strong>Subject:</strong> {open.subject}</p>}
            <p><strong>Received:</strong> {new Date(open.createdAt).toLocaleString()}</p>
            <p className="inquiry-message">{open.message}</p>
            <div className="modal-actions">
              <button className="btn btn-ghost" onClick={() => setOpen(null)}>Close</button>
              <a className="btn btn-primary" href={`mailto:${open.email}?subject=Re: ${encodeURIComponent(open.subject || 'Your inquiry')}`}>Reply by email</a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
