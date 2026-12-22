import rolexDatejustImg from '../assets/watches/rolex-datejust-36.jpg';
import rolexSubmarinerImg from '../assets/watches/rolex-submariner-5513.jpg';
import omegaSpeedmasterImg from '../assets/watches/omega-speedmaster-pro.jpg';
import omegaSeamasterImg from '../assets/watches/omega-seamaster-aqua-terra.jpg';
import cartierTankImg from '../assets/watches/cartier-tank-louis.jpg';
import tissotPrxImg from '../assets/watches/tissot-prx-quartz.jpg';
import seikoAlpinistImg from '../assets/watches/seiko-alpinist-spb121.jpg';
import seikoProspexImg from '../assets/watches/seiko-prospex-spb143.jpg';
import tudorBlackBayImg from '../assets/watches/tudor-black-bay-58.jpg';

/**
 * CHRONOS Shared Watch Catalogue Dataset
 *
 * DEMONSTRATION NOTICE:
 * All 12 watches and watchmaking maisons in this file are completely fictional
 * demonstration entries created for the CHRONOS university/portfolio project.
 * They do not represent genuine products from any real luxury manufacturer.
 *
 * Image Assets:
 * Each entry points to local bespoke day/night-lume SVG illustrations stored in
 * /public/images/watches/ so they load reliably offline and match each watch's
 * dial configuration and lume toggle state.
 */

export const CATALOG_NOTICE =
  'Demonstration catalogue featuring fictional boutique watchmakers and illustrative mechanical specifications.';

