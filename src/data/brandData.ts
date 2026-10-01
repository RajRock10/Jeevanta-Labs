export interface Persona {
  id: string;
  name: string;
  role: string;
  age: string;
  tagline: string;
  quote: string;
  situations: string[];
  painPoint: string;
  dailyRoutine: {
    time: string;
    activity: string;
    state: 'overloaded' | 'reset' | 'performing';
  }[];
  recommendedSku: 'SIPZIP' | 'RELOAD';
  whyItFits: string;
}

export interface Ingredient {
  id: string;
  name: string;
  category: string;
  role: string;
  positioning: string;
  scienceHighlights: string[];
  status: 'Investigated' | 'Concept Exploration' | 'Under Development';
  responsibleNote: string;
}

export interface ProductSKU {
  id: string;
  name: string;
  type: string;
  tagline: string;
  secondaryTagline: string;
  format: string;
  description: string;
  experienceTraits: string[];
  packagingVariations?: {
    name: string;
    spec: string;
    servings: string;
    idealFor: string;
  }[];
  idealOccasions: string[];
  statusNote: string;
}

export interface ResetStep {
  step: number;
  label: string;
  subtext: string;
  state: string;
  visualTheme: string;
}

export const BRAND_ARCHITECTURE = {
  masterBrand: 'JEEVANTA LABS',
  tagline: 'REJUVENATING LIVES',
  brandProposition: 'Everyday wellness for a demanding world.',
  productPlatform: 'RESET',
  primaryCampaign: 'RESET YOUR MIND. RECHARGE YOUR DAY.',
  secondaryCommunication: 'STRESS → RESET → MOVE ON',
  coreTransition: 'OVERLOADED → RESET → RECHARGED',
  meaning: 'Jeevanta derives from the Sanskrit root for life, vitality, and rejuvenation. A modern functional-wellness brand helping high-pace consumers navigate everyday modern tension without fatigue or crashes.',
};

export const TRANSITION_JOURNEY: ResetStep[] = [
  {
    step: 1,
    label: 'DEMANDING DAY',
    subtext: 'Consecutive tasks, continuous notifications, cognitive load',
    state: 'Overload Initialized',
    visualTheme: 'from-amber-950/40 to-slate-900/60',
  },
  {
    step: 2,
    label: 'MENTAL LOAD',
    subtext: 'High cognitive friction, cluttered attention, physical tension',
    state: 'Peak Friction',
    visualTheme: 'from-red-950/30 to-amber-900/40',
  },
  {
    step: 3,
    label: 'RESET',
    subtext: 'Consumption of Jeevanta RESET: sensory pause & targeted botanical support',
    state: 'Cognitive Recalibration',
    visualTheme: 'from-emerald-950/60 to-[#0A2617]',
  },
  {
    step: 4,
    label: 'RECHARGE',
    subtext: 'Supports relaxation without sedation; cellular hydration & nervous-system balance',
    state: 'Vitality Restored',
    visualTheme: 'from-[#0C321E] to-[#124227]',
  },
  {
    step: 5,
    label: 'MOVE ON',
    subtext: 'Clear-headed transition to the next presentation, workout, or restful evening',
    state: 'Uninterrupted Flow',
    visualTheme: 'from-[#144A2F] to-[#0A2417]',
  },
];

