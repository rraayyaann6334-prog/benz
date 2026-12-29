import { Link, useParams } from 'react-router-dom';
import {
  EDITORIAL_VEHICLES,
  getEditorialVehicleById,
} from '../data/editorialCollection';

export function VehicleStudyPage() {
  const { id } = useParams<{ id: string }>();
  const vehicle = getEditorialVehicleById(id);

  if (!vehicle) {
    return (
      <main className="page-header-band">
        <div className="swiss-container">
          <p className="swiss-eyebrow">ARCHIVE NOTICE</p>
          <h1 className="swiss-title-lg">Vehicle Monograph Not Found</h1>
          <p className="swiss-lead" style={{ marginTop: '1rem', marginBottom: '2rem' }}>
            The requested vehicle identifier does not appear in the curated photographic archive.
          </p>
          <Link to="/collection" className="swiss-text-link">
            Return to Collection →
          </Link>
        </div>
      </main>
    );
  }

  const related = EDITORIAL_VEHICLES.filter((item) =>
    vehicle.relatedIds.includes(item.id),
  );
  const isLandscapeHero = vehicle.heroImage.aspect === 'landscape';

  return (
    <main>
      {/* 1. Hero & Editorial Introduction */}
      <section className="page-header-band" aria-label={vehicle.name}>
        <div className="swiss-container">
          <nav className="breadcrumb-bar" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/collection">Collection</Link>
            <span>/</span>
            <span>{vehicle.name}</span>
          </nav>

          <div
            className={`study-hero-grid ${isLandscapeHero ? 'study-hero-grid--landscape' : ''}`}
          >
            <div>
              <p className="swiss-eyebrow">
                {vehicle.era === 'modern' ? 'MODERN ICON' : 'VINTAGE ICON'} ·{' '}
                {vehicle.generation}
              </p>
              <h1 className="swiss-title-xl">{vehicle.name}</h1>

              <div className="study-meta-list">
                <span>Model Year: {vehicle.modelYear}</span>
                <span>Series: {vehicle.generation}</span>
              </div>

              <p className="swiss-lead" style={{ marginBottom: '2rem' }}>
                {vehicle.shortDescription}
              </p>
            </div>

            <figure className="study-hero-photo-frame">
              <img
                src={vehicle.heroImage.src}
                alt={vehicle.heroImage.alt}
                width={vehicle.heroImage.width}
                height={vehicle.heroImage.height}
              />
              <figcaption className="editorial-caption-bar">
                <span>{vehicle.heroImage.caption}</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 2. History, Exterior Design & Interior Craftsmanship */}
      <section className="editorial-band editorial-band--white" aria-label="Design Essays">
        <div className="swiss-container">
          <div className="study-editorial-columns">
            <article className="study-column">
              <h2>Vehicle History</h2>
              <p className="swiss-body">{vehicle.history}</p>
            </article>

            <article className="study-column">
              <h2>Exterior Design Details</h2>
              <p className="swiss-body">{vehicle.exteriorDesign}</p>
            </article>

            <article className="study-column">
              <h2>Interior &amp; Craftsmanship</h2>
              <p className="swiss-body">{vehicle.interiorCraftsmanship}</p>
            </article>
          </div>
        </div>
      </section>

      {/* 3. Verified Technical Specifications & Interior Photograph */}
      <section className="editorial-band" aria-label="Specifications and Cabin">
        <div className="swiss-container">
          <div className="study-specs-layout">
            <div>
              <p className="swiss-eyebrow">VERIFIED RECORD</p>
              <h2 className="swiss-title-md" style={{ marginBottom: '1.25rem' }}>
                Technical Specifications
              </h2>
              <table className="study-spec-table">
                <tbody>
                  {vehicle.specs.map((spec) => (
                    <tr key={spec.label}>
                      <th scope="row">{spec.label}</th>
                      <td>{spec.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {vehicle.interiorImage ? (
              <figure className="editorial-figure">
                <img
                  src={vehicle.interiorImage.src}
                  alt={vehicle.interiorImage.alt}
                  width={vehicle.interiorImage.width}
                  height={vehicle.interiorImage.height}
                  loading="lazy"
                  decoding="async"
                  className="editorial-figure-img"
                />
                <figcaption className="editorial-figure-caption">
                  <strong>Interior Craftsmanship</strong>
                  {vehicle.interiorImage.caption}
                </figcaption>
              </figure>
            ) : (
              <div className="editorial-figure" style={{ padding: '2rem' }}>
                <p className="swiss-eyebrow">CRAFTSMANSHIP ARCHIVE</p>
                <p className="swiss-body" style={{ marginBottom: '1.5rem' }}>
                  Examine steering wheel geometry, horological gauges, Nappa hides, and
                  metal switchgear across dedicated interior studies in Inside Mercedes.
                </p>
                <Link to="/interiors" className="swiss-text-link">
                  Visit Inside Mercedes →
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. Additional Static Photographs */}
      {vehicle.additionalImages.length > 0 && (
        <section className="editorial-band editorial-band--white" aria-label="Additional Photographs">
          <div className="swiss-container">
            <p className="swiss-eyebrow">SUPPLEMENTARY PLATES</p>
            <h2 className="swiss-title-md" style={{ marginBottom: '2rem' }}>
              Additional Perspectives
            </h2>

            <div className="study-gallery-grid">
              {vehicle.additionalImages.map((img) => (
                <figure key={img.src} className="editorial-figure">
                  <img
                    src={img.src}
                    alt={img.alt}
                    width={img.width}
                    height={img.height}
                    loading="lazy"
                    decoding="async"
                    className="editorial-figure-img"
                  />
                  <figcaption className="editorial-figure-caption">{img.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. Related Vehicles */}
      {related.length > 0 && (
        <section className="editorial-band" aria-label="Related Monographs">
          <div className="swiss-container">
            <div className="collection-group-header">
              <div>
                <p className="swiss-eyebrow">FURTHER READING</p>
                <h2 className="swiss-title-md">Related Vehicles in the Archive</h2>
              </div>
              <Link to="/collection" className="swiss-text-link">
                All Vehicles →
              </Link>
            </div>

            <div className="collection-plates-grid">
              {related.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/collection/${rel.id}`}
                  className="vehicle-plate"
                >
                  <div
                    className={`vehicle-plate-media ${
                      rel.heroImage.aspect === 'portrait'
                        ? 'vehicle-plate-media--portrait'
                        : 'vehicle-plate-media--landscape'
                    }`}
                  >
                    <img
                      src={rel.heroImage.src}
                      alt={rel.heroImage.alt}
                      width={rel.heroImage.width}
                      height={rel.heroImage.height}
                      loading="lazy"
                      decoding="async"
                      className="vehicle-plate-img"
                    />
                  </div>
                  <div className="vehicle-plate-body">
                    <div className="vehicle-plate-meta">
                      <span>{rel.generation}</span>
                      <span>{rel.modelYear}</span>
                    </div>
                    <h3 className="vehicle-plate-title">{rel.name}</h3>
                    <span className="vehicle-plate-cta">Open Monograph →</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
