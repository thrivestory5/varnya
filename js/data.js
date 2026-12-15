/* ==========================================================================
   VARNYA — THE FINEST TOUCH
   Verified Brand Catalog, Rituals, Journal & FAQ Data
   ========================================================================== */

export const BRAND = {
  name: 'Varnya',
  tagline: 'The Finest Touch',
  subTagline: 'Excellence in Every Detail',
  email: 'hello@varnyathefinesttouch.com',
  whatsappNumber: '6287762997429',
  whatsappDisplay: '+62 877-6299-7429',
  socials: {
    instagram: 'https://www.instagram.com/varnyathefinesttouch',
    tiktok: 'https://www.tiktok.com/@varnyathefinesttouch',
    youtube: 'https://youtube.com/@varnyathefinesttouch',
    facebook: 'https://www.facebook.com/share/1D78MezW2V/'
  }
};

export const PRODUCTS = [
  {
    id: 'pure-cleanser',
    step: '01',
    name: 'Pure Cleanser',
    image: 'assets/images/products/pure-cleanser.jpg',
    subtitle: 'Daily Barrier-Kind Wash',
    volume: '100 ml / 3.38 fl. oz.',
    price: null,
    priceFormatted: 'To Be Announced Soon',
    time: ['AM', 'PM'],
    texture: 'Silky cushion gel-foam that rinses clean without stripping natural lipids.',
    summary: 'A gentle everyday facial cleanser formulated to lift impurities, excess sebum, and light residue while preserving skin comfort.',
    keyActives: ['Niacinamide', 'Panthenol (B5)', 'Alpha-Arbutin', 'Clair Blanche III', 'Aloe Vera', 'Phospholipids & Sphingolipids'],
    inci: 'Aqua, Sodium Laureth Sulfate, Cocamidopropyl Betaine, Glycerin, Niacinamide, Panthenol, Alpha-Arbutin, Aloe Barbadensis Leaf Extract, Phospholipids, Sphingolipids, Paeonia Suffruticosa Root Extract, Scutellaria Baicalensis Root Extract, Saxifraga Sarmentosa Extract, Acetyl Tyrosine, Arbutin, Glutathione, Aminopropyl Ascorbyl Phosphate.',
    usageTip: 'Massage onto damp skin for 30 seconds morning and night, then rinse with lukewarm water.'
  },
  {
    id: 'essence-toner',
    step: '02',
    name: 'Essence Toner',
    image: 'assets/images/products/essence-toner.jpg',
    subtitle: 'Hydrating Peptide Preparation',
    volume: '100 ml / 3.38 fl. oz.',
    price: null,
    priceFormatted: 'To Be Announced Soon',
    time: ['AM', 'PM'],
    texture: 'Weightless, cushiony water-essence that absorbs in seconds with a dewy finish.',
    summary: 'A hydrating and brightening preparation step that replenishes moisture post-cleansing and primes skin for targeted actives.',
    keyActives: ['D-Panthenol', 'Honey Ferment Filtrate', 'Copper Tripeptide-1', 'Multi-Peptide Complex', 'Niacinamide'],
    inci: 'Aqua, Glycerin, Niacinamide, Panthenol, Lactobacillus/Honey Ferment Filtrate, Copper Tripeptide-1, Acetyl Hexapeptide-8, Palmitoyl Tripeptide-1, Sodium Hyaluronate, Allantoin.',
    usageTip: 'Press gently into clean skin with palms or a soft cotton pad before serum.'
  },
  {
    id: 'active-serum',
    step: '03',
    name: 'Active Serum',
    image: 'assets/images/products/active-serum.jpg',
    subtitle: 'Concentrated Radiance & Tone',
    volume: '20 ml / 0.67 fl. oz.',
    price: null,
    priceFormatted: 'To Be Announced Soon',
    time: ['AM', 'PM'],
    texture: 'Fast-absorbing satin serum with zero tackiness under moisturizer or sunscreen.',
    summary: 'A concentrated daily serum pairing brightening actives with multi-weight hydration to refine tone, clarity, and bounce.',
    keyActives: ['Niacinamide', 'Tranexamic Acid', 'Alpha-Arbutin', 'Copper Tripeptide-1', 'Milk Protein', 'Multi Hyaluronic Acid'],
    inci: 'Aqua, Niacinamide, Tranexamic Acid, Alpha-Arbutin, Copper Tripeptide-1, Hydrolyzed Milk Protein, Sodium Hyaluronate, Hydrolyzed Hyaluronic Acid, Sodium Acetylated Hyaluronate, Panthenol.',
    usageTip: 'Apply 2–3 drops across face and neck morning and evening before cream.'
  },
  {
    id: 'day-guard-cream',
    step: '04',
    name: 'Day Guard Cream',
    image: 'assets/images/products/day-guard-cream.jpg',
    subtitle: 'Daytime Moisture & UV Defense',
    volume: '10 gr / 0.338 fl. oz.',
    price: null,
    priceFormatted: 'To Be Announced Soon',
    time: ['AM'],
    texture: 'Breathable, velvety day emulsion that sits seamlessly beneath makeup.',
    summary: 'A protective daytime moisturizer uniting Ectoin, Chromabright®, and UV filters to shield skin against daily environmental stress.',
    keyActives: ['Chromabright®', 'Ectoin', 'Niacinamide', 'Multi Hyaluronic Acid', 'Peptides', 'UV Filters'],
    inci: 'Aqua, Ethylhexyl Methoxycinnamate, Titanium Dioxide, Niacinamide, Ectoin, Dimethylmethoxy Chromanyl Palmitate (Chromabright®), Sodium Hyaluronate, Palmitoyl Tripeptide-1, Glycerin.',
    usageTip: 'Smooth evenly over face and neck as the final step of your morning skincare ritual.'
  },
  {
    id: 'night-repair-cream',
    step: '05',
    name: 'Night Repair Cream',
    image: 'assets/images/products/night-repair-cream.jpg',
    subtitle: 'Overnight Retinal & Ceramide Renewal',
    volume: '10 gr / 0.338 fl. oz.',
    price: null,
    priceFormatted: 'To Be Announced Soon',
    time: ['PM'],
    texture: 'Cocooning, non-greasy night cream engineered for overnight barrier comfort.',
    summary: 'An intensive overnight treatment combining Retinal with Ceramide Complex and Vitamin C to support smoother texture by morning.',
    keyActives: ['Retinal', 'Ceramide Complex', 'Chromabright®', 'Vitamin C (AA2G/AAP)', 'Tranexamic Acid', 'Alpha-Arbutin'],
    inci: 'Aqua, Retinal, Ceramide NP, Ceramide AP, Ceramide EOP, Aminopropyl Ascorbyl Phosphate, Niacinamide, Tranexamic Acid, Alpha-Arbutin, Dimethylmethoxy Chromanyl Palmitate, Phytosphingosine, Cholesterol.',
    usageTip: 'Apply a pea-sized amount in the evening. Introduce 2–3 nights weekly if new to Retinal.'
  }
];

