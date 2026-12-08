export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  icon: string;
  features: string[];
  popularFor: string;
}

export interface GalleryProject {
  id: string;
  title: string;
  category: 'interior' | 'exterior' | 'residential' | 'commercial';
  categoryLabel: string;
  image: string;
  finishType: string;
  scope: string;
  description: string;
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'interior',
    title: 'Interior Wall Painting',
    shortDesc: 'Smooth, clean and beautiful finishes for bedrooms, living rooms and interiors.',
    fullDesc: 'Transform your indoor spaces with flawless wall finishes. We handle delicate surface patching, primer coating, and multi-layer application of premium interior paints for lasting vibrancy.',
    icon: 'Home',
    features: ['Dust-free surface sanding', 'Wall putty & crack filling', 'Two coats of premium interior emulsion', 'Drop-sheet floor & furniture masking'],
    popularFor: 'Bedrooms, Living Rooms, Hallways & Dining Areas'
  },
  {
    id: 'exterior',
    title: 'Exterior Wall Painting',
    shortDesc: 'Durable exterior painting designed to protect and improve the appearance of your property.',
    fullDesc: 'Shield your building against harsh weather, heavy rain, UV rays, and algae. We apply high-durability exterior weatherproof paints that keep your facade looking brand-new for years.',
    icon: 'ShieldCheck',
    features: ['High-pressure water washing', 'Algae & fungus treatment', 'Crack sealing with elastomeric fillers', 'Weather-proof exterior grade emulsion'],
    popularFor: 'Bungalows, Row Houses, Villa Facades & Apartments'
  },
  {
    id: 'home',
    title: 'Home Painting',
    shortDesc: 'Complete painting solutions for residential properties.',
    fullDesc: 'End-to-end residential painting covering every room, ceiling, balcony, and trim. Experience a stress-free repaint with disciplined scheduling and daily cleanups.',
    icon: 'Building2',
    features: ['Full house inspection & wall moisture check', 'Color synchronization across rooms', 'Ceiling & border precision detailing', 'Post-painting thorough cleanup'],
    popularFor: '1 BHK, 2 BHK, 3 BHK, Villas & Row Houses'
  },
  {
    id: 'commercial',
    title: 'Commercial Painting',
    shortDesc: 'Professional painting services for shops, offices and commercial spaces.',
    fullDesc: 'Create an impressive corporate image and welcoming environment for clients. We execute commercial painting projects with minimal downtime, including night and weekend shifts.',
    icon: 'Briefcase',
    features: ['Fast-turnaround project schedules', 'Durable, low-odor washable paints', 'Clean edges on glass partitions & fixtures', 'Weekend / non-business hours execution'],
    popularFor: 'Offices, Retail Stores, Clinics, Showrooms & Boutiques'
  },
  {
    id: 'repainting',
    title: 'Wall Repainting',
    shortDesc: 'Refresh old and damaged walls with a fresh new look.',
    fullDesc: 'Give tired, stained, or peeling walls a complete rejuvenation. We meticulously scrape off loose paint, level imperfections, apply bonding primer, and coat with radiant new colors.',
    icon: 'RefreshCw',
    features: ['Removal of flaking old paint', 'Wall leveling and skim coating', 'Damp-proofing & anti-stain primers', 'Rich, uniform color revitalization'],
    popularFor: 'Rental Move-ins, Renovation Upgrades & Pre-festival Refresh'
  },
  {
    id: 'consultation',
    title: 'Color Consultation',
    shortDesc: 'Get help choosing suitable colors for your space.',
    fullDesc: 'Struggling to pick the right shades? We provide hands-on advice on color psychology, room lighting, accent wall placements, and finish sheens (matte, satin, or gloss).',
    icon: 'Palette',
    features: ['Natural & artificial lighting analysis', 'Accent wall recommendations', 'Physical shade card reviews on-site', 'Finish selection (Matte, Silk, High-Gloss)'],
    popularFor: 'New Construction, Interior Makeovers & Accent Walls'
  }
];

