import type { BrassDecorSubcategoryMeta, ContactInfoPlaceholder, Product } from '../types';

export const BRASS_DECOR_SUBCATEGORIES: BrassDecorSubcategoryMeta[] = [
  { id: 'decorative-mirrors', label: 'Decorative Mirrors' },
  { id: 'hanging-lamps', label: 'Hanging Lamps' },
  { id: 'vases-urns', label: 'Vases & Urns' },
  { id: 'bowls-centrepieces', label: 'Bowls & Centrepieces' },
  { id: 'sculptures-objects', label: 'Sculptures & Decorative Objects' },
];

export const PRODUCTS_DATA: Product[] = [
  // --- 1. LUXURY BATHTUBS (Preserved) ---
  {
    id: 'bt-01',
    name: 'Aurelia Freestanding Brass Bathtub',
    category: 'bathtubs',
    categoryLabel: 'Luxury Bathtubs',
    tagline: 'Hand-finished solid brass freestanding bathtub',
    shortDescription:
      'A double-ended freestanding bathtub crafted from solid brass with gently curved rims and an ergonomic contour.',
    fullDescription:
      'The Aurelia bathtub features a generous soaking depth and a smooth contoured interior. Formed from sheet brass with hand-finished surfaces, it serves as a luxurious centerpiece for residential master suites and boutique hotel bathrooms.',
    material: 'Solid Brass',
    finishOptions: ['Polished Brass', 'Satin Brushed Brass', 'Antique Patina'],
    dimensionsPlaceholder: 'Approx. 1750 mm (L) × 800 mm (W) × 720 mm (H) [Customizable]',
    weightPlaceholder: 'Approx. 55 – 65 kg [Verification on order]',
    leadTimePlaceholder: 'Production upon order confirmation',
    imageUrl:
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1000&q=80',
    badge: 'Popular',
    featured: true,
  },
  {
    id: 'bt-02',
    name: 'Veritas Hammered Copper Bathtub',
    category: 'bathtubs',
    categoryLabel: 'Luxury Bathtubs',
    tagline: 'Deep soaking tub in hand-hammered pure copper',
    shortDescription:
      'A traditional bateau bathtub crafted from copper with a textured hammered exterior and excellent heat retention.',
    fullDescription:
      'The Veritas bathtub combines traditional metal hammering with a comfortable double-ended profile. Available with a raw or lacquered copper exterior and optional interior tinning or nickel finish.',
    material: 'Pure Copper',
    finishOptions: ['Natural Copper', 'Antique Patina', 'Nickel Interior / Copper Exterior'],
    dimensionsPlaceholder: 'Approx. 1700 mm (L) × 760 mm (W) × 690 mm (H) [Customizable]',
    weightPlaceholder: 'Approx. 48 – 58 kg [Verification on order]',
    leadTimePlaceholder: 'Production upon order confirmation',
    imageUrl:
      'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1000&q=80',
    badge: 'Signature',
    featured: true,
  },
  {
    id: 'bt-03',
    name: 'Serena Contemporary Brass Bathtub',
    category: 'bathtubs',
    categoryLabel: 'Luxury Bathtubs',
    tagline: 'Clean-lined architectural brass soaking tub',
    shortDescription:
      'A sleek, minimalist bathtub designed for modern luxury bathrooms with a grounded plinth base.',
    fullDescription:
      'The Serena bathtub offers a contemporary aesthetic with clean geometric lines, providing a warm metallic focus in modern architectural spaces. Custom dimensions and rim styles available on request.',
    material: 'Solid Brass',
    finishOptions: ['Satin Brushed Brass', 'Matte Bronze', 'Polished Brass'],
    dimensionsPlaceholder: 'Approx. 1650 mm (L) × 780 mm (W) × 600 mm (H) [Customizable]',
    weightPlaceholder: 'Approx. 52 – 62 kg [Verification on order]',
    leadTimePlaceholder: 'Production upon order confirmation',
    imageUrl:
      'https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1000&q=80',
    featured: true,
  },

  // --- 2. WASH BASINS (Distinct Bathroom Category) ---
  {
    id: 'wb-01',
    name: 'Solari Hand-Hammered Brass Countertop Basin',
    category: 'wash-basins',
    categoryLabel: 'Wash Basins',
    tagline: 'Sculptural vessel basin in hand-hammered brass',
    shortDescription:
      'Round vessel basin crafted from solid spun brass with fine dimpled hammer texturing and a softly bevelled lip.',
    fullDescription:
      'Designed as an artisanal bathroom centerpiece for luxury powder rooms and vanity suites. Each basin is hand-beaten by skilled metal craftsmen, providing an organic warmth and tactile depth.',
    material: 'Solid Brass',
    finishOptions: ['Warm Satin Brass', 'Antique Burnished Patina', 'Polished Natural Brass'],
    dimensionsPlaceholder: 'Approx. 420 mm (Dia) × 150 mm (H) [Illustrative sample spec]',
    weightPlaceholder: 'Approx. 5 – 7 kg [Verification on order]',
    leadTimePlaceholder: 'Production upon order confirmation',
    imageUrl:
      'https://images.unsplash.com/photo-1584622781564-1d987f7333c1?auto=format&fit=crop&w=1000&q=80',
    badge: 'Illustrative Sample',
    featured: true,
  },
  {
    id: 'wb-02',
    name: 'Kyra Architectural Copper Vanity Basin',
    category: 'wash-basins',
    categoryLabel: 'Wash Basins',
    tagline: 'Oval countertop wash basin in virgin hand-formed copper',
    shortDescription:
      'An elongated oval countertop basin with smooth interior contours and natural oxidation protection.',
    fullDescription:
      'Crafted from virgin copper sheets with seamless joints, the Kyra basin pairs harmoniously with marble vanities and freestanding bath fixtures. Custom drainage hole drillings accommodated to international plumbing standards.',
    material: 'Pure Copper',
    finishOptions: ['Natural Brushed Copper', 'Dark Antique Patina', 'Tin-Lined Interior'],
    dimensionsPlaceholder: 'Approx. 540 mm (L) × 380 mm (W) × 140 mm (H) [Illustrative sample spec]',
    weightPlaceholder: 'Approx. 6 – 8 kg [Verification on order]',
    leadTimePlaceholder: 'Production upon order confirmation',
    imageUrl:
      'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1000&q=80',
    badge: 'Illustrative Sample',
    featured: true,
  },

  // --- 3. BRASS DÉCOR (Preserved 3 items + 3 sample items covering subcategories) ---
  // Subcategory: Vases & Urns (Preserved bd-01)
  {
    id: 'bd-01',
    name: 'Elysian Hammered Brass Urn',
    category: 'brass-decor',
    categoryLabel: 'Brass Décor',
    subcategory: 'vases-urns',
    subcategoryLabel: 'Vases & Urns',
    tagline: 'Floor-standing hammered brass statement vessel',
    shortDescription:
      'A substantial decorative urn featuring rhythmic dimpled hammer marks, ideal for entrance halls and living spaces.',
    fullDescription:
      'Crafted from spun brass and textured by hand, the Elysian Urn brings warm reflections and artisan character to luxury interiors. Available in polished or aged antique finishes.',
    material: 'Solid Brass',
    finishOptions: ['Antique Burnished Brass', 'Polished Gold', 'Dark Bronze'],
    dimensionsPlaceholder: 'Approx. 450 mm (Dia) × 850 mm (H) [Custom sizes available]',
    weightPlaceholder: 'Approx. 12 – 15 kg',
    leadTimePlaceholder: 'Stock available / batch on order',
    imageUrl:
      'https://images.unsplash.com/photo-1540518614846-7ede433c4ef7?auto=format&fit=crop&w=1000&q=80',
    badge: 'Best Seller',
    featured: true,
  },

  // Subcategory: Sculptures & Decorative Objects (Preserved bd-02)
  {
    id: 'bd-02',
    name: 'Kallisto Architectural Brass Planters',
    category: 'brass-decor',
    categoryLabel: 'Brass Décor',
    subcategory: 'sculptures-objects',
    subcategoryLabel: 'Sculptures & Decorative Objects',
    tagline: 'Nested cylindrical planters in satin brushed brass',
    shortDescription:
      'Clean architectural planters designed with protective interior lining and warm brushed brass exterior.',
    fullDescription:
      'Designed for upscale hospitality lobbies, penthouses, and covered patios. Available in individual pieces or nested sets of 3 to suit diverse interior landscape designs.',
    material: 'Solid Brass with Clear Protective Coating',
    finishOptions: ['Brushed Brass', 'Matte Gold', 'Aged Patina'],
    dimensionsPlaceholder: 'Set of 3: Small (300mm), Medium (450mm), Large (600mm)',
    weightPlaceholder: 'Approx. 18 kg (Full Set)',
    leadTimePlaceholder: 'Stock available / batch on order',
    imageUrl:
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80',
    featured: true,
  },

  // Subcategory: Bowls & Centrepieces (Preserved bd-03)
  {
    id: 'bd-03',
    name: 'Vesper Geometric Brass Centerpiece',
    category: 'brass-decor',
    categoryLabel: 'Brass Décor',
    subcategory: 'bowls-centrepieces',
    subcategoryLabel: 'Bowls & Centrepieces',
    tagline: 'Faceted decorative bowl in hand-finished brass',
    shortDescription:
      'A low-profile sculptural brass bowl suited for dining tables, reception desks, and credenzas.',
    fullDescription:
      'Cast and hand-finished with subtle facet angles, the Vesper bowl catches natural light gracefully. Can serve as a fruit bowl, display dish, or standalone decorative art piece.',
    material: 'Cast Solid Brass',
    finishOptions: ['Hand-Polished Brass', 'Satin Brass', 'Dark Bronze'],
    dimensionsPlaceholder: 'Approx. 520 mm (L) × 340 mm (W) × 120 mm (H)',
    weightPlaceholder: 'Approx. 7.5 kg',
    leadTimePlaceholder: 'Standard stock / order on schedule',
    imageUrl:
      'https://images.unsplash.com/photo-1595514535415-dae92493f69e?auto=format&fit=crop&w=1000&q=80',
    badge: 'Artisan',
    featured: true,
  },

  // Subcategory: Decorative Mirrors (Illustrative Sample)
  {
    id: 'bd-04',
    name: 'Oriana Hand-Forged Brass Wall Mirror',
    category: 'brass-decor',
    categoryLabel: 'Brass Décor',
    subcategory: 'decorative-mirrors',
    subcategoryLabel: 'Decorative Mirrors',
    tagline: 'Architectural wall mirror with hand-finished solid brass surround',
    shortDescription:
      'Statement wall mirror framed in solid hand-welded brass with a deep shadow-line profile and bevelled plate glass.',
    fullDescription:
      'Engineered for luxury residential foyers, vanity areas, and hospitality suites. The heavy-gauge brass frame is hand-brushed and sealed with an invisible protective lacquer to prevent oxidation.',
    material: 'Solid Brass Frame with High-Clarity Bevelled Mirror Glass',
    finishOptions: ['Satin Brushed Brass', 'Antique Burnished Gold', 'Matte Bronze'],
    dimensionsPlaceholder: 'Approx. 900 mm (Dia) × 35 mm (D) [Illustrative sample spec]',
    weightPlaceholder: 'Approx. 14 – 17 kg [Verification on order]',
    leadTimePlaceholder: 'Batch on order / custom sizes available',
    imageUrl:
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80',
    badge: 'Illustrative Sample',
    featured: true,
  },

  // Subcategory: Hanging Lamps (Illustrative Sample)
  {
    id: 'bd-05',
    name: 'Astraea Hand-Hammered Brass Pendant Lamp',
    category: 'brass-decor',
    categoryLabel: 'Brass Décor',
    subcategory: 'hanging-lamps',
    subcategoryLabel: 'Hanging Lamps',
    tagline: 'Warm ambient hanging pendant shade spun in solid brass',
    shortDescription:
      'Conical pendant lamp spun from solid sheet brass featuring an artisanal dimpled hammered interior for radiant illumination.',
    fullDescription:
      'Designed for dining installations, kitchen islands, and hotel lounges. The reflective hand-hammered inner surface disperses warm ambient glow, while the exterior presents a refined satin or antiqued patina.',
    material: 'Solid Brass (Decorative Shade & Ceiling Rose; electrical fittings standard)',
    finishOptions: ['Polished Brass Interior with Matte Black Exterior', 'All Satin Brass', 'Antique Patina'],
    dimensionsPlaceholder: 'Approx. 380 mm (Dia) × 320 mm (H) [Illustrative sample spec]',
    weightPlaceholder: 'Approx. 3.2 – 4.5 kg [Verification on order]',
    leadTimePlaceholder: 'Batch on order / custom drops available',
    imageUrl:
      'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1000&q=80',
    badge: 'Illustrative Sample',
    featured: true,
  },
];

export const CONTACT_PLACEHOLDERS: ContactInfoPlaceholder = {
  division: 'Gauri Exports — Domestic & International Sales',
  email: '[Pending: export@gauriexports.com]',
  phonePlaceholder: '[Phone / WhatsApp: To be updated]',
  addressPlaceholder: '[Manufacturing & Export Office: India — Verification pending]',
};
