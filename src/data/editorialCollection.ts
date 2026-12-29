import type {
  DetailStudy,
  EditorialVehicle,
  HeritageMilestone,
  InteriorStudy,
} from '../types/editorial';

export const EDITORIAL_VEHICLES: EditorialVehicle[] = [
  // =========================================================================
  // MODERN ICONS
  // =========================================================================
  {
    id: 'amg-gt',
    name: 'Mercedes-AMG GT',
    era: 'modern',
    generation: 'C190 / C192',
    modelYear: '2014–Present',
    shortDescription:
      'Long-bonnet front-mid-engine grand tourer pairing classic rear-set cabin proportions with handcrafted twin-turbocharged V8 architecture.',
    history:
      'Introduced in 2014 as the second sports car developed entirely in-house by Mercedes-AMG after the SLS AMG, the GT evolved from the transaxle C190 coupe into the second-generation C192 with an aluminum-magnesium-steel composite spaceframe and standard 4MATIC+ all-wheel traction.',
    exteriorDesign:
      'Defined by a stretched bonnet housing the dry-sump or hot-V eight-cylinder engine behind the front axle, vertical-slat Panamericana radiator grille, sculptural flank tension without crease clutter, and fastback rear glazing.',
    interiorCraftsmanship:
      'Driver-oriented center console with V8-layout switchgear or portrait digital interface, sculpted Nappa leather bolsters, Nappa-trimmed steering wheel rim, and machined aluminum turbine vents.',
    heroImage: {
      src: '/assets/images/amg-side.jpg',
      alt: 'Mercedes-AMG GT coupe lateral silhouette with stretched front bonnet',
      caption: 'Mercedes-AMG GT — Classical front-mid-engine profile and cab-rearward proportions',
      aspect: 'landscape',
      width: 1920,
      height: 1080,
    },
    interiorImage: {
      src: '/assets/images/amg-gt-int.jpg',
      alt: 'Mercedes-AMG GT interior cabin, steering wheel, and center console',
      caption: 'AMG GT driver-focused cabin — stitched leather, aluminum rotary controls, and low seating position',
      aspect: 'landscape',
      width: 1280,
      height: 960,
    },
    additionalImages: [
      {
        src: '/assets/images/amg-front.jpg',
        alt: 'Mercedes-AMG GT straight-on front fascia and Panamericana grille',
        caption: 'Front elevation — low nose, wide track stance, and vertical grille louvers',
        aspect: 'landscape',
        width: 1920,
        height: 1080,
      },
      {
        src: '/assets/images/amg-rear.jpg',
        alt: 'Mercedes-AMG GT rear haunches and quad exhaust diffuser',
        caption: 'Rear haunches — muscular fender width over the driven axle',
        aspect: 'landscape',
        width: 1920,
        height: 1080,
      },
      {
        src: '/assets/images/amg-grille.jpg',
        alt: 'Close-up of Mercedes-AMG vertical Panamericana radiator grille slats',
        caption: 'Radiator intake study — vertical chrome bars framing the central star',
        aspect: 'landscape',
        width: 1920,
        height: 1080,
      },
    ],
    specs: [
      { label: 'Engine Architecture', value: '4.0L V8 Biturbo (Handcrafted in Affalterbach)' },
      { label: 'Peak Output (GT 63 C192)', value: '585 PS (577 hp / 430 kW)' },
      { label: 'Peak Torque (GT 63 C192)', value: '800 Nm (2,500–4,500 rpm)' },
      { label: 'Transmission', value: 'AMG SPEEDSHIFT MCT 9G (Wet-Clutch)' },
      { label: 'Acceleration (0–100 km/h)', value: '3.2 seconds (GT 63)' },
      { label: 'Top Speed', value: '315 km/h (196 mph)' },
    ],
    relatedIds: ['amg-gt-black-series', 'sls-amg', 'amg-sl'],
  },
  {
    id: 'amg-gt-black-series',
    name: 'Mercedes-AMG GT Black Series',
    era: 'modern',
    generation: 'C190',
    modelYear: '2021',
    shortDescription:
      'Flat-plane crankshaft V8 circuit special derived directly from GT3 aerodynamics, featuring active carbon splitters and a dual-plane rear wing.',
    history:
      'Reviving the Black Series lineage in 2021, Affalterbach engineers re-engineered the M178 V8 with a flat-plane crankshaft (`M178 LS2`) and transferred wind-tunnel geometry from Mercedes-AMG GT3 customer racing cars directly to homologated road bodywork.',
    exteriorDesign:
      'Vented exposed carbon-fiber hood extractors channel radiator heat around the cockpit toward the roof, while front wheel-arch louvers, side sills with flics, and a manually adjustable double carbon rear wing generate over 400 kg of downforce at 250 km/h.',
    interiorCraftsmanship:
      'Lightweight DINAMICA microfiber and contrasting stitch bucket seating, door pull loops replacing conventional handles, and matte carbon interior structural trim.',
    heroImage: {
      src: '/assets/editorial/mercedes-gt-black-series-portrait.jpg',
      alt: 'Mercedes-AMG GT Black Series in matte grey studio light with exposed carbon aero elements',
      caption: 'Mercedes-AMG GT Black Series — matte studio study highlighting exposed carbon aero and double rear wing',
      aspect: 'portrait',
      width: 736,
      height: 1308,
    },
    additionalImages: [
      {
        src: '/assets/amg/amg-gt-bs-ext.jpg',
        alt: 'Mercedes-AMG GT Black Series exterior three-quarter view',
        caption: 'Front splitter extension and wide carbon-fiber fender louvered extractors',
        aspect: 'landscape',
        width: 1920,
        height: 1053,
      },
      {
        src: '/assets/amg/amg-gt-bs-alt.jpg',
        alt: 'Mercedes-AMG GT Black Series rear wing and profile view',
        caption: 'Dual-plane carbon-fiber rear wing with active upper flap',
        aspect: 'landscape',
        width: 1920,
        height: 1278,
      },
    ],
    specs: [
      { label: 'Engine Architecture', value: '4.0L Flat-Plane V8 Biturbo (M178 LS2)' },
      { label: 'Peak Output', value: '730 PS (720 hp / 537 kW)' },
      { label: 'Peak Torque', value: '800 Nm (2,000–6,000 rpm)' },
      { label: 'Acceleration (0–100 km/h)', value: '3.2 seconds' },
      { label: 'Top Speed', value: '325 km/h (202 mph)' },
      { label: 'Aerodynamic Downforce', value: '>400 kg at 250 km/h' },
    ],
    relatedIds: ['amg-gt', 'amg-one', 'sls-amg'],
  },
  {
    id: 'amg-one',
    name: 'Mercedes-AMG ONE',
    era: 'modern',
    generation: 'C298',
    modelYear: '2022–2025',
    shortDescription:
      'Carbon-fiber monocoque hypercar built around an authentic Formula 1 1.6-liter V6 E-Performance hybrid power unit limited to 275 examples.',
    history:
      'Conceived in collaboration between Affalterbach and Mercedes-AMG High Performance Powertrains in Brixworth, the AMG ONE brings genuine Grand Prix internal combustion and MGU-H/MGU-K energy recovery architecture to a road-homologated two-seat hypercar.',
    exteriorDesign:
      'Every surface serves active thermal extraction and Venturi ground effect: butterfly doors, roof-mounted air scoop feeding the central V6, shark fin stabilizing yaw, and hydraulically extending front fender louvers paired with a two-stage DRS rear wing.',
    interiorCraftsmanship:
      'Structural carbon monocoque visible along the sills, fixed sculpted motorsport seats integrated directly into the chassis cell with movable pedal box and rectilinear F1-style steering wheel.',
    heroImage: {
      src: '/assets/amg/amg-one-hero.jpg',
      alt: 'Mercedes-AMG ONE hypercar with butterfly doors open and roof scoop visible',
      caption: 'Mercedes-AMG ONE — carbon monocoque silhouette and central Formula 1 intake snorkel',
      aspect: 'landscape',
      width: 1920,
      height: 1281,
    },
    additionalImages: [
      {
        src: '/assets/amg/amg-one-alt.jpg',
        alt: 'Mercedes-AMG ONE profile exhibition photograph',
        caption: 'Low-drag longitudinal stance, roof dorsal fin, and active rear wing assembly',
        aspect: 'landscape',
        width: 1920,
        height: 1440,
      },
    ],
    specs: [
      { label: 'Powertrain', value: '1.6L V6 Turbo Hybrid (F1-derived) + 4 Electric Motors' },
      { label: 'System Output', value: '1,063 PS (1,049 hp / 782 kW)' },
      { label: 'Combustion Redline', value: '11,000 rpm (Pneumatic Valves)' },
      { label: 'Acceleration (0–100 / 0–200 km/h)', value: '2.9 s / 7.0 s' },
      { label: 'Top Speed', value: '352 km/h (219 mph)' },
      { label: 'Production Run', value: 'Limited to 275 units globally' },
    ],
    relatedIds: ['amg-gt-black-series', 'sls-amg', '300-sl-gullwing'],
  },
  {
    id: 'amg-g-class',
    name: 'Mercedes-AMG G-Class (G 63)',
    era: 'modern',
    generation: 'W463A',
    modelYear: '2018–Present',
    shortDescription:
      'Monolithic architectural utility turned modern icon: flat glazing, exposed door hinges, surface-mounted indicators, and handcrafted V8 power.',
    history:
      'Originally developed in the late 1970s (W460) for uncompromising cross-country utility, the G-Class retained its unmistakable orthogonal silhouette while evolving through the W463A generation with independent front suspension and AMG biturbo propulsion.',
    exteriorDesign:
      'No compound curves where a straight plane will endure: flat vertical windscreen, proud fender-top indicator lamps, external stainless steel hinges, rub strips, and Panamericana grille framing circular headlamps.',
    interiorCraftsmanship:
      'Three signature central differential-lock switches anchor the dashboard between circular turbine air vents, leather grab handle facing the passenger, and vault-like mechanical door latches.',
    heroImage: {
      src: '/assets/editorial/mercedes-amg-g63-black.jpg',
      alt: 'Black Mercedes-AMG G 63 parked in monochrome concrete parking bay 82',
      caption: 'Mercedes-AMG G 63 — monolithic black geometry against raw concrete structure',
      aspect: 'portrait',
      width: 736,
      height: 920,
    },
    additionalImages: [],
    specs: [
      { label: 'Engine Architecture', value: '4.0L V8 Biturbo (M177)' },
      { label: 'Peak Output', value: '585 PS (577 hp / 430 kW)' },
      { label: 'Peak Torque', value: '850 Nm (2,500–3,500 rpm)' },
      { label: 'Chassis', value: 'Steel ladder-frame with 3 differential locks' },
      { label: 'Transmission', value: 'AMG SPEEDSHIFT TCT 9G' },
    ],
    relatedIds: ['w126-s-class', 'amg-gt', 'amg-sl'],
  },
  {
    id: 'amg-sl',
    name: 'Mercedes-AMG SL',
    era: 'modern',
    generation: 'R232',
    modelYear: '2022–Present',
    shortDescription:
      'Reclaiming the Super Light roadster lineage with a classical triple-layer acoustic fabric roof and 2+2 aluminum composite spaceframe.',
    history:
      'Returning the SL badge after seven decades to open-air fabric roofing and pure Affalterbach development, the R232 SL honors the tubular clarity of the 1954 300 SL while adopting modern 4MATIC+ traction and active aerodynamics.',
    exteriorDesign:
      'Flush retracting door handles, sweeping wheelbase with short front overhang, steeply raked windshield frame, and wide sculptural rear shoulders when the fabric soft top stows flat behind the cockpit.',
    interiorCraftsmanship:
      'Reinterprets the 300 SL analog aviation dashboard into a symmetrical sculptural wing housing deep turbine vents and an electronically tiltable central portrait display.',
    heroImage: {
      src: '/assets/amg/amg-sl63-ext.jpg',
      alt: 'Mercedes-AMG SL 63 open roadster in dark studio profile',
      caption: 'Mercedes-AMG SL (R232) — classic long-bonnet open roadster proportions',
      aspect: 'landscape',
      width: 1920,
      height: 924,
    },
    additionalImages: [
      {
        src: '/assets/amg/amg-sl63-alt.jpg',
        alt: 'Mercedes-AMG SL 63 three-quarter rear exterior view',
        caption: 'Stowed Z-fold soft top and sculpted four-exit AMG diffuser',
        aspect: 'landscape',
        width: 1920,
        height: 857,
      },
    ],
    specs: [
      { label: 'Engine (SL 63)', value: '4.0L V8 Biturbo (M177)' },
      { label: 'Peak Output (SL 63)', value: '585 PS (577 hp)' },
      { label: 'Peak Torque', value: '800 Nm' },
      { label: 'Roof System', value: 'Triple-layer electric fabric soft top (15 s operation)' },
      { label: 'Acceleration (0–100 km/h)', value: '3.6 seconds' },
    ],
    relatedIds: ['300-sl-roadster', '190-sl-roadster', 'amg-gt'],
  },
  {
    id: 'sls-amg',
    name: 'Mercedes-Benz SLS AMG',
    era: 'modern',
    generation: 'C197',
    modelYear: '2010–2014',
    shortDescription:
      'Modern homage to the 1954 Gullwing crafted on an aluminum spaceframe around the naturally aspirated 6.2-liter M159 V8.',
    history:
      'Revealed at the 2009 Frankfurt Motor Show as the first automobile conceived entirely by Mercedes-AMG, the SLS AMG bridged mid-century 300 SL silhouettes with modern dry-sump naturally aspirated high-revving engineering.',
    exteriorDesign:
      'Unmistakable vertically rising gullwing doors hinged cleanly to the roof spine, broad wide-mouthed single-bar star grille quoting the W198 I, twin-fin silver side vents behind the front wheels, and a long cab-rearward bonnet.',
    interiorCraftsmanship:
      'Aviation-wing dashboard spanning the cabin width, four galvanized silver cross-shaped vents, extended console casting housing E-SELECT aircraft-style gear lever, and stitched leather hides.',
    heroImage: {
      src: '/assets/amg/amg-sls-ext.jpg',
      alt: 'Mercedes-Benz SLS AMG silver gullwing coupe profile',
      caption: 'Mercedes-Benz SLS AMG — contemporary aluminum-spaceframe reinterpretation of the 300 SL',
      aspect: 'landscape',
      width: 1920,
      height: 1080,
    },
    additionalImages: [
      {
        src: '/assets/amg/amg-sls-open.jpg',
        alt: 'Mercedes-Benz SLS AMG with gullwing doors raised open',
        caption: 'Upward-opening gullwing doors defining both entry theater and structural heritage',
        aspect: 'landscape',
        width: 1920,
        height: 1241,
      },
    ],
    specs: [
      { label: 'Engine Architecture', value: '6.2L Naturally Aspirated V8 (M159 Dry-Sump)' },
      { label: 'Peak Output', value: '571 PS (563 hp / 420 kW at 6,800 rpm)' },
      { label: 'Peak Torque', value: '650 Nm at 4,750 rpm' },
      { label: 'Transmission', value: '7-speed AMG SPEEDSHIFT DCT transaxle' },
      { label: 'Acceleration (0–100 km/h)', value: '3.8 seconds' },
    ],
    relatedIds: ['300-sl-gullwing', 'amg-gt', 'amg-gt-black-series'],
  },

  // =========================================================================
  // VINTAGE ICONS
  // =========================================================================
  {
    id: '300-sl-gullwing',
    name: 'Mercedes-Benz 300 SL Gullwing',
    era: 'vintage',
    generation: 'W198 I',
    modelYear: '1954–1957',
    shortDescription:
      'Born from the 1952 Carrera Panamericana and Le Mans endurance racer; the structural tubular spaceframe dictated its upward-hinged doors.',
    history:
      'Introduced at the February 1954 International Motor Sports Show in New York following US importer Max Hoffman’s persuasion, the W198 translated the W194 competition coupe into the fastest series-production automobile of its era—powered by Bosch mechanical direct fuel injection.',
    exteriorDesign:
      'Twin longitudinal power bulges along the aluminum-steel hood, eyebrow arches above the wheels preventing road spray, lateral heat extraction gills, and high door sills enclosing the welded steel tube lattice.',
    interiorCraftsmanship:
      'Removable folding Bakelite-rimmed two-spoke steering wheel to ease ingress over the tall structural sill, checked tartan wool or fine leather bucket seats, and precision VDO chronograph dials.',
    heroImage: {
      src: '/assets/editorial/mercedes-300sl-gullwing-pass.jpg',
      alt: 'Mercedes-Benz 300 SL Gullwing driven in monochrome alpine motion pass',
      caption: 'Mercedes-Benz 300 SL Gullwing (W198 I) — monochrome study in alpine motion',
      aspect: 'portrait',
      width: 736,
      height: 892,
    },
    additionalImages: [
      {
        src: '/assets/images/history-300sl.jpg',
        alt: 'Classic Mercedes-Benz 300 SL W198 coupe static side profile',
        caption: 'Eyebrow wheel arches and upward-hinged roof cut lines of the W198 coupe',
        aspect: 'landscape',
        width: 1280,
        height: 854,
      },
    ],
    specs: [
      { label: 'Engine', value: '3.0L Inline-Six (M198) with Bosch Direct Injection' },
      { label: 'Output', value: '215 hp DIN (240 hp SAE) at 5,800 rpm' },
      { label: 'Chassis', value: 'Welded tubular steel spaceframe' },
      { label: 'Top Speed', value: 'Up to 260 km/h (depending on final drive ratio)' },
      { label: 'Production', value: '1,400 coupes built (1954–1957)' },
    ],
    relatedIds: ['300-sl-roadster', '190-sl-roadster', 'sls-amg'],
  },
  {
    id: '300-sl-roadster',
    name: 'Mercedes-Benz 300 SL Roadster',
    era: 'vintage',
    generation: 'W198 II',
    modelYear: '1957–1963',
    shortDescription:
      'Revised tubular spaceframe with lowered sills for conventional doors, pairing open-air composure with the M198 straight-six cockpit.',
    history:
      'Replacing the Gullwing coupe at the 1957 Geneva Motor Show, the W198 II Roadster re-engineered the side tube structure for effortless step-in entry, introduced a single-pivot swing rear axle with compensating coil spring, and remained in handcrafted production through 1963.',
    exteriorDesign:
      'Vertical European headlights later unified the front fascia alongside chrome-rimmed wheel wells and a cleanly folding fabric soft top stowed beneath a flush painted steel tonneau cover.',
    interiorCraftsmanship:
      'Exemplified by the overhead monochrome study: large ivory steering wheel encircled by a sculpted chrome horn ring, vertical `160 MPH` VDO speedometer & tachometer flanked by linear gauges, floor-mounted four-speed lever, fluted black leather seats, and the silver `300 SL` script set into the glovebox door.',
    heroImage: {
      src: '/assets/editorial/mercedes-300sl-interior.jpg',
      alt: 'Overhead black-and-white photograph of Mercedes-Benz 300 SL Roadster cockpit, ivory steering wheel, chrome horn ring, and 300 SL dash emblem',
      caption: 'Mercedes-Benz 300 SL Roadster Cockpit — ivory wheel, chrome horn ring, 160 MPH VDO dials, and 300 SL dash emblem',
      aspect: 'portrait',
      width: 1200,
      height: 1434,
    },
    interiorImage: {
      src: '/assets/editorial/mercedes-300sl-interior.jpg',
      alt: 'Mercedes-Benz 300 SL Roadster cockpit overhead view',
      caption: 'Original 300 SL cockpit layout: tactile mechanical switchgear and VDO instrumentation',
      aspect: 'portrait',
      width: 1200,
      height: 1434,
    },
    additionalImages: [],
    specs: [
      { label: 'Engine', value: '3.0L SOHC Inline-Six with Mechanical Fuel Injection' },
      { label: 'Output', value: '215 hp DIN at 5,800 rpm' },
      { label: 'Transmission', value: '4-speed synchronized manual' },
      { label: 'Chassis Refinement', value: 'Lowered sill spaceframe + single-pivot rear swing axle' },
      { label: 'Production', value: '1,858 roadsters built (1957–1963)' },
    ],
    relatedIds: ['300-sl-gullwing', '190-sl-roadster', 'amg-sl'],
  },
  {
    id: '190-sl-roadster',
    name: 'Mercedes-Benz 190 SL',
    era: 'vintage',
    generation: 'W121 B II',
    modelYear: '1955–1963',
    shortDescription:
      'Designed as an open grand tourer alongside the 300 SL, distilling post-war elegance into a graceful black lacquer silhouette.',
    history:
      'Unveiled as a prototype in 1954 and entered series production in 1955, the 190 SL translated the visual poise of the W198 onto a unitary monocoque platform shared with the W121 Ponton saloon—creating an approachable long-distance boulevard roadster.',
    exteriorDesign:
      'Smooth hood surface without central bulges, broad chrome bumper overriders, arched front and rear stone-guard wheel trims, single-bar central star grille, and canvas roof line balanced over whitewall tires.',
    interiorCraftsmanship:
      'Painted steel fascia upper cowl matched to the exterior paint, ivory steering wheel, dual VDO dials hooded directly ahead of the driver, and supportive leather touring seats.',
    heroImage: {
      src: '/assets/editorial/mercedes-190sl-roadster.jpg',
      alt: 'Black Mercedes-Benz 190 SL Roadster with dark green canvas roof and whitewall tires in studio profile',
      caption: 'Mercedes-Benz 190 SL (W121 B II) — black lacquer bodywork, green canvas roof, and whitewall tires',
      aspect: 'portrait',
      width: 1125,
      height: 2000,
    },
    additionalImages: [],
    specs: [
      { label: 'Engine', value: '1.9L SOHC Inline-Four (M121) with Dual Solex Carburetors' },
      { label: 'Output', value: '105 hp DIN at 5,700 rpm' },
      { label: 'Construction', value: 'Shortened unitary Ponton floorpan' },
      { label: 'Top Speed', value: '170 km/h (106 mph)' },
      { label: 'Production', value: '25,881 units built (1955–1963)' },
    ],
    relatedIds: ['300-sl-roadster', '300-sl-gullwing', 'amg-sl'],
  },
  {
    id: 'w126-s-class',
    name: 'Mercedes-Benz S-Class (W126)',
    era: 'vintage',
    generation: 'W126',
    modelYear: '1979–1991',
    shortDescription:
      'Bruno Sacco’s defining architectural saloon: clean horizontal proportions, protective polyurethane lower cladding, and timeless aerodynamic poise.',
    history:
      'Launched in September 1979, the W126 became the longest-running S-Class generation in Mercedes-Benz history. Styled by Bruno Sacco, it stripped away excessive chrome in favor of aerodynamic integration, crash-absorbing offset structures, and the 1981 introduction of the driver airbag.',
    exteriorDesign:
      'Razor-crisp greenhouse glazing, flush polyurethane bumper integration, signature horizontal lower body cladding ("Sacco planks"), and classic 15-hole Gullideckel or Bundt wheels.',
    interiorCraftsmanship:
      'Restrained zebrano or burl walnut wood inlays set horizontally into black soft-touch dashboards, legible white-on-black VDO instrument needles, and spring-coil orthopedically contoured velvet or leather seating.',
    heroImage: {
      src: '/assets/editorial/mercedes-w126-sclass.jpg',
      alt: 'Monochrome side profile of classic W126 Mercedes-Benz S-Class limousine parked before neoclassical courthouse columns',
      caption: 'Mercedes-Benz W126 S-Class — horizontal Bruno Sacco proportions against classical masonry',
      aspect: 'portrait',
      width: 502,
      height: 757,
      objectPosition: 'center 85%',
    },
    additionalImages: [
      {
        src: '/assets/images/history-w126.jpg',
        alt: 'Mercedes-Benz W126 S-Class architectural three-quarter exterior',
        caption: 'Aerodynamic wedge stance and integrated bumper profiles (Cd 0.36)',
        aspect: 'landscape',
        width: 1280,
        height: 640,
      },
    ],
    specs: [
      { label: 'Chief Designer', value: 'Bruno Sacco' },
      { label: 'Production Era', value: '1979–1991 (12-year flagship span)' },
      { label: 'Aerodynamics', value: 'Cd 0.36 drag coefficient' },
      { label: 'Safety Innovation', value: 'First S-Class with Driver Airbag (1981) & Seatbelt Tensioners' },
      { label: 'Production', value: '818,063 sedans & 74,060 SEC coupes' },
    ],
    relatedIds: ['w108-w111-saloon', 'amg-g-class', '190-sl-roadster'],
  },
  {
    id: 'w108-w111-saloon',
    name: 'Classic Saloon Archive (W108 / W111)',
    era: 'vintage',
    generation: 'W108 / W111',
    modelYear: '1959–1972',
    shortDescription:
      'Vertical stacked twin-beam headlamps, tall upright chrome radiator grilles, and the standing three-pointed star crowning the Paul Bracq era.',
    history:
      'Spanning Paul Bracq’s seminal work on the W111 Fintail and its crisp successor, the W108/W109 luxury saloons, this generation codified Mercedes-Benz safety-cell engineering (Béla Barényi crumple zones) alongside enduring chrome-framed coachwork.',
    exteriorDesign:
      'Tall vertical radiator grille surmounted by a spring-loaded three-pointed hood star, stacked oval glass headlamps under sweeping chrome bezels, and thin A- and C-pillars affording panoramic cabin daylight.',
    interiorCraftsmanship:
      'Generous wood veneer wrapping the windscreen base, painted body-color inner window frames, and large skinny-rimmed two-spoke steering wheels.',
    heroImage: {
      src: '/assets/editorial/mercedes-classic-hall.jpg',
      alt: 'Monochrome classic Mercedes-Benz showroom hall lined with vertical-headlight W108 and W111 saloons',
      caption: 'Classic Showroom Lineup — stacked vertical headlamps, upright radiator grilles, and standing stars',
      aspect: 'portrait',
      width: 736,
      height: 1308,
    },
    additionalImages: [],
    specs: [
      { label: 'Design Lineage', value: 'Paul Bracq (W108 / W111 / W113)' },
      { label: 'Structural Milestone', value: 'Béla Barényi Rigid Safety Cell with Crumple Zones' },
      { label: 'Production Years', value: '1959–1972' },
    ],
    relatedIds: ['w126-s-class', '300-sl-gullwing', '190-sl-roadster'],
  },
];

