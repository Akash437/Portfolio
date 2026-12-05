import { useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { site } from '../site';

const links = [
  { to: '/', label: 'Home', end: true, enabled: true },
  { to: '/work', label: 'Work', enabled: site.sections.work },
  { to: '/art', label: '3D Art', enabled: site.sections.art },
  { to: '/playground', label: 'Playground', enabled: site.sections.playground },
  { to: '/about', label: 'About', enabled: site.sections.about },
];

export default function Layout() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="topbar">
        <div className="container nav">
          <Link className="wordmark" to="/" onClick={() => setOpen(false)}>
            {site.name.toUpperCase()}<span>.</span>
          </Link>
          <button
            className="menu-btn"
            aria-expanded={open}
            aria-controls="nav-links"
            onClick={() => setOpen(!open)}
          >
            {open ? 'Close' : 'Menu'}
          </button>
          <nav id="nav-links" className={`navlinks${open ? ' open' : ''}`} aria-label="Primary">
            {links.filter((l) => l.enabled).map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} onClick={() => setOpen(false)}>
                {l.label}
              </NavLink>
            ))}
            {site.sections.contact && (
              <Link
                className="contact-link"
                to="/#contact"
                onClick={() => {
                  setOpen(false);
                  if (pathname === '/') document.getElementById('contact')?.scrollIntoView();
                }}
              >
                Contact ↗
              </Link>
            )}
          </nav>
        </div>
      </header>

      <main id="main">
        <Outlet />
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <div className="socials">
            {site.social.map((s) => (
              <a key={s.label} href={s.url} target="_blank" rel="noreferrer noopener">
                {s.label} ↗
              </a>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
}
