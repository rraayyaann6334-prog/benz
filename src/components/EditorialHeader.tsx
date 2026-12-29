import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/amg-experience', label: 'The AMG Experience', end: false },
  { to: '/collection', label: 'Collection', end: false },
  { to: '/interiors', label: 'Inside Mercedes', end: false },
  { to: '/details', label: 'Design Details', end: false },
  { to: '/heritage', label: 'Heritage', end: false },
];

interface EditorialHeaderProps {
  stickyBelowHero?: boolean;
}

export function EditorialHeader({ stickyBelowHero = false }: EditorialHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={`site-header ${stickyBelowHero ? 'site-header--sticky' : ''}`.trim()}>
      <div className="site-header-inner">
        <Link
          to="/"
          className="site-wordmark"
          onClick={() => setMenuOpen(false)}
        >
          MERCEDES-BENZ
        </Link>

        <nav className="site-nav" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `site-nav-link ${isActive ? 'site-nav-link--active' : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          className="site-menu-toggle"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      {menuOpen && (
        <nav className="site-mobile-nav" aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `site-nav-link ${isActive ? 'site-nav-link--active' : ''}`
              }
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