export function getEditorialVehicleById(id: string | undefined): EditorialVehicle | undefined {
  if (!id) return undefined;
  return EDITORIAL_VEHICLES.find((vehicle) => vehicle.id === id);
}

export const INTERIOR_STUDIES: InteriorStudy[] = [
  {
    id: '300sl-cockpit',
    plateNumber: 'PLATE I / VIII',
    title: 'The Mechanical Aviation Cockpit',
    vehicleLabel: 'Mercedes-Benz 300 SL Roadster (W198 II)',
    focusArea: 'Steering Wheel, VDO Dials & Chrome Switchgear',
    materials: ['Ivory Rim Steering Wheel', 'Chrome Horn Ring', 'Perforated Black Leather', 'Brushed Metal Dash'],
    description:
      'Nothing sits idle in the 1957–1963 300 SL Roadster cabin. An expansive ivory wheel surrounds a mirror-chromed horn ring framing twin 160 MPH VDO barrel dials and vertical capillary gauges, while the engraved silver 300 SL emblem anchors the right cowl above pleated leather.',
    image: {
      src: '/assets/editorial/mercedes-300sl-interior.jpg',
      alt: 'Overhead monochrome view of 1957 Mercedes-Benz 300 SL Roadster interior, steering wheel, and 300 SL dash badge',
      caption: 'W198 II 300 SL Roadster — Ivory steering wheel, chrome horn ring, and VDO chronograph gauges',
      aspect: 'portrait',
      width: 1200,
      height: 1434,
    },
  },
  {
    id: 'amg-gt-cabin',
    plateNumber: 'PLATE II / VIII',
    title: 'Sculpted Nappa & Low-Sill Ergonomics',
    vehicleLabel: 'Mercedes-AMG GT',
    focusArea: 'Dashboard Architecture & Center Console Controls',
    materials: ['Fine Nappa Leather', 'Microfiber Trim', 'Machined Metal Vents', 'Contrast Stitching'],
    description:
      'Sitting low behind the long aluminum hood places the driver directly ahead of the rear axle. A rising center console frames drive-mode rotary knobs and tactile switchgear within an unbroken arc of stitched black leather.',
    image: {
      src: '/assets/images/amg-gt-int.jpg',
      alt: 'Mercedes-AMG GT black leather cockpit, steering wheel, and center console',
      caption: 'AMG GT Cabin — Rising console geometry paired with taut leather craftsmanship',
      aspect: 'landscape',
      width: 1280,
      height: 960,
    },
  },
  {
    id: 'sclass-sanctuary',
    plateNumber: 'PLATE III / VIII',
    title: 'Material Calm & Architectural Surfaces',
    vehicleLabel: 'Mercedes-Benz S-Class',
    focusArea: 'Seats, Wood Veneer & Ambient Switchgear',
    materials: ['Open-Pore Wood', 'Nappa Quilting', 'Galvanized Switches', 'Acoustic Glazing'],
    description:
      'Across flagship saloons, Mercedes-Benz treats the cabin as an architectural interior room rather than an instrument panel—sweeping wood veneer surfaces meet precisely damped metal air vents and quilted seating.',
    image: {
      src: '/assets/images/sclass-int.jpg',
      alt: 'Mercedes-Benz S-Class luxury interior cabin and sculpted seats',
      caption: 'Flagship Saloon Craftsmanship — Open-pore wood surfaces, soft hide, and metallic controls',
      aspect: 'landscape',
      width: 1280,
      height: 960,
    },
  },
  {
    id: 'gt-performance-wheel',
    plateNumber: 'PLATE IV / VIII',
    title: 'Tactile Steering & Carbon Weave',
    vehicleLabel: 'Mercedes-AMG GT Performance Cockpit',
    focusArea: 'Steering Wheel Grip, Metal Paddles & Trim',
    materials: ['Microfiber Grip Zones', 'Raw Carbon Fiber', 'Machined Shift Paddles', 'Contrast Stitching'],
    description:
      'Where vintage Mercedes rims favored thin ivory elegance for road feel, modern Affalterbach steering wheels sculpt thumb contours into microfiber and clear-coated carbon weave with cold aluminum shift paddles.',
    image: {
      src: '/assets/amg/amg-gt-4door-int.jpg',
      alt: 'Mercedes-AMG performance interior showing steering wheel and stitched leather dashboard',
      caption: 'AMG Performance Rim — Tactile grip ergonomics and integrated metal paddle shifters',
      aspect: 'landscape',
      width: 1280,
      height: 960,
    },
  },
  {
    id: 'lounge-concept',
    plateNumber: 'PLATE V / VIII',
    title: 'Forward Lounge Proportion Study',
    vehicleLabel: 'Mercedes-Benz Vision One-Eleven',
    focusArea: 'Seats, Exposed Sill Trim & Minimal Display',
    materials: ['Polished Aluminum', 'Pixelated Dot Matrix', 'Silver Technical Weave', 'Flat Lounge Buckets'],
    description:
      'Drawing directly from the orange-and-silver C 111 prototypes of the 1970s, Vision One-Eleven imagines the post-combustion interior as an open structural lounge where silver floor-pan bolsters integrate directly into the monocoque.',
    image: {
      src: '/assets/amg/amg-vision-111.jpg',
      alt: 'Mercedes-Benz Vision One-Eleven minimalist concept cockpit interior',
      caption: 'Vision One-Eleven Concept — Monocoque seat integration and silver-on-orange contrast study',
      aspect: 'landscape',
      width: 1920,
      height: 1281,
    },
  },
];