export const PERSONAS: Persona[] = [
  {
    id: 'student',
    name: 'THE STUDENT',
    role: 'Aspirant & Academic High-Performer',
    age: '18–25',
    tagline: 'High cognitive stamina for examinations, project crunches, and placement interviews',
    quote: 'My brain is overloaded, but I still need to perform.',
    situations: [
      'Before crucial presentations & seminars',
      'Intense examination preparation blocks',
      'Late-night semester project deadlines',
      'Corporate placement interview rounds',
      'Competitive entrance test prep',
      'Managing hostel schedules & irregular meals',
    ],
    painPoint: 'Academic stress leads to brain-fog and jittery caffeine reliance, making calm recall difficult under examination or interview conditions.',
    dailyRoutine: [
      { time: '08:30 AM', activity: 'Morning lecture blitz', state: 'performing' },
      { time: '02:00 PM', activity: 'Assignment marathon & screen fatigue', state: 'overloaded' },
      { time: '04:30 PM', activity: 'Pre-presentation reset with SIPZIP', state: 'reset' },
      { time: '07:30 PM', activity: 'Interview prep & placement mock test', state: 'performing' },
      { time: '11:00 PM', activity: 'Late study block winding down without insomnia', state: 'reset' },
    ],
    recommendedSku: 'RELOAD',
    whyItFits: 'Cost-conscious, portable sachets keep easily in a backpack; can be mixed into hostel water bottles anytime without reliance on a refrigerator.',
  },
  {
    id: 'professional',
    name: 'THE PROFESSIONAL',
    role: 'Corporate Manager & Tech Contributor',
    age: '23–40',
    tagline: 'Navigating relentless meetings, tight deliverables, and urban commuting',
    quote: 'Work is over, but my mind hasn’t switched off.',
    situations: [
      'Back-to-back hybrid or boardroom meetings',
      'High-stakes client pitch decks & quarterly targets',
      'Challenging 90-minute urban peak-hour commutes',
      'Post-work mental chatter while trying to be present with family',
      'Mid-afternoon 3 PM focus slumps without wanting a 4th coffee',
      'Frequent inter-city business travel',
    ],
    painPoint: 'Unable to compartmentalize workday intensity from evening rejuvenation, lingering cortisol disrupts dinner, workouts, and evening rest.',
    dailyRoutine: [
      { time: '09:00 AM', activity: 'Email triage & sprint planning', state: 'performing' },
      { time: '01:30 PM', activity: 'Client escalated issue & back-to-back calls', state: 'overloaded' },
      { time: '05:45 PM', activity: 'Commute transition: chilled SIPZIP in the metro / cab', state: 'reset' },
      { time: '07:30 PM', activity: 'Recharged arrival at home, present for evening workout', state: 'performing' },
      { time: '10:15 PM', activity: 'Calm evening unwind free of caffeine crashes', state: 'reset' },
    ],
    recommendedSku: 'SIPZIP',
    whyItFits: 'Instant ready-to-drink convenience right out of the corporate cafeteria cooler or desktop bag with zero preparation friction.',
  },
  {
    id: 'always-on',
    name: 'THE ALWAYS-ON INDIVIDUAL',
    role: 'Creator, Founder & Multi-Hyphenate',
    age: '20–38',
    tagline: 'Balancing digital hyper-connectivity, social commitments, and fitness aspirations',
    quote: 'I need a reset, not another energy crash.',
    situations: [
      'Continuous 10+ hour multi-device screen exposure',
      'Managing business operations alongside personal side projects',
      'Juggling evening networking events after full operational days',
      'Frequent travel across time zones & airport layovers',
      'Lifestyle fatigue from irregular sleep windows',
      'Seeking clean recovery nutrition without excessive sugar or synthetic chemicals',
    ],
    painPoint: 'Tired of the boom-and-bust cycle of sugary energy drinks that spike heart rates followed by an unproductive afternoon crash.',
    dailyRoutine: [
      { time: '07:30 AM', activity: 'Morning mobility, content planning & feeds', state: 'performing' },
      { time: '12:00 PM', activity: 'Multi-threaded client reviews & screen saturation', state: 'overloaded' },
      { time: '03:30 PM', activity: 'Jeevanta RESET ritual with sparkling water', state: 'reset' },
      { time: '06:00 PM', activity: 'High-focus creative output or gym session', state: 'performing' },
      { time: '09:30 PM', activity: 'Screen detox and natural cognitive decompression', state: 'reset' },
    ],
    recommendedSku: 'RELOAD',
    whyItFits: 'Customizable dosage; packs effortlessly into gym duffels or carry-ons for hydration-infused recovery anywhere.',
  },
];

