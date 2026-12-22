export type GraphicDesignCategory =
  | 'All'
  | 'Brand Identity'
  | 'Packaging'
  | 'Merchandise'
  | 'Print & Collateral'
  | 'Posters & Outdoor'
  | 'Presentation';

export interface GraphicDesignItem {
  id: string;
  slideNumber: number;
  src: string;
  title: string;
  category: Exclude<GraphicDesignCategory, 'All'>;
  caption: string;
  accent: 'blue' | 'rose';
  featured?: boolean;
}

export const GRAPHIC_DESIGN_CATEGORIES: GraphicDesignCategory[] = [
  'All',
  'Brand Identity',
  'Packaging',
  'Merchandise',
  'Print & Collateral',
  'Posters & Outdoor',
  'Presentation',
];

export const BULL_GYM_META = {
  brand: 'Bull Gym',
  role: 'Brand Designer',
  scope: 'Brand Identity · Packaging · Merchandise · Campaigns',
  industry: 'Fitness & Strength',
  year: '2025',
  summary:
    'End-to-end visual identity and graphic design system for Bull Gym — built around raw power, strength, and bold amber-on-obsidian contrast across logo craft, typography, packaging, apparel, print collateral, and outdoor advertising.',
  heroImage: '/assets/aistudio/MacBook_Pro_16__-_7_e8aad4ac.jpg',
  palette: ['#FFAC05', '#1D1D1D', '#858383', '#FFFFFF'],
};

/**
 * Complete collection of all 34 uploaded Bull Gym brand presentation slides.
 * Ordered so signature hero mockups lead the grid while chapter dividers close it cleanly.
 */
