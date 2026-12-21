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
 * SAMPLE / DEMONSTRATION WATCH INVENTORY
 * -------------------------------------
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