export const watches = [
  {
    id: 'chr-001',
    name: 'Meridian Chronograph 1968',
    brand: 'Maison Valcour',
    category: 'Chronograph',
    price: 14800,
    year: 1968,
    movement: 'Manual-wind Column-Wheel Chronograph',
    caseSize: '39mm',
    strap: 'Espresso Hand-Stitched Calfskin',
    image: '/images/watches/chr-001.svg',
    lumeImage: '/images/watches/chr-001-lume.svg',
    variants: [
      { id: 'chr-001-obsidian', name: 'Obsidian Dial / Espresso Leather', dialColor: '#141418', strap: 'Espresso Hand-Stitched Calfskin', priceDelta: 0 },
      { id: 'chr-001-champagne', name: 'Champagne Dial / Cognac Leather', dialColor: '#C5A059', strap: 'Cognac Vegetable-Tanned Leather', priceDelta: 650 },
      { id: 'chr-001-onyx', name: 'Onyx Dial / Black Alligator', dialColor: '#0B0B0D', strap: 'Matte Black Alligator', priceDelta: 900 },
    ],
    description:
      'Conceived as a tribute to mid-century rally timers, the Meridian balances an 18k champagne-toned case against a deeply recessed obsidian dial and crisp tachymeter bezel.',
    specs: {
      caliber: 'VC-6801 Hand-Wound',
      powerReserve: '54 hours',
      frequency: '21,600 vph (3 Hz)',
      waterResistance: '50m / 5 ATM',
      caseMaterial: '18k Yellow Gold (Fictional Alloy Spec)',
      crystal: 'Box-Domed Sapphire, Double AR',
      lugWidth: '20mm',
      thickness: '12.4mm',
      jewels: 23,
      functions: 'Hours, Minutes, Small Seconds, 30-min & 12-hr Chronograph, Tachymeter',
      caseback: 'Exhibition Sapphire',
    },
  },
  {
    id: 'chr-002',
    name: 'Sovereign Automatic',
    brand: 'Sorel Genève',
    category: 'Dress',
    price: 11200,
    year: 2022,
    movement: 'In-House Micro-Rotor Automatic',
    caseSize: '38mm',
    strap: 'Noir Matte Alligator',
    image: '/images/watches/chr-002.svg',
    lumeImage: '/images/watches/chr-002-lume.svg',
    variants: [
      { id: 'chr-002-ivory', name: 'Ivory Porcelain / Noir Alligator', dialColor: '#F2EDE1', strap: 'Noir Matte Alligator', priceDelta: 0 },
      { id: 'chr-002-slate', name: 'Platinum Slate / Charcoal Calfskin', dialColor: '#4E535B', strap: 'Charcoal Suede Calfskin', priceDelta: 300 },
    ],
    description:
      'Framed by a finely fluted steel bezel, the Sovereign pairs classical Roman numerals and leaf hands with a whisper-thin automatic caliber regulated to five positions.',
    specs: {
      caliber: 'SG-402 Micro-Rotor',
      powerReserve: '68 hours',
      frequency: '28,800 vph (4 Hz)',
      waterResistance: '30m / 3 ATM',
      caseMaterial: '316L Brushed & Polished Steel',
      crystal: 'Flat Sapphire, Inner AR',
      lugWidth: '19mm',
      thickness: '8.9mm',
      jewels: 31,
      functions: 'Hours, Minutes, Central Seconds, Instantaneous Date',
      caseback: 'Display Sapphire with Geneva Stripes',
    },
  },
  {
    id: 'chr-003',
    name: 'Abyssal 300 Chronometer',
    brand: 'Nordvik Watch Co.',
    category: 'Diver',
    price: 8950,
    year: 2024,
    movement: 'Automatic Chronometer-Grade',
    caseSize: '40.5mm',
    strap: 'Integrated Brushed Steel Bracelet',
    image: '/images/watches/chr-003.svg',
    lumeImage: '/images/watches/chr-003-lume.svg',
    variants: [
      { id: 'chr-003-deepblue', name: 'Abyssal Navy / Steel Bracelet', dialColor: '#0E1C28', strap: 'Integrated Brushed Steel Bracelet', priceDelta: 0 },
      { id: 'chr-003-obsidian', name: 'Midnight Black / Rubber Strap', dialColor: '#0B0B0D', strap: 'Vulcanized Tropic Rubber', priceDelta: -350 },
    ],
    description:
      'Engineered for frigid Nordic waters, the Abyssal 300 unites a deep ocean dial with high-contrast aqua lume plots and a 120-click unidirectional timing bezel.',
    specs: {
      caliber: 'NV-300 Automatic',
      powerReserve: '70 hours',
      frequency: '28,800 vph (4 Hz)',
      waterResistance: '300m / 30 ATM',
      caseMaterial: '904L Stainless Steel',
      crystal: 'Domed Sapphire, Anti-Reflective',
      lugWidth: '20mm',
      thickness: '12.8mm',
      jewels: 27,
      functions: 'Hours, Minutes, Seconds, Date, Unidirectional Dive Bezel',
      caseback: 'Screw-Down Engraved Steel',
    },
  },
  {
    id: 'chr-004',
    name: 'Sektor 1954 Heritage',
    brand: 'Keller & Söhne',
    category: 'Vintage',
    price: 9600,
    year: 1954,
    movement: 'Hand-Wound Small Seconds',
    caseSize: '36mm',
    strap: 'Saddle Brown Vintage Calfskin',
    image: '/images/watches/chr-004.svg',
    lumeImage: '/images/watches/chr-004-lume.svg',
    variants: [
      { id: 'chr-004-espresso', name: 'Smoked Espresso / Saddle Leather', dialColor: '#1E1A16', strap: 'Saddle Brown Vintage Calfskin', priceDelta: 0 },
      { id: 'chr-004-champagne', name: 'Warm Sand / Espresso Leather', dialColor: '#C9B58C', strap: 'Espresso Box Calfskin', priceDelta: 400 },
    ],
    description:
      'A quintessential mid-century sector dial presented in a warm rose-toned case. Concentric gilt tracks and vintage-radium-toned indices evoke post-war architectural restraint.',
    specs: {
      caliber: 'KS-54M Manual',
      powerReserve: '46 hours',
      frequency: '18,000 vph (2.5 Hz)',
      waterResistance: '30m / 3 ATM',
      caseMaterial: '18k Rose Gold Plated Heritage Alloy',
      crystal: 'Domed Hesalite-Profile Sapphire',
      lugWidth: '18mm',
      thickness: '9.1mm',
      jewels: 17,
      functions: 'Hours, Minutes, Subsidiary Seconds at 6 o’clock',
      caseback: 'Solid Brushed Snap-Back',
    },
  },
  {
    id: 'chr-005',
    name: 'Nocturne Moonphase',
    brand: 'Cavalieri Tempo',
    category: 'Complication',
    price: 19400,
    year: 2023,
    movement: 'Automatic Astronomical Moonphase',
    caseSize: '40mm',
    strap: 'Midnight Navy Alligator',
    image: '/images/watches/chr-005.svg',
    lumeImage: '/images/watches/chr-005-lume.svg',
    variants: [
      { id: 'chr-005-midnight', name: 'Midnight Aventurine / Navy Alligator', dialColor: '#0F1526', strap: 'Midnight Navy Alligator', priceDelta: 0 },
      { id: 'chr-005-obsidian', name: 'Obsidian Lacquer / Black Alligator', dialColor: '#0B0B0D', strap: 'Matte Black Alligator', priceDelta: 500 },
    ],
    description:
      'Set beneath an indigo lacquer sky, the Nocturne renders a gilded lunar disc accurate to one day in 122 years, framed inside a mirror-polished champagne gold case.',
    specs: {
      caliber: 'CT-912 Lunar Automatic',
      powerReserve: '62 hours',
      frequency: '28,800 vph (4 Hz)',
      waterResistance: '30m / 3 ATM',
      caseMaterial: '18k Champagne Gold (Demo Spec)',
      crystal: 'Curved Sapphire Crystal',
      lugWidth: '20mm',
      thickness: '10.6mm',
      jewels: 33,
      functions: 'Hours, Minutes, Central Seconds, Precision Moonphase',
      caseback: 'Exhibition Sapphire',
    },
  },
  {
    id: 'chr-006',
    name: 'Aviateur II GMT',
    brand: 'Atelier Delacroix',
    category: 'GMT',
    price: 10400,
    year: 2021,
    movement: 'True Traveler Automatic GMT',
    caseSize: '41mm',
    strap: 'Distressed Walnut Racing Strap',
    image: '/images/watches/chr-006.svg',
    lumeImage: '/images/watches/chr-006-lume.svg',
    variants: [
      { id: 'chr-006-charcoal', name: 'Anthracite Dial / Walnut Leather', dialColor: '#1A1C1E', strap: 'Distressed Walnut Racing Strap', priceDelta: 0 },
      { id: 'chr-006-olive', name: 'Tarmac Grey / Black Perforated', dialColor: '#292B2F', strap: 'Black Perforated Calfskin', priceDelta: 250 },
    ],
    description:
      'Built for transcontinental collectors, the Aviateur II couples an independently jumping local hour hand with a subtle champagne-tipped 24-hour GMT arrow and matte ceramic bezel.',
    specs: {
      caliber: 'AD-24T Flyer GMT',
      powerReserve: '65 hours',
      frequency: '28,800 vph (4 Hz)',
      waterResistance: '100m / 10 ATM',
      caseMaterial: 'Grade 5 Brushed Titanium',
      crystal: 'Domed Sapphire, Dual-Side AR',
      lugWidth: '20mm',
      thickness: '12.1mm',
      jewels: 29,
      functions: 'Hours, Minutes, Seconds, Independent 24-hr GMT, Bi-Directional Bezel',
      caseback: 'Screw-Down Sapphire Exhibition',
    },
  },
  {
    id: 'chr-007',
    name: 'Opera Ultra-Thin',
    brand: 'Vermeer Horology',
    category: 'Dress',
    price: 16500,
    year: 2024,
    movement: 'Ultra-Thin Manual Dress Caliber',
    caseSize: '38.5mm',
    strap: 'Obsidian Gloss Alligator',
    image: '/images/watches/chr-007.svg',
    lumeImage: '/images/watches/chr-007-lume.svg',
    variants: [
      { id: 'chr-007-slate', name: 'Brushed Slate / Obsidian Alligator', dialColor: '#23262C', strap: 'Obsidian Gloss Alligator', priceDelta: 0 },
      { id: 'chr-007-obsidian', name: 'Jet Obsidian / Slate Suede', dialColor: '#0B0B0D', strap: 'Slate Nubuck Suede', priceDelta: 200 },
    ],
    description:
      'Measuring just 6.4mm from sapphire to caseback, the Opera distills evening dress watchmaking into four cardinal indices, razor-slim hands, and serene platinum architecture.',
    specs: {
      caliber: 'VH-021 Ultra-Thin',
      powerReserve: '48 hours',
      frequency: '21,600 vph (3 Hz)',
      waterResistance: '30m / 3 ATM',
      caseMaterial: '950 Platinum (Demo Spec)',
      crystal: 'Flat Sapphire Crystal',
      lugWidth: '19mm',
      thickness: '6.4mm',
      jewels: 19,
      functions: 'Hours, Minutes, Central Seconds',
      caseback: 'Full Sapphire Exhibition',
    },
  },
  {
    id: 'chr-008',
    name: 'Regulator Atelier 1971',
    brand: 'Dornberg Uhren',
    category: 'Vintage',
    price: 12900,
    year: 1971,
    movement: 'Manual-Wind Regulator',
    caseSize: '37.5mm',
    strap: 'Chestnut Cordovan Leather',
    image: '/images/watches/chr-008.svg',
    lumeImage: '/images/watches/chr-008-lume.svg',
    variants: [
      { id: 'chr-008-parchment', name: 'Parchment Dial / Chestnut Cordovan', dialColor: '#E9E0CE', strap: 'Chestnut Cordovan Leather', priceDelta: 0 },
      { id: 'chr-008-silver', name: 'Silvered Grain / Espresso Leather', dialColor: '#CFCAC0', strap: 'Espresso Shell Cordovan', priceDelta: 350 },
    ],
    description:
      'Inspired by observatory master clocks, this 1971 archival reissue pairs a parchment-toned dial with crisp Arabic numerals and a recessed subsidiary seconds register.',
    specs: {
      caliber: 'DU-1971 Manual',
      powerReserve: '52 hours',
      frequency: '19,800 vph (2.75 Hz)',
      waterResistance: '30m / 3 ATM',
      caseMaterial: '18k Yellow Gold (Demo Spec)',
      crystal: 'Box Sapphire',
      lugWidth: '19mm',
      thickness: '9.8mm',
      jewels: 21,
      functions: 'Hours, Minutes, Subsidiary Seconds',
      caseback: 'Sapphire with Hand-Beveled Bridges',
    },
  },
  {
    id: 'chr-009',
    name: 'Caldera Bi-Compax',
    brand: 'Haldane & Co.',
    category: 'Chronograph',
    price: 13100,
    year: 2020,
    movement: 'Manual Bi-Compax Chronograph',
    caseSize: '39.5mm',
    strap: 'Aged Tobacco Rally Leather',
    image: '/images/watches/chr-009.svg',
    lumeImage: '/images/watches/chr-009-lume.svg',
    variants: [
      { id: 'chr-009-umber', name: 'Umber Bronze / Tobacco Leather', dialColor: '#221A14', strap: 'Aged Tobacco Rally Leather', priceDelta: 0 },
      { id: 'chr-009-black', name: 'Volcanic Black / Charcoal Suede', dialColor: '#111114', strap: 'Charcoal Italian Suede', priceDelta: 300 },
    ],
    description:
      'Cast in living marine bronze that deepens in patina with every voyage, the Caldera pairs twin balanced subdials with warm syringe hands and an engraved tachymeter scale.',
    specs: {
      caliber: 'HC-202 Bi-Compax',
      powerReserve: '58 hours',
      frequency: '28,800 vph (4 Hz)',
      waterResistance: '50m / 5 ATM',
      caseMaterial: 'CuSn8 Patinated Bronze',
      crystal: 'Double-Domed Sapphire',
      lugWidth: '20mm',
      thickness: '12.6mm',
      jewels: 25,
      functions: 'Hours, Minutes, Small Seconds, 30-min Chronograph, Tachymeter',
      caseback: 'Titanium Exhibition Back',
    },
  },
  {
    id: 'chr-010',
    name: 'Valenza Open Heart',
    brand: 'Marchetti Atelier',
    category: 'Complication',
    price: 15600,
    year: 2023,
    movement: 'Automatic Skeletonized Escapement',
    caseSize: '39mm',
    strap: 'Burgundy Matte Alligator',
    image: '/images/watches/chr-010.svg',
    lumeImage: '/images/watches/chr-010-lume.svg',
    variants: [
      { id: 'chr-010-plum', name: 'Oxblood Velvet / Burgundy Alligator', dialColor: '#1C1116', strap: 'Burgundy Matte Alligator', priceDelta: 0 },
      { id: 'chr-010-noir', name: 'Noir Lacquer / Black Alligator', dialColor: '#0B0B0D', strap: 'Black Matte Alligator', priceDelta: 450 },
    ],
    description:
      'A dramatic window at 6 o’clock reveals the oscillating balance wheel beating against a dark oxblood dial, framed by rose-gold fluting and classical Roman numerals.',
    specs: {
      caliber: 'MA-88 Open-Heart Automatic',
      powerReserve: '60 hours',
      frequency: '28,800 vph (4 Hz)',
      waterResistance: '30m / 3 ATM',
      caseMaterial: '18k Rose Gold (Demo Spec)',
      crystal: 'Sapphire Front & Rear',
      lugWidth: '19mm',
      thickness: '10.9mm',
      jewels: 28,
      functions: 'Hours, Minutes, Seconds, Exposed Balance Assembly',
      caseback: 'Exhibition Sapphire',
    },
  },
  {
    id: 'chr-011',
    name: 'Expedition Field 1962',
    brand: 'Alderney Watchworks',
    category: 'Vintage',
    price: 6850,
    year: 1962,
    movement: 'Automatic Anti-Magnetic',
    caseSize: '37mm',
    strap: 'Waxed Olive-Tan Bridle Leather',
    image: '/images/watches/chr-011.svg',
    lumeImage: '/images/watches/chr-011-lume.svg',
    variants: [
      { id: 'chr-011-forest', name: 'Forest Moss / Bridle Leather', dialColor: '#19211B', strap: 'Waxed Olive-Tan Bridle Leather', priceDelta: 0 },
      { id: 'chr-011-graphite', name: 'Graphite Matte / Saddle Leather', dialColor: '#1E1F22', strap: 'Saddle Tan Leather', priceDelta: 150 },
    ],
    description:
      'Designed as a dependable highland instrument, the Expedition pairs an understated forest-green dial with luminous Arabic numerals and a soft-iron inner cage.',
    specs: {
      caliber: 'AW-62 Anti-Magnetic Automatic',
      powerReserve: '56 hours',
      frequency: '21,600 vph (3 Hz)',
      waterResistance: '100m / 10 ATM',
      caseMaterial: 'Bead-Blasted 316L Steel',
      crystal: 'Domed Sapphire with Inner AR',
      lugWidth: '19mm',
      thickness: '10.4mm',
      jewels: 24,
      functions: 'Hours, Minutes, Hacking Seconds, Date',
      caseback: 'Solid Anti-Magnetic Screw Back',
    },
  },
  {
    id: 'chr-012',
    name: 'Solstice Annual Calendar',
    brand: 'Montclair Mécanique',
    category: 'Complication',
    price: 24500,
    year: 2025,
    movement: 'In-House Automatic Annual Chronograph',
    caseSize: '40mm',
    strap: 'Satin-Brushed Platinum-Tone Bracelet',
    image: '/images/watches/chr-012.svg',
    lumeImage: '/images/watches/chr-012-lume.svg',
    variants: [
      { id: 'chr-012-obsidian', name: 'Obsidian Sunray / Integrated Bracelet', dialColor: '#11151B', strap: 'Satin-Brushed Platinum-Tone Bracelet', priceDelta: 0 },
      { id: 'chr-012-charcoal', name: 'Deep Charcoal / Midnight Alligator', dialColor: '#141418', strap: 'Midnight Alligator', priceDelta: -800 },
    ],
    description:
      'Our flagship demonstration complication unites a tri-compax chronograph layout with an annual calendar mechanism requiring only one manual correction each March.',
    specs: {
      caliber: 'MM-2501 Integrated Automatic',
      powerReserve: '72 hours',
      frequency: '28,800 vph (4 Hz)',
      waterResistance: '50m / 5 ATM',
      caseMaterial: '950 Platinum (Demo Spec)',
      crystal: 'Sapphire, Double Anti-Reflective',
      lugWidth: '20mm',
      thickness: '12.9mm',
      jewels: 38,
      functions: 'Hours, Minutes, Small Seconds, Tri-Compax Chronograph, Annual Calendar',
      caseback: 'Display Sapphire with 22k-Tone Rotor',
    },
  },
];