export const PRODUCT_SKUS: ProductSKU[] = [
  {
    id: 'sipzip',
    name: 'SIPZIP',
    type: 'Ready-To-Drink Functional Wellness Beverage',
    tagline: 'Sip. Reset. Move.',
    secondaryTagline: 'Your Reset, In Every Sip.',
    format: '250ml Sleek Recyclable Aluminium Can / Glass Bottle',
    description: 'A ready-to-consume functional beverage formulated to provide a refreshing mental reset, nervous-system support, and cellular hydration. Crafted for fast-paced urban lifestyles where preparation time is zero.',
    experienceTraits: [
      'Instant ready-to-consume convenience',
      'Crisp, botanical herbal-citrus flavor profile',
      'Zero added refined sugars / low glycemic',
      'Supports hydration and physical-recovery',
      'Non-drowsy relaxation formula',
      'Urban grab-and-go portability',
    ],
    idealOccasions: [
      'Directly after intense boardroom meetings',
      'During heavy evening bumper-to-bumper commutes',
      'Mid-afternoon workday transition (3:30 PM)',
      'Pre-presentation calming routine',
    ],
    statusNote: 'Concept formulation under pilot laboratory optimization. Ingredients and active dosages subject to stability testing and FSSAI functional beverage standard alignment.',
  },
  {
    id: 'reload',
    name: 'RELOAD',
    type: 'Powdered Functional Wellness Supplement',
    tagline: 'Mix. Reset. Reload.',
    secondaryTagline: 'Your Daily Reset, Reimagined.',
    format: 'Effortless Stir-In Micronized Powder System',
    description: 'An ultra-versatile functional powder stick and pouch system designed to be dissolved in 200–300ml of cold or ambient water. Delivers targeted botanical extracts, magnesium, and electrolytes for customized everyday reset.',
    experienceTraits: [
      'Highly portable & travel-ready',
      'Customizable hydration volume (cold or room temp)',
      'Significantly lower shipping carbon footprint than RTD',
      'Moisture-shield foil packaging protects botanical bioactives',
      'Economical price per serving for daily consistency',
      'Lightweight storage in backpacks, desk drawers, or luggage',
    ],
    packagingVariations: [
      {
        name: 'Single-Use Sachet',
        spec: '8g Stick-pack foil laminate',
        servings: '1 serving per stick',
        idealFor: 'Campus bags, pocket carry, trial samples',
      },
      {
        name: 'Multi-Serving Pouch',
        spec: '240g Resealable barrier pouch with scoop',
        servings: '30 servings (Monthly Core supply)',
        idealFor: 'Home kitchen counter, office workstation, routine wellness',
      },
      {
        name: 'Travel Pack Slipcase',
        spec: 'Sleek matte box holding 7 individual sticks',
        servings: '7 servings (Weekly Reset Kit)',
        idealFor: 'Business trips, vacation hydration, corporate gifting',
      },
    ],
    idealOccasions: [
      'Late-night academic workload in hostel or dorm',
      'Post-workout recovery & mineral replenishment',
      'At home after a demanding day before evening unwind',
      'During travel / hotel stays across cities',
    ],
    statusNote: 'Modular formulation architecture currently in sensory and solubility screening. Active levels designed to support relaxation and normal energy metabolism without sedation.',
  },
];