export const COMPLETE_SET = {
  id: 'complete-set',
  name: 'Varnya Complete Ritual Set',
  subtitle: 'All 5 Full-Size Essentials (AM & PM)',
  price: null,
  priceFormatted: 'To Be Announced Soon'
};

export const JOURNAL_ARTICLES = [
  {
    id: 'art-of-everyday-care',
    category: 'RITUAL',
    date: '10 Oct 2026',
    readTime: '3 min read',
    title: 'How to Start a Simple Everyday Skincare Routine',
    excerpt: 'Consistency outperforms complexity. A four-step cadence—cleanse, hydrate, treat, and protect—builds resilient skin without overwhelm.'
  },
  {
    id: 'beauty-perspective',
    category: 'PERSPECTIVE',
    date: '15 Sep 2026',
    readTime: '2 min read',
    title: 'Beauty Doesn’t Have One Definition',
    excerpt: 'Every skin carries its own rhythm, climate, and story. Our formulations focus on comfort and quiet confidence rather than rigid ideals.'
  },
  {
    id: 'getting-to-know-retinal',
    category: 'INGREDIENTS',
    date: '13 Sep 2026',
    readTime: '2 min read',
    title: 'Getting to Know Retinal',
    excerpt: 'Why we pair next-generation Retinal with Ceramides and Ectoin-inspired barrier support for effective overnight renewal with minimal irritation.'
  },
  {
    id: 'building-a-routine',
    category: 'SKIN & CARE',
    date: '13 Sep 2026',
    readTime: '2 min read',
    title: 'Building a Balanced AM & PM Routine',
    excerpt: 'Separating daytime environmental defense from evening cellular recovery lets each active ingredient perform at its peak.'
  }
];

export const TESTIMONIALS = [
  {
    author: 'Ridho',
    role: 'Daily Ritual Member',
    quote: 'Since incorporating Varnya into my skincare routine, I feel that my skin is better cared for. I enjoy the process of taking care of my skin and paying more attention to its needs.'
  },
  {
    author: 'Marlyn',
    role: 'Complete Set User',
    quote: 'Taking care of my skin has become a meaningful part of my self-care routine. Throughout my skincare journey with Varnya, I have noticed positive changes in the appearance of my skin over time.'
  }
];

export const FAQS = [
  {
    q: 'Are Varnya products suitable for sensitive or acne-prone skin?',
    a: 'Every Varnya formula is BPOM-notified, Halal-certified, and balanced with soothing humectants like Panthenol, Ceramides, and Ectoin. For reactive skin, patch-test first and introduce Night Repair Cream (with Retinal) 2–3 evenings per week.'
  },
  {
    q: 'How do I layer the 5-step Varnya ritual?',
    a: 'Morning (AM): 01 Pure Cleanser → 02 Essence Toner → 03 Active Serum → 04 Day Guard Cream. Evening (PM): 01 Pure Cleanser → 02 Essence Toner → 03 Active Serum → 05 Night Repair Cream.'
  },
  {
    q: 'Can I combine Varnya with my existing skincare products?',
    a: 'Yes. Pure Cleanser, Essence Toner, and Active Serum layer cleanly with most routines. On nights you use Night Repair Cream (Retinal), avoid layering strong exfoliating acids (AHA/BHA) in the same evening.'
  },
  {
    q: 'How are orders, shipping, and returns handled?',
    a: 'Orders are processed Monday–Friday (15:00 WIB cutoff, excluding Indonesian public holidays) with domestic and international delivery. We recommend recording an uninterrupted unboxing video for any transit claims. Opened items cannot be returned for change of mind.'
  },
  {
    q: 'How can I become an official Varnya reseller?',
    a: 'We welcome both Indonesian and international retail and online partners. Use the Reseller Inquiry option in our Concierge section or email hello@varnyathefinesttouch.com directly.'
  }
];
