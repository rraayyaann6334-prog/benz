import { DESIGN_DETAILS } from '../data/editorialCollection';

export function DetailsPage() {
  return (
    <main>
      <section className="page-header-band">
        <div className="swiss-container">
          <p className="swiss-eyebrow">VISUAL FORM &amp; DETAIL ARCHIVE</p>
          <h1 className="swiss-title-xl">Design Details</h1>
          <p className="swiss-lead">
            The enduring grammar of Mercedes-Benz industrial design: the three-pointed star,
            stacked headlamps and LED optical blades, Panamericana grilles, chrome brightwork,
            sculpted body lines, and modern carbon aero.
          </p>
        </div>
      </section>

      <section className="editorial-band" aria-label="Detail Photography Plates">
        <div className="swiss-container">
          <div className="details-grid">
            {DESIGN_DETAILS.map((detail) => (
              <article key={detail.id} className="detail-card">
                <figure className="editorial-figure" style={{ border: 0 }}>
                  <img
                    src={detail.image.src}
                    alt={detail.image.alt}
                    width={detail.image.width}
                    height={detail.image.height}
                    loading="lazy"
                    decoding="async"
                    className="editorial-figure-img"
                  />
                  <figcaption className="editorial-figure-caption">
                    {detail.image.caption}
                  </figcaption>
                </figure>

                <div className="detail-card-body">
                  <p className="swiss-eyebrow">
                    {detail.plateNumber} · {detail.category}
                  </p>
                  <h2>{detail.title}</h2>
                  <p className="swiss-body">{detail.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