export const INGREDIENTS_DATA: Ingredient[] = [
  {
    id: 'l-theanine',
    name: 'L-Theanine',
    category: 'Amino Acid',
    role: 'Alpha-Wave Calm & Mental Clarity',
    positioning: 'Investigated for its role in relaxation without necessarily causing heavy sedation.',
    scienceHighlights: [
      'Naturally found in Camellia sinensis tea leaves',
      'Studied for facilitating relaxed attentiveness and alpha brain-wave activity',
      'Works synergistically with B-vitamins without blunting cognitive alertness',
    ],
    status: 'Investigated',
    responsibleNote: 'Investigated as part of our concept reset matrix. Does not cure acute anxiety or medical conditions.',
  },
  {
    id: 'magnesium',
    name: 'Magnesium (Chelated / Citrate)',
    category: 'Essential Mineral',
    role: 'Nervous-System & Muscular Tone',
    positioning: 'Supports normal nervous-system and muscle function.',
    scienceHighlights: [
      'Crucial cofactor in over 300 biochemical reactions in the human body',
      'Assists normal muscle contraction, relaxation, and physical ease after tension',
      'Bioavailable chelate form selected for digestive comfort',
    ],
    status: 'Under Development',
    responsibleNote: 'Essential dietary mineral to support normal physiological functions as part of a varied, balanced diet.',
  },
  {
    id: 'ashwagandha',
    name: 'Ashwagandha Extract (Withania somnifera)',
    category: 'Traditional Botanical Extract',
    role: 'Adaptogenic Everyday Stress Support',
    positioning: 'Being explored as a longer-term stress-support ingredient.',
    scienceHighlights: [
      'Revered Ayurvedic rasayana (rejuvenator) with extensive modern phytochemical documentation',
      'Standardized for bio-active withanolides to ensure consistent batch quality',
      'Helps the body navigate physiological wear and tear of modern lifestyle stress',
    ],
    status: 'Concept Exploration',
    responsibleNote: 'Explored within regulatory limits for functional foods. Intended for everyday wellness support, not disease treatment.',
  },
  {
    id: 'b-vitamins',
    name: 'B-Complex Vitamins (B3, B6, B12, B5)',
    category: 'Essential Micronutrients',
    role: 'Normal Energy Metabolism',
    positioning: 'Nutritional support for normal energy metabolism.',
    scienceHighlights: [
      'Coenzymes required for cellular Krebs cycle and ATP energy release',
      'Assists normal red blood cell formation and nervous-system signaling',
      'Provides steady metabolic support rather than synthetic stimulant agitation',
    ],
    status: 'Under Development',
    responsibleNote: 'Supplies reference daily intake support; not an artificial energy stimulant or pharmaceutical.',
  },
  {
    id: 'electrolytes',
    name: 'Balanced Electrolyte Complex (Na+, K+, Cl-)',
    category: 'Hydration Minerals',
    role: 'Cellular Osmotic Fluid Balance',
    positioning: 'Supports the hydration and physical-recovery positioning of the concept.',
    scienceHighlights: [
      'Maintains plasma volume and cellular osmotic fluid equilibrium',
      'Replaces minerals lost during hot Indian urban commutes and mental strain',
      'Enhances the rapid sensory absorption of the reset beverage',
    ],
    status: 'Under Development',
    responsibleNote: 'Hypotonic electrolyte balance formulated for general hydration maintenance.',
  },
  {
    id: 'natural-flavors',
    name: 'Natural Botanical Flavor System',
    category: 'Aromatic Botanicals',
    role: 'Refreshing Palate Sensory Reset',
    positioning: 'Designed to make everyday wellness enjoyable, refreshing, and distinctive.',
    scienceHighlights: [
      'Incorporates subtle Indian heritage notes (Indian lime, kokum, Himalayan ginger, green mint)',
      'Free from artificial saccharin or harsh chemical aftertastes',
      'Stimulates sensory olfactory calm upon the very first sip',
    ],
    status: 'Investigated',
    responsibleNote: 'Natural flavor extracts conforming to food safety standards.',
  },
];

export const WHEN_TO_RESET_CARDS = [
  {
    id: 'presentation',
    title: 'BEFORE THE PRESENTATION',
    subtitle: 'Calm your routine. Prepare your focus.',
    detail: 'Ease the pre-stage sensory flutter without dampening alertness, stepping up to the podium with collected poise.',
    persona: 'Student & Professional',
    tag: 'Focus & Calm',
  },
  {
    id: 'workday',
    title: 'AFTER A LONG WORKDAY',
    subtitle: 'Transition from work mode to personal mode.',
    detail: 'Create a distinct psychological and physical boundary between desk fatigue and family time or hobbies.',
    persona: 'The Professional',
    tag: 'Boundary Ritual',
  },
  {
    id: 'exam',
    title: 'DURING EXAM SEASON',
    subtitle: 'Support your daily wellness routine during demanding periods.',
    detail: 'Counteract late-night academic strain with balanced hydration and nervous-system micronutrient replenishment.',
    persona: 'The Student',
    tag: 'Academic Stamina',
  },
  {
    id: 'commute',
    title: 'AFTER A HEAVY COMMUTE',
    subtitle: 'Reset. Hydrate. Keep moving.',
    detail: 'Wash off the dust, heat, and traffic friction with refreshing functional hydration that revitalizes your stride.',
    persona: 'Urban Commuter',
    tag: 'Commute Recovery',
  },
  {
    id: 'busy-day',
    title: 'DURING A BUSY DAY',
    subtitle: 'A convenient wellness break.',
    detail: 'Take an intentional 3-minute pause between meetings to step away from screens and recalibrate attention.',
    persona: 'Always-On Individual',
    tag: 'Midday Rejuvenation',
  },
  {
    id: 'next-task',
    title: 'BEFORE THE NEXT BIG TASK',
    subtitle: 'Pause. Reset. Continue.',
    detail: 'Clear residual mental clutter from the preceding project before diving deep into complex strategic problems.',
    persona: 'Creative & Founder',
    tag: 'Task Switching',
  },
];

