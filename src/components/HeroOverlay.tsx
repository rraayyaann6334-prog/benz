import { forwardRef, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { EDITORIAL_VEHICLES } from '../data/editorialCollection';
import type { HeroAssetProps } from '../types/hero';

const NAV_ITEMS = ['Vehicles', 'AMG', 'Electric', 'Innovation', 'Brand'] as const;

const NAV_ROUTES: Record<(typeof NAV_ITEMS)[number], string> = {
  Vehicles: '/collection',
  AMG: '/collection/amg-gt',
  Electric: '/details',
  Innovation: '/interiors',
  Brand: '/heritage',
};

type HeroOverlayProps = Omit<HeroAssetProps, 'src'> & {
  isActive?: boolean;
};

export const HeroOverlay = forwardRef<HTMLDivElement, HeroOverlayProps>(
  function HeroOverlay({ isActive = false, className = '', layerRef }, ref) {
    const navigate = useNavigate();
    const [activeNav, setActiveNav] = useState<(typeof NAV_ITEMS)[number]>('AMG');
    const [menuOpen, setMenuOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [specOpen, setSpecOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    const handleNavSelect = (item: (typeof NAV_ITEMS)[number]) => {
      setActiveNav(item);
      setMenuOpen(false);
      navigate(NAV_ROUTES[item]);
    };

    useEffect(() => {
      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          setMenuOpen(false);
          setSearchOpen(false);
          setSpecOpen(false);
        }
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    return (
      <div
        ref={layerRef}
        className={`hero-layer hero-layer--overlay ${isActive ? 'hero-layer--active' : ''} ${className}`.trim()}
      >
        <div ref={ref} className="hero-overlay-inner">
          <header className="hero-nav">
            <div className="hero-brand-lockup">
              <svg
                className="hero-brand-star"
                viewBox="0 0 64 64"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="32"
                  cy="32"
                  r="28.5"
                  stroke="currentColor"
                  strokeWidth="2.2"
                />
                <path
                  d="M32 4.5L36.2 29.2L56.5 46.2L32 35.8L7.5 46.2L27.8 29.2L32 4.5Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                  fill="rgba(255,255,255,0.14)"
                />
                <line
                  x1="32"
                  y1="4.5"
                  x2="32"
                  y2="32"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <line
                  x1="32"
                  y1="32"
                  x2="56.5"
                  y2="46.2"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <line
                  x1="32"
                  y1="32"
                  x2="7.5"
                  y2="46.2"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
              </svg>
              <span className="hero-brand-wordmark">Mercedes-Benz</span>
            </div>

            <nav className="hero-nav-links" aria-label="Primary navigation">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-current={activeNav === item ? 'page' : undefined}
                  className={`hero-nav-link ${activeNav === item ? 'hero-nav-link--active' : ''}`}
                  onClick={() => handleNavSelect(item)}
                >
                  {item}
                </button>
              ))}
            </nav>

            <div className="hero-nav-actions">
              <button
                type="button"
                className="hero-icon-btn"
                aria-label={searchOpen ? 'Close search' : 'Search models'}
                aria-expanded={searchOpen}
                onClick={() => {
                  setSearchOpen((prev) => !prev);
                  setMenuOpen(false);
                }}
              >
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle
                    cx="11"
                    cy="11"
                    r="6.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <line
                    x1="15.8"
                    y1="15.8"
                    x2="20.5"
                    y2="20.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </button>

              <button
                type="button"
                className="hero-icon-btn"
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={menuOpen}
                onClick={() => {
                  setMenuOpen((prev) => !prev);
                  setSearchOpen(false);
                }}
              >
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <line
                    x1="3"
                    y1="7"
                    x2="21"
                    y2="7"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <line
                    x1="3"
                    y1="12"
                    x2="21"
                    y2="12"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <line
                    x1="3"
                    y1="17"
                    x2="21"
                    y2="17"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>
          </header>

          {searchOpen && (
            <form
              className="hero-search-bar"
              role="search"
              onSubmit={(event) => {
                event.preventDefault();
                const q = searchQuery.trim().toLowerCase();
                const match = EDITORIAL_VEHICLES.find((v) =>
                  `${v.name} ${v.generation}`.toLowerCase().includes(q),
                );
                setSearchOpen(false);
                navigate(match ? `/collection/${match.id}` : '/collection');
              }}
            >
              <input
                id="hero-model-search"
                name="modelSearch"
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search Mercedes-AMG models..."
                aria-label="Search Mercedes-AMG models"
                className="hero-search-input"
              />
            </form>
          )}

          {menuOpen && (
            <nav className="hero-drawer-nav" aria-label="Menu">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={`hero-drawer-link ${activeNav === item ? 'hero-drawer-link--active' : ''}`}
                  onClick={() => handleNavSelect(item)}
                >
                  {item}
                </button>
              ))}
            </nav>
          )}

          {specOpen && (
            <aside className="hero-spec-panel" aria-label="AMG GT Specifications">
              <div className="hero-spec-header">
                <span>MERCEDES-AMG GT</span>
                <button
                  type="button"
                  className="hero-spec-close"
                  aria-label="Close specifications"
                  onClick={() => setSpecOpen(false)}
                >
                  ×
                </button>
              </div>
              <dl className="hero-spec-grid">
                <div>
                  <dt>POWERTRAIN</dt>
                  <dd>4.0L V8 Biturbo</dd>
                </div>
                <div>
                  <dt>OUTPUT</dt>
                  <dd>577 hp</dd>
                </div>
                <div>
                  <dt>0–60 MPH</dt>
                  <dd>3.1 s</dd>
                </div>
              </dl>
              <button
                type="button"
                className="hero-spec-showroom-btn"
                onClick={() => {
                  setSpecOpen(false);
                  navigate('/collection/amg-gt');
                }}
              >
                READ AMG GT MONOGRAPH →
              </button>
            </aside>
          )}

          <footer className="hero-footer-bar">
            <div className="hero-pagination" aria-label="Slide 1 of 3">
              <span className="hero-pagination-count">
                <strong>01</strong> / 03
              </span>
              <span className="hero-pagination-bars" aria-hidden="true">
                <span className="hero-pagination-bar hero-pagination-bar--active" />
                <span className="hero-pagination-bar" />
                <span className="hero-pagination-bar" />
              </span>
            </div>

            <button
              type="button"
              className="hero-explore-btn"
              aria-expanded={specOpen}
              onClick={() => setSpecOpen((prev) => !prev)}
            >
              <span>EXPLORE AMG GT</span>
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <line
                  x1="4"
                  y1="12"
                  x2="19"
                  y2="12"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
                <polyline
                  points="14,7 19,12 14,17"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  fill="none"
                />
              </svg>
            </button>
          </footer>
        </div>
      </div>
    );
  },
);
