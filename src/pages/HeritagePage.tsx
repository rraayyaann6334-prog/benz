import { HERITAGE_TIMELINE } from '../data/editorialCollection';

export function HeritagePage() {
  return (
    <main>
      <section className="page-header-band">
        <div className="swiss-container">
          <p className="swiss-eyebrow">CHRONOLOGICAL DESIGN RECORD · 1886–PRESENT</p>
          <h1 className="swiss-title-xl">Heritage &amp; History</h1>
          <p className="swiss-lead">
            Verified milestones in Mercedes-Benz engineering, passenger safety, and timeless
            proportion—from Karl Benz’s Patent-Motorwagen through Bruno Sacco’s modernism
            into Affalterbach’s grand tourers.
          </p>
        </div>
      </section>

      <section className="editorial-band editorial-band--white" aria-label="Historical Chronology">
        <div className="swiss-container">
          {HERITAGE_TIMELINE.map((entry) => (
            <article key={entry.year} className="heritage-entry">
              <div>
                <div className="heritage-year">{entry.year}</div>
                <p className="heritage-chassis">{entry.chassis}</p>
              </div>

              <div>
                <h2 className="swiss-title-md" style={{ marginBottom: '0.65rem' }}>
                  {entry.model}
                </h2>
                <p className="swiss-body" style={{ color: '#191919', marginBottom: '0.85rem' }}>
                  {entry.headline}
                </p>
                <p className="swiss-body">{entry.description}</p>
                <p className="heritage-significance">
                  <strong>Design significance:</strong> {entry.significance}
                </p>
              </div>

              <figure className="editorial-figure">
                <img
                  src={entry.image.src}
                  alt={entry.image.alt}
                  width={entry.image.width}
                  height={entry.image.height}
                  loading="lazy"
                  decoding="async"
                  className="editorial-figure-img"
                />
                <figcaption className="editorial-figure-caption">
                  {entry.image.caption}
                </figcaption>
              </figure>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