export const COMMUTER_SHIELD_DATA = {
  name: "THE COMMUTER'S SHIELD",
  format: 'Compact Effervescent Functional Tablet',
  status: 'Future Product Concept (Concept Stage)',
  packaging: 'Moisture-resistant aluminium tube with integrated desiccant cap (15–20 tablets)',
  shelfLife: 'Indicative shelf-life target: 18–24 months, subject to formulation stability testing and regulatory validation.',
  whyInteresting: [
    { title: 'Zero Water Weight', desc: 'Ships 100% dry; eliminates the cost and emissions of shipping liquid bulk across India.' },
    { title: 'No Cold Chain Required', desc: 'Completely ambient-stable across extreme Indian seasonal temperature variations (15°C to 42°C).' },
    { title: 'Ultra-Compact Packaging', desc: 'Tube fits into a pocket, laptop sleeve, or vehicle cup holder without risk of leaking.' },
    { title: 'Streamlined Warehousing', desc: '8x higher volumetric pallet density compared to canned beverages.' },
    { title: 'Effervescent Refreshment', desc: 'Dissolves in seconds in regular tap, bottled, or cooler water with pleasant effervescent fizz.' },
    { title: 'Extended Stability', desc: 'Dry botanical actives protected against hydrolysis and microbial decay.' },
  ],
};

export const SUPPLY_CHAIN_STEPS = [
  { step: '01', title: 'RAW MATERIALS', desc: 'Standardized botanicals, chelated minerals & pharmaceutical-grade L-Theanine' },
  { step: '02', title: 'FORMULATION', desc: 'Controlled pilot blending, micronization & dissolution trials' },
  { step: '03', title: 'QUALITY TESTING', desc: 'Heavy metals, microbiological assays, active assay validation & stability' },
  { step: '04', title: 'MANUFACTURING', desc: 'GMP & FSSAI certified facility partner, cleanroom filling' },
  { step: '05', title: 'PACKAGING', desc: 'Barrier foil laminates & recyclable aluminium canning' },
  { step: '06', title: 'WAREHOUSING', desc: 'Central temperature-monitored hubs (Delhi NCR, Bengaluru, Mumbai)' },
  { step: '07', title: 'DISTRIBUTION', desc: 'Hub-and-spoke 3PL routing to regional stockists & dark stores' },
  { step: '08', title: 'RETAIL / D2C', desc: 'Direct-to-consumer website, quick commerce (10-min apps), & modern trade' },
  { step: '09', title: 'CONSUMER', desc: 'Daily ritual of mental reset, hydration, and energized continuation' },
];

export const FORMAT_COMPARISON_MATRIX = [
  {
    factor: 'Water weight',
    sipzip: 'High (250g/can)',
    reload: 'Low (8g/sachet)',
    effervescent: 'Very Low (4g/tablet)',
    analysis: 'Dry formats drastically reduce freight fuel consumption and carbon footprint.',
  },
  {
    factor: 'Cold-chain potential',
    sipzip: 'Higher (Best served chilled)',
    reload: 'Low (Ambient stable)',
    effervescent: 'Low (Ambient stable)',
    analysis: 'RTD benefits from chilled retail display, while powder/tablets scale anywhere in India without refrigeration.',
  },
  {
    factor: 'Shipping efficiency',
    sipzip: 'Moderate',
    reload: 'High',
    effervescent: 'Very High',
    analysis: 'Over 1,200 effervescent servings fit into the space of 24 canned drinks.',
  },
  {
    factor: 'Portability',
    sipzip: 'High (Instant grab)',
    reload: 'Very High (Pocket size)',
    effervescent: 'Very High (Tube in bag)',
    analysis: 'Powder and tablets allow consumers to carry multiple days of wellness anywhere.',
  },
  {
    factor: 'Preparation',
    sipzip: 'None (Zero friction)',
    reload: 'Required (Mix with water)',
    effervescent: 'Required (Self-dissolving fizz)',
    analysis: 'RTD wins on zero-friction instant gratification; powders offer customization.',
  },
  {
    factor: 'Storage complexity',
    sipzip: 'Higher (Bulky warehouse footprint)',
    reload: 'Lower (High volumetric density)',
    effervescent: 'Lower (Ultra-dense dry storage)',
    analysis: 'Reduces warehouse square-footage lease requirements per unit inventory.',
  },
];

