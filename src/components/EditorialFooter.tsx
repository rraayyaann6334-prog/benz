import { Link } from 'react-router-dom';

export function EditorialFooter() {
  return (
    <footer className="site-footer">
      <div className="swiss-container">
        <div className="site-footer-grid">
          <div>
            <p className="site-footer-wordmark">MERCEDES-BENZ — THE ART OF AUTOMOTIVE DESIGN</p>
            <p className="site-footer-note">
              An editorial photography publication and curated design archive examining
              German automotive form, proportion, interior craftsmanship, and historical
              engineering continuity from 1886 to the present.
            </p>
          </div>

          <nav className="site-footer-links" aria-label="Footer navigation">
            <Link to="/">Home</Link>
            <Link to="/amg-experience">The AMG Experience</Link>
            <Link to="/collection">Collection</Link>
            <Link to="/interiors">Inside Mercedes</Link>
            <Link to="/details">Design Details</Link>
            <Link to="/heritage">Heritage</Link>
          </nav>
        </div>

        <div className="site-footer-bottom">
          <span>Curated Editorial Design Archive</span>
          <span>Portfolio Edition · Static Photographic Publication</span>
        </div>
      </div>
    </footer>
  );
}
