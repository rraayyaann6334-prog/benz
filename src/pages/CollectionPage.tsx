import { Link, useSearchParams } from 'react-router-dom';
import { EDITORIAL_VEHICLES } from '../data/editorialCollection';
import type { EditorialVehicle } from '../types/editorial';

function VehicleEditorialPlate({ vehicle }: { vehicle: EditorialVehicle }) {
  const aspectClass =
    vehicle.heroImage.aspect === 'portrait'
      ? 'vehicle-plate-media--portrait'
      : 'vehicle-plate-media--landscape';

  return (
    <Link to={`/collection/${vehicle.id}`} className="vehicle-plate">
      <div className={`vehicle-plate-media ${aspectClass}`}>
        <img
          src={vehicle.heroImage.src}
          alt={vehicle.heroImage.alt}
          width={vehicle.heroImage.width}
          height={vehicle.heroImage.height}
          loading="lazy"
          decoding="async"
          style={
            vehicle.heroImage.objectPosition
              ? { objectPosition: vehicle.heroImage.objectPosition }
              : undefined
          }
          className="vehicle-plate-img"
        />
      </div>

      <div className="vehicle-plate-body">
        <div className="vehicle-plate-meta">
          <span>{vehicle.generation}</span>
          <span>{vehicle.modelYear}</span>
        </div>
        <h3 className="vehicle-plate-title">{vehicle.name}</h3>
        <p className="vehicle-plate-desc">{vehicle.shortDescription}</p>
        <span className="vehicle-plate-cta">Read Vehicle Study →</span>
      </div>
    </Link>
  );
}

export function CollectionPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const eraParam = searchParams.get('era');
  const activeEra = eraParam === 'modern' || eraParam === 'vintage' ? eraParam : 'all';

  const modernIcons = EDITORIAL_VEHICLES.filter((v) => v.era === 'modern');
  const vintageIcons = EDITORIAL_VEHICLES.filter((v) => v.era === 'vintage');

  const selectEra = (era: 'all' | 'modern' | 'vintage') => {
    if (era === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ era });
    }
  };

  return (
    <main>
      <section className="page-header-band">
        <div className="swiss-container">
          <p className="swiss-eyebrow">CURATED ARCHIVE · {EDITORIAL_VEHICLES.length} MONOGRAPHS</p>
          <h1 className="swiss-title-xl">The Collection</h1>
          <p className="swiss-lead">
            Modern performance sculptures and historic Mercedes-Benz milestones documented
            through verified studio, alpine, and architectural photography.
          </p>

          <div className="era-filter-row" role="tablist" aria-label="Collection Era Filter">
            <button
              type="button"
              role="tab"
              aria-selected={activeEra === 'all'}
              className={`era-filter-btn ${activeEra === 'all' ? 'era-filter-btn--active' : ''}`}
              onClick={() => selectEra('all')}
            >
              All Plates ({EDITORIAL_VEHICLES.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeEra === 'modern'}
              className={`era-filter-btn ${activeEra === 'modern' ? 'era-filter-btn--active' : ''}`}
              onClick={() => selectEra('modern')}
            >
              Modern Icons ({modernIcons.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeEra === 'vintage'}
              className={`era-filter-btn ${activeEra === 'vintage' ? 'era-filter-btn--active' : ''}`}
              onClick={() => selectEra('vintage')}
            >
              Vintage Icons ({vintageIcons.length})
            </button>
          </div>
        </div>
      </section>

      {(activeEra === 'all' || activeEra === 'modern') && (
        <section className="collection-group collection-group--white" aria-label="Modern Icons">
          <div className="swiss-container">
            <div className="collection-group-header">
              <div>
                <p className="swiss-eyebrow">SECTION A</p>
                <h2 className="swiss-title-lg">Modern Icons</h2>
              </div>
              <span className="swiss-body">{modernIcons.length} Verified Studies</span>
            </div>

            <div className="collection-plates-grid">
              {modernIcons.map((vehicle) => (
                <VehicleEditorialPlate key={vehicle.id} vehicle={vehicle} />
              ))}
            </div>
          </div>
        </section>
      )}

      {(activeEra === 'all' || activeEra === 'vintage') && (
        <section className="collection-group" aria-label="Vintage Icons">
          <div className="swiss-container">
            <div className="collection-group-header">
              <div>
                <p className="swiss-eyebrow">SECTION B</p>
                <h2 className="swiss-title-lg">Vintage Icons</h2>
              </div>
              <span className="swiss-body">{vintageIcons.length} Verified Studies</span>
            </div>

            <div className="collection-plates-grid">
              {vintageIcons.map((vehicle) => (
                <VehicleEditorialPlate key={vehicle.id} vehicle={vehicle} />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
