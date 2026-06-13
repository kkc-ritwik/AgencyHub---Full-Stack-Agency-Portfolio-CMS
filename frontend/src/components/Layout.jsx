import { createContext, useContext, useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { api } from '../api.js';

const SiteContext = createContext({});
export const useSite = () => useContext(SiteContext);

const NAV = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/portfolio', label: 'Work' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Layout() {
  const [settings, setSettings] = useState({});
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    api.get('/api/public/settings').then(setSettings).catch(() => {});
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const siteName = settings.siteName || 'AgencyHub';

  return (
    <SiteContext.Provider value={settings}>
      <header className="nav">
        <div className="container nav-inner">
          <Link to="/" className="nav-logo">
            {siteName}<span className="nav-logo-dot">.</span>
          </Link>
          <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
            {NAV.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.to === '/'}>
                {item.label}
              </NavLink>
            ))}
            <Link to="/contact" className="btn btn-primary nav-cta">Start a project</Link>
          </nav>
          <button
            className="nav-toggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <div className="footer-logo">{siteName}<span className="nav-logo-dot">.</span></div>
            <p className="footer-tag">{settings.tagline}</p>
          </div>
          <div>
            <div className="footer-head">Pages</div>
            {NAV.map((item) => (
              <Link key={item.to} to={item.to} className="footer-link">{item.label}</Link>
            ))}
          </div>
          <div>
            <div className="footer-head">Contact</div>
            {settings.email && <a className="footer-link" href={`mailto:${settings.email}`}>{settings.email}</a>}
            {settings.phone && <a className="footer-link" href={`tel:${settings.phone}`}>{settings.phone}</a>}
            {settings.address && <span className="footer-link">{settings.address}</span>}
          </div>
          <div>
            <div className="footer-head">Follow</div>
            {settings.instagram && <a className="footer-link" href={settings.instagram} target="_blank" rel="noreferrer">Instagram</a>}
            {settings.linkedin && <a className="footer-link" href={settings.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} {siteName}. All rights reserved.</span>
          <Link to="/admin" className="footer-admin">Admin</Link>
        </div>
      </footer>
    </SiteContext.Provider>
  );
}