export const DISTRIBUTION_CHANNELS = [
  {
    id: 'd2c',
    name: 'D2C Brand Platform',
    icon: 'Globe',
    share: '35%',
    strategy: 'Brand storytelling, subscription refill bundles, higher gross margin, and first-party customer cohort analytics.',
    elements: ['Jeevanta official website', 'Flexible 30-day subscriptions', 'Curated trial packs & merchandise', 'Direct consumer feedback loop'],
  },
  {
    id: 'marketplaces',
    name: 'Marketplaces & Quick Commerce',
    icon: 'ShoppingBag',
    share: '25%',
    strategy: 'High discoverability on Amazon, Flipkart, Blinkit, and Zepto for instant impulse reset purchases.',
    elements: ['Major Indian e-commerce hubs', '10-20 minute quick commerce dark stores', 'Brand store landing pages', 'Targeted search ads'],
  },
  {
    id: 'modern-retail',
    name: 'Modern Trade & Pharmacies',
    icon: 'Store',
    share: '15%',
    strategy: 'Premium shelf placement in lifestyle supermarkets and wellness pharmacies (Apollo, Wellness Forever, Nature’s Basket).',
    elements: ['Supermarket chillers', 'Front-counter checkout placement', 'Lifestyle pharmacy chains', 'Airport convenience kiosks'],
  },
  {
    id: 'campus',
    name: 'Colleges & Universities',
    icon: 'GraduationCap',
    share: '10%',
    strategy: 'Student union stores, campus festivals, examination wellness pop-ups, and accessible entry pricing.',
    elements: ['Campus convenience stores', 'Exam season sponsorship', 'Student ambassador programs', 'Hostel vending machines'],
  },
  {
    id: 'corporate',
    name: 'Corporate Wellness',
    icon: 'Building2',
    share: '10%',
    strategy: 'B2B institutional wellness programs, office pantry hydration bars, and executive conference welcome packs.',
    elements: ['Corporate HR wellness subscriptions', 'Cafeteria smart coolers', 'Executive conference kits', 'Stress-awareness workshops'],
  },
  {
    id: 'gyms',
    name: 'Fitness & Studios',
    icon: 'Dumbbell',
    share: '5%',
    strategy: 'Boutique yoga studios, Pilates centers, and functional training clubs focused on nervous-system recovery rather than aggressive pre-workouts.',
    elements: ['Boutique yoga & movement studios', 'Post-workout hydration counters', 'Crossfit & running club partnerships'],
  },
];

export const FOUR_PILLARS = [
  {
    number: '01',
    title: 'FUNCTIONAL',
    subtitle: 'Ingredient-led wellness concept',
    detail: 'Rooted in evidence-supported botanicals (L-Theanine, Magnesium, Ashwagandha) engineered specifically for mental equilibrium, without relying on synthetic stimulant overloads.',
  },
  {
    number: '02',
    title: 'CONVENIENT',
    subtitle: 'Multiple consumption formats',
    detail: 'From the immediate chill of ready-to-drink SipZip to the lightweight adaptability of Reload sachets and future effervescents — wellness effortlessly matches your pace.',
  },
  {
    number: '03',
    title: 'MODERN',
    subtitle: 'Designed for today’s always-on consumer',
    detail: 'Crafted for screen-fatigued, deadline-driven professionals and students who need mental clarity and steady continuation, never another post-caffeine crash.',
  },
  {
    number: '04',
    title: 'INDIAN',
    subtitle: 'Built around Indian routines & scalable economics',
    detail: 'Honors Indian botanical heritage with contemporary scientific rigour, packaged and priced for realistic, nationwide accessibility and commercial viability.',
  },
];