export const GALLERY_PROJECTS: GalleryProject[] = [
  {
    id: '1',
    title: 'Modern Living Room & Accent Wall',
    category: 'interior',
    categoryLabel: 'Interior Living',
    image: '/src/assets/images/hero_painter_interior_1790705667277.jpg',
    finishType: 'Luxury Silk Emulsion',
    scope: 'Accent Wall & Living Area',
    description: 'Crisp lines, warm natural lighting balance, and smooth surface preparation with rich golden-amber highlight wall.'
  },
  {
    id: '2',
    title: 'Contemporary Villa Exterior',
    category: 'exterior',
    categoryLabel: 'Exterior Facade',
    image: '/src/assets/images/gallery_exterior_home_1790705714655.jpg',
    finishType: 'Weather-Proof Silicone Coating',
    scope: 'Full Exterior & Compound Wall',
    description: 'Durable dual-tone exterior finish formulated to resist tropical rainfall and high UV sunlight while maintaining sharp architectural contrast.'
  },
  {
    id: '3',
    title: 'Executive Master Bedroom',
    category: 'residential',
    categoryLabel: 'Residential',
    image: '/src/assets/images/gallery_bedroom_painting_1790705752068.jpg',
    finishType: 'Velvet Matte Finish',
    scope: 'Bedroom Walls & Ceiling',
    description: 'Relaxing earthy tones with flawless corner transitions and smooth zero-glare matte coating for a cozy ambience.'
  },
  {
    id: '4',
    title: 'Designer Luxury Interior Suite',
    category: 'interior',
    categoryLabel: 'Luxury Interior',
    image: '/src/assets/images/gallery_luxury_interior_1790705698953.jpg',
    finishType: 'High-Sheen Royal Acrylic',
    scope: 'Hall, Dining & Corridors',
    description: 'Deep architectural tones with recessed downlight reflection, finished with micro-smooth putty sanding.'
  },
  {
    id: '5',
    title: 'Commercial Boutique Office',
    category: 'commercial',
    categoryLabel: 'Commercial',
    image: '/src/assets/images/gallery_office_painting_1790705764908.jpg',
    finishType: 'Washable Low-VOC Commercial Emulsion',
    scope: 'Open Workspace & Meeting Room',
    description: 'Modern corporate color palette executed during non-working hours with clean tape lines along glass partitions.'
  },
  {
    id: '6',
    title: 'Master Craftsmanship Finishing',
    category: 'residential',
    categoryLabel: 'Wall Repainting',
    image: '/src/assets/images/about_painter_work_1790705684930.jpg',
    finishType: 'Double-Coat Primer & Premium Sheen',
    scope: 'Surface Prep & Detail Trim',
    description: 'Meticulous wall prep with smooth corner sanding, masking tape protection, and streak-free roller strokes.'
  }
];

export const WHY_CHOOSE_POINTS = [
  {
    title: 'Quality Painting Work',
    description: 'Every surface is treated with precision—from sanding and primer coats to streak-free double-coat finishing.',
    icon: 'CheckCircle2'
  },
  {
    title: 'Clean & Neat Finishing',
    description: 'We mask your floors, switches, and furniture with heavy-duty drop cloths, leaving zero paint drips or mess.',
    icon: 'Sparkles'
  },
  {
    title: 'Reliable Service',
    description: 'Clear commitments, punctual site arrival, transparent quotes, and on-time project completion with no surprises.',
    icon: 'Clock'
  },
  {
    title: 'Premium Materials',
    description: 'We only apply industry-leading paint brands, anti-fungal primers, and genuine high-adhesion wall putties.',
    icon: 'Layers'
  },
  {
    title: 'Customer Satisfaction',
    description: 'We conduct a thorough post-work walkthrough with you, ensuring 100% contentment before final sign-off.',
    icon: 'HeartHandshake'
  },
  {
    title: 'Professional Workmanship',
    description: 'Experienced contractor oversight on every job ensures neat edging, straight lines, and uniform sheen.',
    icon: 'Award'
  }
];

export const CONTRACTOR_INFO = {
  name: 'Chandresh Chauhan',
  role: 'Professional Wall Painting Contractor',
  phone: '9999999999',
  phoneDisplay: '9999999999',
  email: 'cognexis12@gmail.com',
  workingHours: 'Monday - Sunday: 8:00 AM - 8:30 PM',
  whatsappMessage: 'Hello Chandresh Chauhan, I am interested in your wall painting services. I would like to get a quotation.'
};
