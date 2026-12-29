import { Link } from 'react-router-dom';
import { EditorialHeader } from '../components/EditorialHeader';
import { HeroStage } from '../components/HeroStage';

export function HomePage() {
  return (
    <main>
      {/* SECTION 01 — RESTORED ORIGINAL CINEMATIC HERO */}
      <div className="home-hero-shell">
        <HeroStage />
      </div>

      {/* STATIC SWISS NAVIGATION BAR BELOW HERO */}
      <EditorialHeader stickyBelowHero />

      {/* SECTION 02 — SWISS EDITORIAL OPENING CHAPTER */}
      <section className="home-hero" aria-label="The Art of Automotive Excellence">
        <div className="swiss-container">
          <div className="home-hero-copy">
            <p className="swiss-eyebrow">DESIGN ARCHIVE · PRIVATE COLLECTION · NO. 01</p>
            <h1 className="swiss-title-xl">THE ART OF AUTOMOTIVE EXCELLENCE.</h1>
            <p className="swiss-lead">
              A study of design, engineering and timeless craftsmanship.
            </p>
            <div style={{ marginTop: '2rem', display: 'flex', flexWrap: 'wrap', gap: '1.75rem' }}>
              <Link to="/collection" className="swiss-text-link">
                Browse The Collection →
              </Link>
              <Link to="/interiors" className="swiss-text-link">
                Inside Mercedes →
              </Link>
              <Link to="/heritage" className="swiss-text-link">
                Heritage &amp; History →
              </Link>
            </div>
          </div>

          <figure className="home-hero-frame">
            <img
              src="/assets/editorial/mercedes-190sl-hero-bw.jpg"
              alt="Black-and-white vintage Mercedes-Benz 190 SL Roadster front three-quarter portrait"
              width={735}
              height={490}
              className="home-hero-photo"
            />
            <figcaption className="editorial-caption-bar">
              <span>
                <strong>Mercedes-Benz 190 SL Roadster (W121)</strong> — Monochrome chrome geometry and timeless open-top proportion
              </span>
              <Link to="/collection/190-sl-roadster" className="swiss-text-link">
                Read Vehicle Monograph →
              </Link>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* SECTION 03 — MODERN PERFORMANCE */}
      <section
        id="modern-performance"
        className="editorial-band editorial-band--white"
        aria-label="Modern Performance"
      >
        <div className="swiss-container">
          <div className="chapter-head">
            <div>
              <p className="swiss-eyebrow">CHAPTER 01 · MODERN PERFORMANCE</p>
              <h2 className="swiss-title-lg">Sculpture Shaped by Velocity</h2>
            </div>
            <div className="chapter-head-meta">
              <p className="swiss-body">
                From the exposed carbon aerodynamic planes of the AMG GT Black Series and
                Formula 1-derived AMG ONE to the unyielding geometry of the G 63, modern
                Affalterbach form follows mechanical purpose without ornament.
              </p>
              <Link to="/collection?era=modern" className="swiss-text-link">
                Explore Modern Icons →
              </Link>
            </div>
          </div>

          <div className="asymmetric-spread">
            <figure className="editorial-figure">
              <img
                src="/assets/editorial/mercedes-gt-black-series-portrait.jpg"
                alt="Mercedes-AMG GT Black Series in matte grey studio illumination"
                width={736}
                height={1308}
                loading="lazy"
                decoding="async"
                className="editorial-figure-img"
              />
              <figcaption className="editorial-figure-caption">
                <strong>Mercedes-AMG GT Black Series (C190)</strong>
                Exposed carbon splitter, hood extraction louvres, and dual-plane wing in matte grey studio light.
              </figcaption>
            </figure>

            <div className="paired-stack">
              <figure className="editorial-figure">
                <img
                  src="/assets/editorial/mercedes-amg-g63-black.jpg"
                  alt="Black Mercedes-AMG G 63 in concrete bay 82"
                  width={736}
                  height={920}
                  loading="lazy"
                  decoding="async"
                  className="editorial-figure-img"
                />
                <figcaption className="editorial-figure-caption">
                  <strong>Mercedes-AMG G-Class (W463A)</strong>
                  Monolithic flat glazing, proud indicator lamps, and vertical grille slats in bay 82.
                </figcaption>
              </figure>

              <figure className="editorial-figure">
                <img
                  src="/assets/amg/amg-one-hero.jpg"
                  alt="Mercedes-AMG ONE hypercar with butterfly doors open"
                  width={1920}
                  height={1281}
                  loading="lazy"
                  decoding="async"
                  className="editorial-figure-img"
                />
                <figcaption className="editorial-figure-caption">
                  <strong>Mercedes-AMG ONE (C298)</strong>
                  Formula 1-derived carbon monocoque engineered around active Venturi airflow.
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04 — VINTAGE HERITAGE */}
      <section
        id="vintage-heritage"
        className="editorial-band"
        aria-label="Vintage Heritage"
      >
        <div className="swiss-container">
          <div className="chapter-head">
            <div>
              <p className="swiss-eyebrow">CHAPTER 02 · VINTAGE HERITAGE</p>
              <h2 className="swiss-title-lg">Enduring Line &amp; Poise</h2>
            </div>
            <div className="chapter-head-meta">
              <p className="swiss-body">
                Post-war tubular spaceframes and restraint under Bruno Sacco forged a
                design language impervious to fashion—spanning the 1954 300 SL Gullwing,
                the boulevard poise of the 190 SL, and the neoclassical gravity of the W126 S-Class.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem' }}>
                <Link to="/collection?era=vintage" className="swiss-text-link">
                  View Vintage Icons →
                </Link>
                <Link to="/heritage" className="swiss-text-link">
                  Historical Chronology →
                </Link>
              </div>
            </div>
          </div>

          <div className="asymmetric-spread asymmetric-spread--reverse">
            <div className="paired-stack">
              <figure className="editorial-figure">
                <img
                  src="/assets/editorial/mercedes-300sl-gullwing-pass.jpg"
                  alt="Mercedes-Benz 300 SL Gullwing driven in alpine pass motion"
                  width={736}
                  height={892}
                  loading="lazy"
                  decoding="async"
                  className="editorial-figure-img"
                />
                <figcaption className="editorial-figure-caption">
                  <strong>Mercedes-Benz 300 SL Gullwing (W198 I · 1954)</strong>
                  Signature hood powerdomes, lateral gills, and single horizontal grille star.
                </figcaption>
              </figure>

              <figure className="editorial-figure">
                <img
                  src="/assets/editorial/mercedes-w126-sclass.jpg"
                  alt="Monochrome profile of classic W126 Mercedes-Benz S-Class before neoclassical columns"
                  width={502}
                  height={757}
                  loading="lazy"
                  decoding="async"
                  className="editorial-figure-img"
                />
                <figcaption className="editorial-figure-caption">
                  <strong>Mercedes-Benz S-Class (W126 · 1979)</strong>
                  Bruno Sacco’s uncluttered horizontal cadence against classical stonework.
                </figcaption>
              </figure>
            </div>

            <figure className="editorial-figure">
              <img
                src="/assets/editorial/mercedes-190sl-roadster.jpg"
                alt="Black Mercedes-Benz 190 SL Roadster with dark green soft top and whitewall tires"
                width={1125}
                height={2000}
                loading="lazy"
                decoding="async"
                className="editorial-figure-img"
              />
              <figcaption className="editorial-figure-caption">
                <strong>Mercedes-Benz 190 SL Roadster (W121 B II · 1955)</strong>
                Black lacquer coachwork, tailored green canvas top, and whitewall touring posture.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* SECTION 05 — INTERIOR CRAFTSMANSHIP (DARK ANCHOR BAND) */}
      <section
        id="interior-craftsmanship"
        className="editorial-band editorial-band--dark"
        aria-label="Interior Craftsmanship"
      >
        <div className="swiss-container">
          <div className="chapter-head">
            <div>
              <p className="swiss-eyebrow">CHAPTER 03 · INSIDE MERCEDES</p>
              <h2 className="swiss-title-lg">Interior Architecture &amp; Craftsmanship</h2>
            </div>
            <div className="chapter-head-meta">
              <p className="swiss-body">
                Where hand rests on steering wheel, steel horology meets perforated leather
                and warm walnut grain. Every cabin reveals the tactile discipline of its era.
              </p>
              <Link to="/interiors" className="swiss-text-link">
                Explore Inside Mercedes →
              </Link>
            </div>
          </div>

          <div className="asymmetric-spread">
            <figure className="editorial-figure">
              <img
                src="/assets/editorial/mercedes-300sl-interior.jpg"
                alt="Overhead black-and-white photograph of 300 SL Roadster interior, ivory steering wheel, and chrome horn ring"
                width={1200}
                height={1434}
                loading="lazy"
                decoding="async"
                className="editorial-figure-img"
              />
              <figcaption className="editorial-figure-caption">
                <strong>300 SL Roadster Cockpit (W198 II · 1957)</strong>
                Ivory steering rim, chrome horn ring, vertical VDO instruments, and glovebox script.
              </figcaption>
            </figure>

            <div className="paired-stack">
              <figure className="editorial-figure">
                <img
                  src="/assets/images/amg-gt-int.jpg"
                  alt="Mercedes-AMG GT stitched black leather cockpit and rising center console"
                  width={1280}
                  height={960}
                  loading="lazy"
                  decoding="async"
                  className="editorial-figure-img"
                />
                <figcaption className="editorial-figure-caption">
                  <strong>Mercedes-AMG GT Cabin</strong>
                  Sculpted Nappa upholstery, low hip point, and tactile metallic rotary controls.
                </figcaption>
              </figure>

              <figure className="editorial-figure">
                <img
                  src="/assets/images/sclass-int.jpg"
                  alt="Mercedes-Benz S-Class interior wood veneer and stitched leather cabin"
                  width={1280}
                  height={960}
                  loading="lazy"
                  decoding="async"
                  className="editorial-figure-img"
                />
                <figcaption className="editorial-figure-caption">
                  <strong>Mercedes-Benz S-Class Interior</strong>
                  Open-pore wood trim and tranquil surface continuity across the instrument cowl.
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 06 — DESIGN DETAILS */}
      <section
        id="design-details"
        className="editorial-band editorial-band--white"
        aria-label="Design Details"
      >
        <div className="swiss-container">
          <div className="chapter-head">
            <div>
              <p className="swiss-eyebrow">CHAPTER 04 · DESIGN DETAILS</p>
              <h2 className="swiss-title-lg">Emblems, Grilles &amp; Light</h2>
            </div>
            <div className="chapter-head-meta">
              <p className="swiss-body">
                Across seventy years of coachwork, a standing three-pointed hood ornament,
                vertical twin headlamps, and the Panamericana grille lattice anchor brand identity
                without superfluous styling tricks.
              </p>
              <Link to="/details" className="swiss-text-link">
                Study Design Details →
              </Link>
            </div>
          </div>

          <div className="asymmetric-spread asymmetric-spread--reverse">
            <figure className="editorial-figure">
              <img
                src="/assets/editorial/mercedes-amg-front-studio.jpg"
                alt="Modern white Mercedes-AMG front-end studio portrait showing vertical grille bars and hood powerdomes"
                width={1080}
                height={1920}
                loading="lazy"
                decoding="async"
                className="editorial-figure-img"
              />
              <figcaption className="editorial-figure-caption">
                <strong>Modern Front-End Architecture</strong>
                Vertical Panamericana louvers, twin hood powerdomes, and focused LED optics against matte black.
              </figcaption>
            </figure>

            <figure className="editorial-figure">
              <img
                src="/assets/editorial/mercedes-classic-hall.jpg"
                alt="Row of vintage Mercedes-Benz W108 and W111 saloons in monochrome hall showing stacked headlamps and upright star"
                width={736}
                height={1308}
                loading="lazy"
                decoding="async"
                className="editorial-figure-img"
              />
              <figcaption className="editorial-figure-caption">
                <strong>Classic Showroom Lineup (W108 / W111)</strong>
                Upright radiator chrome, stacked glass headlamps, and the spring-mounted three-pointed star.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
    </main>
  );
}