export const GRAPHIC_DESIGN_ITEMS: GraphicDesignItem[] = [
  // --- Signature Featured Mockups ---
  {
    id: 'bg-07',
    slideNumber: 7,
    src: '/assets/aistudio/MacBook_Pro_16__-_7_e8aad4ac.jpg',
    title: 'Battle Rope Campaign Key Visual',
    category: 'Brand Identity',
    caption: 'Primary brand lockup paired with high-contrast monochrome training photography.',
    accent: 'blue',
    featured: true,
  },
  {
    id: 'bg-40',
    slideNumber: 40,
    src: '/assets/aistudio/MacBook_Pro_16__-_40_6b2756f7.jpg',
    title: 'Large-Format Outdoor Billboard',
    category: 'Posters & Outdoor',
    caption: 'High-impact architectural billboard combining apparel visuals and bold amber framing.',
    accent: 'rose',
    featured: true,
  },
  {
    id: 'bg-35',
    slideNumber: 35,
    src: '/assets/aistudio/MacBook_Pro_16__-_35_e43ad8ed.jpg',
    title: 'Dual-Tone Gym Duffel Bags',
    category: 'Merchandise',
    caption: 'Matte black and signature amber duffel pair wrapped with the custom horn repeat pattern.',
    accent: 'blue',
    featured: true,
  },
  {
    id: 'bg-23',
    slideNumber: 23,
    src: '/assets/aistudio/MacBook_Pro_16__-_23_e01e8177.jpg',
    title: 'Protein Bar Packaging Series',
    category: 'Packaging',
    caption: 'Retail snack wrapper design highlighting bold typography, product photography, and horn motif.',
    accent: 'rose',
    featured: true,
  },
  {
    id: 'bg-38',
    slideNumber: 38,
    src: '/assets/aistudio/MacBook_Pro_16__-_38_9cec925b.jpg',
    title: 'Urban Lightbox City Poster',
    category: 'Posters & Outdoor',
    caption: 'Nighttime street-level backlit poster showcasing the Chennai flagship identity.',
    accent: 'blue',
    featured: true,
  },
  {
    id: 'bg-20',
    slideNumber: 20,
    src: '/assets/aistudio/MacBook_Pro_16__-_20_a8658198.jpg',
    title: 'Fitness Guidebook & Editorial Layout',
    category: 'Print & Collateral',
    caption: 'Multi-spread printed workout book uniting amber covers, horn graphics, and crisp grid typography.',
    accent: 'rose',
    featured: true,
  },

  // --- Brand Identity ---
  {
    id: 'bg-05',
    slideNumber: 5,
    src: '/assets/aistudio/MacBook_Pro_16__-_5_cbfc1e0e.jpg',
    title: 'Facade Signage & Visual Collage',
    category: 'Brand Identity',
    caption: '3D corrugated facade logo installation paired with curated black-and-white gym photography.',
    accent: 'blue',
  },
  {
    id: 'bg-06',
    slideNumber: 6,
    src: '/assets/aistudio/MacBook_Pro_16__-_6_3e0a6f32.jpg',
    title: 'Logo Creation Process',
    category: 'Brand Identity',
    caption: 'Concept breakdown merging the symbolic bull horn mark with custom display lettering.',
    accent: 'rose',
  },
  {
    id: 'bg-08',
    slideNumber: 8,
    src: '/assets/aistudio/MacBook_Pro_16__-_8_fc6ee28b.jpg',
    title: 'Typography System — Roboto',
    category: 'Brand Identity',
    caption: 'Primary sans-serif type specimen detailing uppercase, lowercase, and numeric weights.',
    accent: 'blue',
  },
  {
    id: 'bg-09',
    slideNumber: 9,
    src: '/assets/aistudio/MacBook_Pro_16__-_9_82c0c145.jpg',
    title: 'Brand Color Palette',
    category: 'Brand Identity',
    caption: 'Four-color system pairing vibrant amber (#FFAC05), charcoal (#1D1D1D), slate gray, and white.',
    accent: 'rose',
  },
  {
    id: 'bg-10',
    slideNumber: 10,
    src: '/assets/aistudio/MacBook_Pro_16__-_10_d9897fd1.jpg',
    title: 'Signature Branding Pattern',
    category: 'Brand Identity',
    caption: 'Seamless geometric pattern derived from the bull horn emblem for packaging and apparel.',
    accent: 'blue',
  },
  {
    id: 'bg-11',
    slideNumber: 11,
    src: '/assets/aistudio/MacBook_Pro_16__-_11_1db63350.jpg',
    title: 'Mobile App Icon Mockup',
    category: 'Brand Identity',
    caption: 'High-contrast amber iOS app icon optimized for instant recognition on mobile home screens.',
    accent: 'rose',
  },
  {
    id: 'bg-13',
    slideNumber: 13,
    src: '/assets/aistudio/MacBook_Pro_16__-_13_cc1d8fee.jpg',
    title: 'Art Direction Moodboard',
    category: 'Brand Identity',
    caption: 'Pinned visual board uniting metallic textures, athletic photography, and motivational copy.',
    accent: 'blue',
  },
  {
    id: 'bg-14',
    slideNumber: 14,
    src: '/assets/aistudio/MacBook_Pro_16__-_14_c8402de2.jpg',
    title: 'Exterior Blade Signage',
    category: 'Brand Identity',
    caption: 'Weathered steel projecting wall sign mounted against a bold yellow architectural facade.',
    accent: 'rose',
  },

  // --- Packaging ---
  {
    id: 'bg-25',
    slideNumber: 25,
    src: '/assets/aistudio/MacBook_Pro_16__-_25_989db0ef.jpg',
    title: 'Supplement & Creatine Lineup',
    category: 'Packaging',
    caption: 'Cohesive family packaging for whey protein tubs, energy drink cartons, and creatine containers.',
    accent: 'blue',
  },
  {
    id: 'bg-27',
    slideNumber: 27,
    src: '/assets/aistudio/MacBook_Pro_16__-_27_77436e16.jpg',
    title: 'Energy Drink Sports Bottle',
    category: 'Packaging',
    caption: 'Metallic amber hydration bottle featuring crisp splash imagery and bold athletic typography.',
    accent: 'rose',
  },
  {
    id: 'bg-28',
    slideNumber: 28,
    src: '/assets/aistudio/MacBook_Pro_16__-_28_87b54dec.jpg',
    title: 'Performance Face Cream Packaging',
    category: 'Packaging',
    caption: 'Minimalist squeeze tube, black jar, and outer retail carton carrying the horn icon.',
    accent: 'blue',
  },
  {
    id: 'bg-22',
    slideNumber: 22,
    src: '/assets/aistudio/MacBook_Pro_16__-_22_535ca1d7.jpg',
    title: 'Workout Vinyl Record & Sleeve',
    category: 'Packaging',
    caption: 'Collector-edition translucent amber vinyl disc and matte black textured jacket.',
    accent: 'rose',
  },

  // --- Merchandise ---
  {
    id: 'bg-30',
    slideNumber: 30,
    src: '/assets/aistudio/MacBook_Pro_16__-_30_89c95ba6.jpg',
    title: 'Athletic Performance T-Shirt',
    category: 'Merchandise',
    caption: 'Crisp white training tee accented with a diagonal horn pattern, amber wordmark, and hem tag.',
    accent: 'blue',
  },
  {
    id: 'bg-31',
    slideNumber: 31,
    src: '/assets/aistudio/MacBook_Pro_16__-_31_2574f53a.jpg',
    title: 'Knit Branded Beanies',
    category: 'Merchandise',
    caption: 'Amber ribbed beanies finished with woven side labels, embroidery, and repeating horn trim.',
    accent: 'rose',
  },
  {
    id: 'bg-32',
    slideNumber: 32,
    src: '/assets/aistudio/MacBook_Pro_16__-_32_1304e58c.jpg',
    title: 'Retail Shopping Paper Bags',
    category: 'Merchandise',
    caption: 'Textured amber watercolor shopping bags designed for in-gym merchandise and supplement retail.',
    accent: 'blue',
  },
  {
    id: 'bg-34',
    slideNumber: 34,
    src: '/assets/aistudio/MacBook_Pro_16__-_34_02c3d2b9.jpg',
    title: 'Cotton Drawstring Gym Bag',
    category: 'Merchandise',
    caption: 'Natural canvas cinch sack featuring screen-printed emblem graphics and yellow rope cords.',
    accent: 'rose',
  },
  {
    id: 'bg-36',
    slideNumber: 36,
    src: '/assets/aistudio/MacBook_Pro_16__-_36_fab3d19a.jpg',
    title: 'Branded Energy Coffee Cup',
    category: 'Merchandise',
    caption: 'Takeaway pre-workout coffee cup wrapped in amber matte stock with minimal repeating rim copy.',
    accent: 'blue',
  },

  // --- Print & Collateral ---
  {
    id: 'bg-19',
    slideNumber: 19,
    src: '/assets/aistudio/MacBook_Pro_16__-_19_aad0af1f.jpg',
    title: 'Metallic Amber Business Cards',
    category: 'Print & Collateral',
    caption: 'Front-and-back foil-textured stationery featuring the emblem mark, pattern, and contact details.',
    accent: 'rose',
  },
  {
    id: 'bg-16',
    slideNumber: 16,
    src: '/assets/aistudio/MacBook_Pro_16__-_16_66e40b96.jpg',
    title: 'Tri-Fold Marketing Brochure',
    category: 'Print & Collateral',
    caption: 'Three-panel promotional mailer balancing athlete photography, crisp copy, and the yellow motif.',
    accent: 'blue',
  },
  {
    id: 'bg-18',
    slideNumber: 18,
    src: '/assets/aistudio/MacBook_Pro_16__-_18_f93765bd.jpg',
    title: 'Debossed Coasters & Gift Box',
    category: 'Print & Collateral',
    caption: 'Recycled natural-fiber beverage coasters pressed with black and amber ink in a kraft box.',
    accent: 'rose',
  },

  // --- Posters & Outdoor ---
  {
    id: 'bg-39',
    slideNumber: 39,
    src: '/assets/aistudio/MacBook_Pro_16__-_39_05e3c5da.jpg',
    title: 'Bus Shelter Transit Poster',
    category: 'Posters & Outdoor',
    caption: 'Street-side outdoor campaign poster designed for quick legibility from passing traffic.',
    accent: 'blue',
  },

  // --- Presentation Chapters & Brief ---
  {
    id: 'bg-04',
    slideNumber: 4,
    src: '/assets/aistudio/MacBook_Pro_16__-_4_184f407b.jpg',
    title: 'Project Overview & Design Brief',
    category: 'Presentation',
    caption: 'Introduction outlining Bull Gym brand scope, industry positioning, and core visual goals.',
    accent: 'rose',
  },
  {
    id: 'bg-03',
    slideNumber: 3,
    src: '/assets/aistudio/MacBook_Pro_16__-_3_002a83d3.jpg',
    title: 'Design Chapters Index',
    category: 'Presentation',
    caption: 'Deck roadmap spanning Logo, Branding Materials, Packaging, Merchandise, and Poster Design.',
    accent: 'blue',
  },
  {
    id: 'bg-12',
    slideNumber: 12,
    src: '/assets/aistudio/MacBook_Pro_16__-_12_418509c2.jpg',
    title: 'Chapter Cover — Logo Design',
    category: 'Presentation',
    caption: 'Section divider introducing the Bull Gym mark exploration and visual identity foundations.',
    accent: 'rose',
  },
  {
    id: 'bg-17',
    slideNumber: 17,
    src: '/assets/aistudio/MacBook_Pro_16__-_17_f4e7ca6c.jpg',
    title: 'Chapter Cover — Branding Materials',
    category: 'Presentation',
    caption: 'Section divider for business cards, brochures, coasters, and editorial collateral.',
    accent: 'blue',
  },
  {
    id: 'bg-21',
    slideNumber: 21,
    src: '/assets/aistudio/MacBook_Pro_16__-_21_76ff70e7.jpg',
    title: 'Chapter Cover — Packaging Design',
    category: 'Presentation',
    caption: 'Section divider introducing supplement tubs, bars, hydration bottles, and grooming items.',
    accent: 'rose',
  },
  {
    id: 'bg-29',
    slideNumber: 29,
    src: '/assets/aistudio/MacBook_Pro_16__-_29_b99b15cd.jpg',
    title: 'Chapter Cover — Merchandise Design',
    category: 'Presentation',
    caption: 'Section divider covering apparel, headwear, bags, and branded lifestyle accessories.',
    accent: 'blue',
  },
  {
    id: 'bg-37',
    slideNumber: 37,
    src: '/assets/aistudio/MacBook_Pro_16__-_37_caf2ef33.jpg',
    title: 'Chapter Cover — Poster Design',
    category: 'Presentation',
    caption: 'Section divider introducing urban lightboxes, transit posters, and billboard advertising.',
    accent: 'rose',
  },
];
