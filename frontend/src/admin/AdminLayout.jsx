import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { setToken } from '../api.js';

const LINKS = [
  { to: '/admin', label: 'Dashboard', end: true },
  { to: '/admin/services', label: 'Services' },
  { to: '/admin/projects', label: 'Projects' },
  { to: '/admin/testimonials', label: 'Testimonials' },
  { to: '/admin/team', label: 'Team' },
  { to: '/admin/inquiries', label: 'Inquiries' },
  { to: '/admin/settings', label: 'Site settings' },
];

export default function AdminLayout() {
  const navigate = useNavigate();

  function logout() {
    setToken(null);
    navigate('/admin/login');
  }

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-brand">AgencyHub<span className="nav-logo-dot">.</span></div>
        <nav>
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end}>{l.label}</NavLink>
          ))}
        </nav>
        <div className="admin-side-foot">
          <a href="/" target="_blank" rel="noreferrer">View site ↗</a>
          <button onClick={logout}>Sign out</button>
        </div>
      </aside>
      <div className="admin-main">
        <Outlet />
      </div>
    </div>
  );
}