export const DESIGN_DETAILS: DetailStudy[] = [
  {
    id: 'detail-panamericana-front',
    plateNumber: 'DETAIL 01',
    category: 'Grilles & Front-End Architecture',
    title: 'The Panamericana Vertical Lattice',
    caption: 'Modern AMG front-end study — dark studio illumination',
    description:
      'Descending directly from the 1952 300 SL Carrera Panamericana endurance racer, vertical chrome and gloss-black grille bars widen the nose visually toward the ground while framing the central three-pointed star.',
    image: {
      src: '/assets/editorial/mercedes-amg-front-studio.jpg',
      alt: 'White modern Mercedes-AMG front-end studio portrait showing vertical Panamericana grille and powerdomes',
      caption: 'Modern Mercedes-AMG Front Elevation — Vertical grille louvers, hood powerdomes, and swept LED headlamps',
      aspect: 'portrait',
      width: 1080,
      height: 1920,
    },
  },
  {
    id: 'detail-upright-star',
    plateNumber: 'DETAIL 02',
    category: 'Emblem, Chrome & Classic Grilles',
    title: 'The Standing Star & Vertical Headlamp Signature',
    caption: 'Classic W108 / W111 showroom hall study',
    description:
      'For decades the upright chrome radiator grille acted as an architectural coat of arms, crowned by a standalone three-pointed star visible from the driver’s seat and flanked by stacked vertical glass headlamps.',
    image: {
      src: '/assets/editorial/mercedes-classic-hall.jpg',
      alt: 'Row of classic Mercedes-Benz sedans showing upright hood star and vertical stacked headlamps',
      caption: 'Stacked glass twin-beam headlamps and standing hood ornament in monochrome hall light',
      aspect: 'portrait',
      width: 736,
      height: 1308,
    },
  },
  {
    id: 'detail-aero-carbon',
    plateNumber: 'DETAIL 03',
    category: 'Aerodynamic Form & Wings',
    title: 'Exposed Weave & Split-Plane Downforce',
    caption: 'Mercedes-AMG GT Black Series — matte grey finish',
    description:
      'Where mid-century coupes relied purely on clean teardrop airflow, modern circuit homologation sculpts deep hood extraction louvres, front bumper flics, and twin carbon-fiber wing planes into architectural aero hardware.',
    image: {
      src: '/assets/editorial/mercedes-gt-black-series-portrait.jpg',
      alt: 'Mercedes-AMG GT Black Series dark studio vertical study highlighting carbon splitter and rear wing',
      caption: 'Functional airflow sculpture — vented carbon hood, front wheel-arch louvers, and dual-plane wing',
      aspect: 'portrait',
      width: 736,
      height: 1308,
    },
  },
  {
    id: 'detail-headlight',
    plateNumber: 'DETAIL 04',
    category: 'Lighting Design',
    title: 'MULTIBEAM & Blade Light Signatures',
    caption: 'AMG GT precision headlamp housing',
    description:
      'Headlamp architecture transitioned from fluted vertical sealed-beam lenses into darkened internal projector housings bordered by crisp optical light blades.',
    image: {
      src: '/assets/images/amg-headlight.jpg',
      alt: 'Close-up of Mercedes-AMG GT dark LED headlamp unit',
      caption: 'Contemporary optical signature — darkened internal housing and sweeping daytime blade',
      aspect: 'landscape',
      width: 1920,
      height: 1080,
    },
  },
  {
    id: 'detail-gullwing-vents',
    plateNumber: 'DETAIL 05',
    category: 'Body Lines & Hood Bulges',
    title: 'Structural Necessity as Sculpture',
    caption: '300 SL Gullwing (W198 I) — Alpine motion study',
    description:
      'Every crease on the 1954 300 SL served a mechanical truth: the twin hood powerdomes cleared the canted inline-six intake manifolds, the eyebrow arch reliefs caught road spray, and side chromed gills vented engine heat.',
    image: {
      src: '/assets/editorial/mercedes-300sl-gullwing-pass.jpg',
      alt: 'Mercedes-Benz 300 SL Gullwing panning on alpine pass showing hood powerdomes and side vents',
      caption: 'W198 Body Proportions — hood bulges, lateral heat-extraction gills, and single-bar central star',
      aspect: 'portrait',
      width: 736,
      height: 892,
    },
  },
  {
    id: 'detail-flank-line',
    plateNumber: 'DETAIL 06',
    category: 'Proportions & Paint Finishes',
    title: 'Horizontal Poise & Monolith Stance',
    caption: 'W126 S-Class against classical architecture',
    description:
      'From the austere linear waistlines of Bruno Sacco’s W126 to the orthogonal planes of the G-Class and deep Obsidian lacquer of the 190 SL, restraint allows reflection and proportion to outlast styling trends.',
    image: {
      src: '/assets/editorial/mercedes-w126-sclass.jpg',
      alt: 'Side elevation of classic W126 Mercedes-Benz saloon in monochrome light',
      caption: 'W126 Side Elevation — crisp greenhouse rake and continuous waist-to-bumper balance',
      aspect: 'portrait',
      width: 502,
      height: 757,
    },
  },
];

