import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api.js';

const CARDS = [
  { key: 'services', label: 'Services', to: '/admin/services' },
  { key: 'projects', label: 'Projects', to: '/admin/projects' },
  { key: 'testimonials', label: 'Testimonials', to: '/admin/testimonials' },
  { key: 'teamMembers', label: 'Team members', to: '/admin/team' },
  { key: 'inquiries', label: 'Total inquiries', to: '/admin/inquiries' },
  { key: 'unresolvedInquiries', label: 'Open inquiries', to: '/admin/inquiries', highlight: true },
];

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/api/admin/stats').then(setStats).catch((e) => setError(e.message));
  }, []);

  return (
    <div>
      <div className="admin-header">
        <h1>Dashboard</h1>
      </div>
      {error && <p className="form-status error">{error}</p>}
      <div className="stat-grid">
        {CARDS.map((c) => (
          <Link to={c.to} key={c.key} className={`stat-card ${c.highlight ? 'stat-highlight' : ''}`}>
            <div className="stat-value">{stats ? stats[c.key] : '—'}</div>
            <div className="stat-label">{c.label}</div>
          </Link>
        ))}
      </div>
      <p className="admin-hint">
        Manage content from the sidebar. Changes appear on the public site immediately —
        no rebuild or redeploy needed.
      </p>
    </div>
  );
}