/**
 * Filter option constants shared across FilterSidebar, FilterDrawer, and ProductCatalog.
 */
export const FILTER_OPTIONS = {
  brands: ['Rolex', 'Omega', 'Cartier', 'Tissot', 'Seiko', 'Tudor'],
  movements: ['Automatic', 'Quartz', 'Manual'],
  conditions: ['New', 'Excellent', 'Good', 'Vintage'],
  materials: ['Stainless Steel', 'Gold', 'Titanium'],
  types: ['Dress', 'Diver', 'Chronograph', 'Field'],
};

/**
 * Reusable INR currency formatter using Indian digit grouping (e.g., ₹7,85,000).
 */
const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export function formatINR(amount) {
  return inrFormatter.format(amount);
}

/**
 * SAMPLE / DEMONSTRATION WATCH INVENTORY (Product Catalog route: /products)
 * -------------------------------------------------------------------------
 * These records are sample catalog entries created for frontend development
 * and UI demonstration until real boutique inventory is supplied.
 * No authenticity verification or provenance claims are made.
 */
export const WATCHES = [
  {
    id: 'rolex-datejust-36-champagne',
    brand: 'Rolex',
    model: 'Datejust 36 Champagne',
    name: 'Rolex Datejust 36 Champagne Dial',
    price: 785000,
    movement: 'Automatic',
    condition: 'Excellent',
    material: 'Gold',
    type: 'Dress',
    year: 2019,
    image: rolexDatejustImg,
    description:
      'Sample catalog listing featuring a classic 36mm gold dress silhouette with a fluted bezel, champagne sunburst dial, luminous baton indices, and matching three-piece link bracelet.',
  },
  {
    id: 'omega-speedmaster-professional',
    brand: 'Omega',
    model: 'Speedmaster Professional',
    name: 'Omega Speedmaster Professional Chronograph',
    price: 625000,
    movement: 'Manual',
    condition: 'New',
    material: 'Stainless Steel',
    type: 'Chronograph',
    year: 2025,
    image: omegaSpeedmasterImg,
    description:
      'Sample catalog listing showcasing a hand-wound steel chronograph with a matte black three-register dial, tachymeter bezel, and brushed multi-link bracelet.',
  },
  {
    id: 'cartier-tank-louis',
    brand: 'Cartier',
    model: 'Tank Louis',
    name: 'Cartier Tank Louis Rectangular',
    price: 1080000,
    movement: 'Manual',
    condition: 'Vintage',
    material: 'Gold',
    type: 'Dress',
    year: 1986,
    image: cartierTankImg,
    description:
      'Sample catalog listing representing an iconic rectangular gold dress watch with painted Roman numerals, railroad minute track, and black leather strap.',
  },
  {
    id: 'tudor-black-bay-58',
    brand: 'Tudor',
    model: 'Black Bay Fifty-Eight',
    name: 'Tudor Black Bay Fifty-Eight Gilt Diver',
    price: 375000,
    movement: 'Automatic',
    condition: 'Excellent',
    material: 'Stainless Steel',
    type: 'Diver',
    year: 2023,
    image: tudorBlackBayImg,
    description:
      'Sample catalog listing depicting a compact heritage dive watch with warm gilt bezel markings, angular hour hand, matte black dial, and riveted steel bracelet.',
  },
  {
    id: 'seiko-alpinist-spb121',
    brand: 'Seiko',
    model: 'Alpinist SPB121',
    name: 'Seiko Alpinist SPB121 Green Field',
    price: 64000,
    movement: 'Automatic',
    condition: 'New',
    material: 'Stainless Steel',
    type: 'Field',
    year: 2024,
    image: seikoAlpinistImg,
    description:
      'Sample catalog listing inspired by mountain field watches, pairing a deep forest sunburst dial with gold-toned indices, internal compass ring, and saddle-brown leather strap.',
  },
  {
    id: 'tissot-prx-quartz-40',
    brand: 'Tissot',
    model: 'PRX Quartz 40',
    name: 'Tissot PRX Quartz 40 Integrated Steel',
    price: 38500,
    movement: 'Quartz',
    condition: 'Good',
    material: 'Stainless Steel',
    type: 'Dress',
    year: 2022,
    image: tissotPrxImg,
    description:
      'Sample catalog listing of a slim 1970s-inspired tonneau steel watch with a textured champagne-silver waffle dial and seamlessly integrated tapered bracelet.',
  },
  {
    id: 'rolex-submariner-5513',
    brand: 'Rolex',
    model: 'Submariner No-Date 5513',
    name: 'Rolex Submariner No-Date 5513 Vintage',
    price: 1140000,
    movement: 'Automatic',
    condition: 'Vintage',
    material: 'Stainless Steel',
    type: 'Diver',
    year: 1978,
    image: rolexSubmarinerImg,
    description:
      'Sample catalog listing highlighting a vintage no-date diver aesthetic with a softly faded matte bezel insert, warm cream dial markers, and brushed steel bracelet.',
  },
  {
    id: 'omega-seamaster-aqua-terra',
    brand: 'Omega',
    model: 'Seamaster Aqua Terra',
    name: 'Omega Seamaster Aqua Terra Titanium',
    price: 540000,
    movement: 'Automatic',
    condition: 'Excellent',
    material: 'Titanium',
    type: 'Diver',
    year: 2023,
    image: omegaSeamasterImg,
    description:
      'Sample catalog listing for a lightweight brushed titanium sports-diver featuring a slate-blue horizontally textured dial, luminous wedge markers, and clean bezel profile.',
  },
  {
    id: 'seiko-prospex-spb143',
    brand: 'Seiko',
    model: 'Prospex SPB143',
    name: 'Seiko Prospex SPB143 Charcoal Diver',
    price: 118000,
    movement: 'Automatic',
    condition: 'Good',
    material: 'Stainless Steel',
    type: 'Diver',
    year: 2021,
    image: seikoProspexImg,
    description:
      'Sample catalog listing of a utilitarian charcoal sunburst steel diver with bold applied indices, unidirectional timing bezel, and everyday brushed bracelet.',
  },
];

/**
 * Min/max price bounds rounded nicely for the dual-range slider.
 */
export const PRICE_BOUNDS = [
  Math.floor(Math.min(...WATCHES.map((w) => w.price)) / 5000) * 5000,
  Math.ceil(Math.max(...WATCHES.map((w) => w.price)) / 5000) * 5000,
];

/**
 * Helper to look up a single watch by ID across both shared and catalog datasets.
 */
export function getWatchById(id) {
  return (
    watches.find((watch) => watch.id === id) ||
    WATCHES.find((watch) => watch.id === id) ||
    null
  );
}

/**
 * Unique category list derived from the shared dataset.
 */
export const watchCategories = Array.from(new Set(watches.map((watch) => watch.category)));

export default watches;