export const HERITAGE_TIMELINE: HeritageMilestone[] = [
  {
    year: '1886',
    model: 'Benz Patent-Motorwagen',
    chassis: 'No. 1 · Karl Benz',
    headline: 'Imperial Patent No. 37435 and the birth of self-propelled transport.',
    significance: 'Inaugurates the modern automobile with an integrated three-wheel tubular chassis and single-cylinder four-stroke engine.',
    description:
      'Patented in January 1886 in Mannheim and proven across the historic 1888 Mannheim–Pforzheim journey by Bertha Benz, every Mercedes-Benz design lineage traces back to this exposed wireframe sculpture.',
    image: {
      src: '/assets/images/history-1886.jpg',
      alt: '1886 Benz Patent-Motorwagen replica showing spoked wheels and open tubular frame',
      caption: 'Benz Patent-Motorwagen (1886) — Origin of internal-combustion automotive design',
      aspect: 'landscape',
      width: 1280,
      height: 960,
    },
  },
  {
    year: '1954',
    model: 'Mercedes-Benz 300 SL Gullwing',
    chassis: 'W198 I',
    headline: 'Upward-opening doors dictated by tubular racing triangulation.',
    significance: 'First series-production passenger automobile fitted with four-stroke mechanical direct fuel injection.',
    description:
      'Developed straight from the 1952 competition coupe, the 300 SL redefined post-war aerodynamics and established the central three-pointed star horizontal grille bar as a sporting signature.',
    image: {
      src: '/assets/editorial/mercedes-300sl-gullwing-pass.jpg',
      alt: 'Mercedes-Benz 300 SL Gullwing climbing an alpine road in black and white',
      caption: 'W198 I Gullwing (1954) — Tubular spaceframe efficiency clad in lightweight alloy',
      aspect: 'portrait',
      width: 736,
      height: 892,
    },
  },
  {
    year: '1955',
    model: 'Mercedes-Benz 190 SL',
    chassis: 'W121 B II',
    headline: 'Gran Turismo poise distilled for coastal and boulevard touring.',
    significance: 'Paired 300 SL styling elegance with accessible monocoque chassis comfort.',
    description:
      'Showcasing taut chrome detailing, smooth bonnet contours, and an airy two-seat cabin, the 190 SL made Stuttgart’s roadster silhouette a global cultural icon.',
    image: {
      src: '/assets/editorial/mercedes-190sl-roadster.jpg',
      alt: 'Black Mercedes-Benz 190 SL Roadster with dark green canvas top in studio view',
      caption: 'W121 190 SL Roadster (1955) — Balanced post-war convertible proportions',
      aspect: 'portrait',
      width: 1125,
      height: 2000,
    },
  },
  {
    year: '1957',
    model: 'Mercedes-Benz 300 SL Roadster',
    chassis: 'W198 II',
    headline: 'Open-top evolution with lowered sills and single-pivot rear geometry.',
    significance: 'Refined handling predictability while preserving mechanical direct-injection performance and VDO cockpit craft.',
    description:
      'Dropping the spaceframe side rails opened the cockpit cleanly to conventional hinged doors and exposed the ivory-wheeled cabin directly to the sky.',
    image: {
      src: '/assets/editorial/mercedes-300sl-interior.jpg',
      alt: 'Overhead cockpit view of Mercedes-Benz 300 SL Roadster',
      caption: 'W198 II Roadster (1957) — Tactile instrumentation and chrome horn ring',
      aspect: 'portrait',
      width: 1200,
      height: 1434,
    },
  },
  {
    year: '1959–1972',
    model: 'Classic Saloon Architecture',
    chassis: 'W111 / W108 / W109',
    headline: 'Béla Barényi’s rigid passenger safety cell meets Paul Bracq’s clarity.',
    significance: 'World’s first passenger cars engineered systematically around front and rear crumple zones.',
    description:
      'Upright radiator grilles, stacked vertical glass lamps, and light-filled greenhouses turned Mercedes-Benz saloons into enduring emblems of understated executive poise.',
    image: {
      src: '/assets/editorial/mercedes-classic-hall.jpg',
      alt: 'Monochrome lineup of classic W108 and W111 Mercedes-Benz models inside exhibition hall',
      caption: 'W108 / W111 Era (1959–1972) — Vertical headlamps and standing hood stars',
      aspect: 'portrait',
      width: 736,
      height: 1308,
    },
  },
  {
    year: '1979',
    model: 'Mercedes-Benz S-Class',
    chassis: 'W126 · Bruno Sacco',
    headline: 'Horizontal affinity and aerodynamic modernism without ornament.',
    significance: 'First S-Class to pair wind-tunnel bumper integration with driver airbag availability (1981).',
    description:
      'Bruno Sacco replaced heavy chrome bumpers with flushed polyurethane skirts and uncluttered flanks—creating a silhouette that still reads as effortless architectural modernism.',
    image: {
      src: '/assets/editorial/mercedes-w126-sclass.jpg',
      alt: 'W126 Mercedes-Benz S-Class side profile in front of courthouse columns',
      caption: 'W126 S-Class (1979) — Linear restraint and protective lower cladding',
      aspect: 'portrait',
      width: 502,
      height: 757,
    },
  },
  {
    year: '2010–Present',
    model: 'SLS AMG & Mercedes-AMG GT',
    chassis: 'C197 / C190 / C192',
    headline: 'Long-bonnet front-mid-engine proportion reinterpreted for the modern era.',
    significance: 'Carries the 300 SL grille geometry and cab-rearward balance into bonded aluminum architecture.',
    description:
      'From the upward-opening doors of the SLS AMG through the architectural curves of the AMG GT and razor-edged aero of the Black Series, Affalterbach’s modern icons keep the timeless visual link alive.',
    image: {
      src: '/assets/images/amg-front.jpg',
      alt: 'Mercedes-AMG GT front elevation in dark studio light',
      caption: 'Modern AMG GT Lineage — Unbroken continuity from 1954 Gullwing front-mid balance to modern sculpture',
      aspect: 'landscape',
      width: 1920,
      height: 1080,
    },
  },
];
