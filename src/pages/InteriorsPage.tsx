import { INTERIOR_STUDIES } from '../data/editorialCollection';

export function InteriorsPage() {
  return (
    <main>
      <section className="page-header-band">
        <div className="swiss-container">
          <p className="swiss-eyebrow">INTERIOR &amp; MATERIAL ARCHIVE</p>
          <h1 className="swiss-title-xl">Inside Mercedes</h1>
          <p className="swiss-lead">
            A close-up study of steering wheels, horological instrument clusters,
            stitched Nappa leather, open-pore wood veneers, metal switchgear, and the
            architectural calm of Mercedes-Benz cabins.
          </p>
        </div>
      </section>

      <section className="editorial-band editorial-band--dark" aria-label="Interior Studies">
        <div className="swiss-container">
          {INTERIOR_STUDIES.map((study) => (
            <article key={study.id} className="interior-study-row">
              <figure className="editorial-figure">
                <img
                  src={study.image.src}
                  alt={study.image.alt}
                  width={study.image.width}
                  height={study.image.height}
                  loading="lazy"
                  decoding="async"
                  className="editorial-figure-img"
                />
                <figcaption className="editorial-figure-caption">
                  <strong>{study.vehicleLabel}</strong>
                  {study.image.caption}
                </figcaption>
              </figure>

              <div>
                <p className="swiss-eyebrow">
                  {study.plateNumber} · {study.focusArea}
                </p>
                <h2 className="swiss-title-lg" style={{ marginBottom: '1rem' }}>
                  {study.title}
                </h2>
                <p className="swiss-body">{study.description}</p>

                <div className="material-tag-list" aria-label="Materials and Finishes">
                  {study.materials.map((material) => (
                    <span key={material} className="material-tag">
                      {material}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
