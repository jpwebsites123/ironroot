// ---------------------------------------------------------------------------
// CENTRAL SITE CONFIG
// Every piece of company-specific content lives here. To turn this demo into
// a real client site, edit the values below — nothing else in /app or
// /components should need to change.
//
// IMAGES: image fields point at Unsplash placeholder URLs so the site looks
// fully populated out of the box. Each one has a matching local path in a
// comment — drop a real photo at that path under /public and swap the src
// to go fully local (e.g. img.hero -> "/images/hero/hero-main.jpg").
// ---------------------------------------------------------------------------

export const company = {
  name: 'IronRoot Landscaping',
  shortName: 'IronRoot',
  tagline: 'Landscaping',
  founded: 2014,
  phone: '(416) 555-0148',
  phoneHref: 'tel:+14165550148',
  email: 'info@ironrootlandscaping.com',
  address: '482 Millstone Concession Rd, Halton Hills, ON',
  hours: [
    { days: 'Monday – Friday', time: '7:00 AM – 6:00 PM' },
    { days: 'Saturday', time: '8:00 AM – 4:00 PM' },
    { days: 'Sunday', time: 'Closed (emergency calls only)' },
  ],
  serviceAreas: [
    'Halton Hills',
    'Georgetown',
    'Milton',
    'Oakville',
    'Burlington',
    'Mississauga',
    'Brampton',
    'Guelph',
  ],
  social: {
    instagram: 'https://instagram.com/ironrootlandscaping',
    facebook: 'https://facebook.com/ironrootlandscaping',
  },
  license: 'Licensed & Insured — LN-48213-ON',
};

export function serviceAreasShort(): string {
  return company.serviceAreas.join(' • ');
}

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Projects', href: '/projects' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export type Service = {
  slug: string;
  name: string;
  shortDescription: string;
  longDescription: string;
  image: string; // -> /images/services/{slug}.jpg
  bullets: string[];
};

export const services: Service[] = [
  {
    slug: 'landscape-design',
    name: 'Landscape Design',
    shortDescription: 'Custom outdoor layouts designed around your property and your vision.',
    longDescription:
      'Every project starts with a plan built for the way you actually use your property. We walk the site, take grade and drainage into account, and design a layout that balances your budget with the impact you want — then build it exactly to plan.',
    image: 'https://images.unsplash.com/photo-1558904541-efa843a96f01?q=80&w=1600&auto=format&fit=crop',
    bullets: ['On-site consultation & grading assessment', '3D concept layouts', 'Phased build plans for larger properties'],
  },
  {
    slug: 'interlocking-pavers',
    name: 'Interlocking & Pavers',
    shortDescription: 'Driveways, patios, walkways, and outdoor living spaces.',
    longDescription:
      'Interlocking is the backbone of a great outdoor space — and the part that has to be right underneath, not just on top. Proper base preparation, compaction, and drainage mean your driveway or patio still looks sharp a decade in.',
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1600&auto=format&fit=crop',
    bullets: ['Driveways, patios & walkways', 'Permeable paver systems', 'Polymeric sand & sealing'],
  },
  {
    slug: 'retaining-walls',
    name: 'Retaining Walls',
    shortDescription: 'Strong, clean retaining walls designed for function and appearance.',
    longDescription:
      "A retaining wall has one job: hold. We engineer every wall for the slope and soil it's actually going into, with proper drainage behind it, then finish it so it reads as a design feature — not a repair.",
    image: 'https://images.unsplash.com/photo-1621274790572-7c32596bc67f?q=80&w=1600&auto=format&fit=crop',
    bullets: ['Engineered drainage systems', 'Natural stone & block construction', 'Tiered wall & terrace design'],
  },
  {
    slug: 'sod-installation',
    name: 'Sod Installation',
    shortDescription: 'Professional grading, preparation, and fresh sod installation.',
    longDescription:
      'A great lawn is built below the surface. We grade for proper drainage, amend the soil, and lay fresh-cut sod tight-seamed for a lawn that establishes fast and holds up.',
    image: 'https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?q=80&w=1600&auto=format&fit=crop',
    bullets: ['Grading & soil prep', 'Premium Kentucky bluegrass blends', 'Post-install watering guidance'],
  },
  {
    slug: 'lawn-care',
    name: 'Lawn Care',
    shortDescription: 'Mowing, trimming, edging, fertilization, and seasonal lawn services.',
    longDescription:
      'Consistent care is what separates a good lawn from a great one. Our seasonal programs cover cutting, edging, feeding, and cleanup on a schedule, so your property looks sharp every week without you thinking about it.',
    image: 'https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?q=80&w=1600&auto=format&fit=crop',
    bullets: ['Weekly & bi-weekly programs', 'Fertilization & weed control', 'Spring & fall cleanups'],
  },
  {
    slug: 'garden-planting',
    name: 'Garden & Planting',
    shortDescription: 'Garden beds, shrubs, trees, mulch, decorative stone, and planting.',
    longDescription:
      'Planting is where a landscape gets its character. We select species suited to your soil and light conditions and build beds that mature well, not just ones that look good on install day.',
    image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?q=80&w=1600&auto=format&fit=crop',
    bullets: ['Perennial & shrub design', 'Mulch, edging & decorative stone', 'Tree planting & transplanting'],
  },
  {
    slug: 'outdoor-lighting',
    name: 'Outdoor Lighting',
    shortDescription: 'Landscape lighting for walkways, gardens, patios, and architectural features.',
    longDescription:
      'The right lighting extends your property into the evening. We design low-voltage systems that highlight architecture and plantings while keeping walkways and steps genuinely safe to use after dark.',
    image: 'https://images.unsplash.com/photo-1533929736458-ca588d08c8be?q=80&w=1600&auto=format&fit=crop',
    bullets: ['Low-voltage LED systems', 'Path, uplighting & accent fixtures', 'Smart & timer-controlled options'],
  },
  {
    slug: 'property-maintenance',
    name: 'Property Maintenance',
    shortDescription: 'Ongoing residential and commercial landscape maintenance.',
    longDescription:
      'For properties that need to look sharp year-round, we run recurring maintenance programs covering lawns, beds, and hard surfaces — scoped to residential properties and commercial sites alike.',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=1600&auto=format&fit=crop',
    bullets: ['Residential & commercial contracts', 'Seasonal transitions handled for you', 'Priority scheduling for contract clients'],
  },
];

export type ProjectCategory = 'Interlocking' | 'Landscaping' | 'Lawns' | 'Retaining Walls' | 'Gardens';

export type Project = {
  slug: string;
  name: string;
  location: string;
  category: ProjectCategory;
  servicesCompleted: string[];
  description: string;
  coverImage: string; // -> /images/projects/{slug}/cover.jpg
  gallery: string[]; // -> /images/projects/{slug}/1.jpg, 2.jpg, ...
};

const projSeed = (
  slug: string,
  name: string,
  location: string,
  category: ProjectCategory,
  servicesCompleted: string[],
  description: string,
  cover: string,
  gallery: string[]
): Project => ({ slug, name, location, category, servicesCompleted, description, coverImage: cover, gallery });

export const projects: Project[] = [
  projSeed(
    'millbrook-backyard-retreat',
    'Millbrook Backyard Retreat',
    'Georgetown, ON',
    'Landscaping',
    ['Landscape Design', 'Interlocking & Pavers', 'Outdoor Lighting'],
    'A full backyard rebuild around a raised paver patio, seat wall, and layered planting beds, tied together with low-voltage path lighting.',
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop',
    [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1601758228041-3caa4b1a5f38?q=80&w=1600&auto=format&fit=crop',
    ]
  ),
  projSeed(
    'stonecrest-driveway',
    'Stonecrest Driveway',
    'Milton, ON',
    'Interlocking',
    ['Interlocking & Pavers'],
    'Full tear-out and rebuild of a cracked asphalt driveway into a herringbone-pattern paver surface with a soldier-course border.',
    'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1600&auto=format&fit=crop',
    [
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=1600&auto=format&fit=crop',
    ]
  ),
  projSeed(
    'ridgeview-terrace-walls',
    'Ridgeview Terrace Walls',
    'Oakville, ON',
    'Retaining Walls',
    ['Retaining Walls', 'Garden & Planting'],
    'A three-tier retaining wall system that turned a steep, unusable slope into terraced planting beds and a level lawn.',
    'https://images.unsplash.com/photo-1621274790572-7c32596bc67f?q=80&w=1600&auto=format&fit=crop',
    [
      'https://images.unsplash.com/photo-1621274790572-7c32596bc67f?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=1600&auto=format&fit=crop',
    ]
  ),
  projSeed(
    'birchwood-fresh-sod',
    'Birchwood Fresh Sod',
    'Burlington, ON',
    'Lawns',
    ['Sod Installation'],
    'A construction-damaged front yard regraded and re-sodded, ready for use in under three weeks.',
    'https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?q=80&w=1600&auto=format&fit=crop',
    [
      'https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1592150621744-aca64f48394a?q=80&w=1600&auto=format&fit=crop',
    ]
  ),
  projSeed(
    'harmony-garden-beds',
    'Harmony Garden Beds',
    'Mississauga, ON',
    'Gardens',
    ['Garden & Planting'],
    'Layered perennial beds and a flagstone path replaced an overgrown foundation planting along the front of the home.',
    'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?q=80&w=1600&auto=format&fit=crop',
    [
      'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=1600&auto=format&fit=crop',
    ]
  ),
  projSeed(
    'oakridge-front-yard',
    'Oakridge Modern Front Yard',
    'Brampton, ON',
    'Landscaping',
    ['Landscape Design', 'Garden & Planting', 'Outdoor Lighting'],
    'A dated front yard reworked into a clean, modern layout with structured hedging and architectural uplighting.',
    'https://images.unsplash.com/photo-1600566752734-2a0cd53d1f00?q=80&w=1600&auto=format&fit=crop',
    [
      'https://images.unsplash.com/photo-1600566752734-2a0cd53d1f00?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1533929736458-ca588d08c8be?q=80&w=1600&auto=format&fit=crop',
    ]
  ),
  projSeed(
    'wellington-patio-lighting',
    'Wellington Patio & Lighting',
    'Guelph, ON',
    'Interlocking',
    ['Interlocking & Pavers', 'Outdoor Lighting'],
    'A raised paver patio with a built-in seat wall and integrated path lighting for evening entertaining.',
    'https://images.unsplash.com/photo-1533929736458-ca588d08c8be?q=80&w=1600&auto=format&fit=crop',
    [
      'https://images.unsplash.com/photo-1533929736458-ca588d08c8be?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop',
    ]
  ),
  projSeed(
    'cedarwood-full-transformation',
    'Cedarwood Full Transformation',
    'Halton Hills, ON',
    'Landscaping',
    ['Landscape Design', 'Interlocking & Pavers', 'Retaining Walls', 'Garden & Planting'],
    'A ground-up backyard rebuild: paver patio, tiered retaining wall, new sod, and a full planting plan.',
    'https://images.unsplash.com/photo-1601758228041-3caa4b1a5f38?q=80&w=1600&auto=format&fit=crop',
    [
      'https://images.unsplash.com/photo-1601758228041-3caa4b1a5f38?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1621274790572-7c32596bc67f?q=80&w=1600&auto=format&fit=crop',
    ]
  ),
  projSeed(
    'lakeshore-retaining-repair',
    'Lakeshore Retaining Wall Rebuild',
    'Oakville, ON',
    'Retaining Walls',
    ['Retaining Walls'],
    'A failing timber wall was removed and replaced with an engineered block wall and proper weeping-tile drainage.',
    'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=1600&auto=format&fit=crop',
    [
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1621274790572-7c32596bc67f?q=80&w=1600&auto=format&fit=crop',
    ]
  ),
  projSeed(
    'parkside-lawn-renovation',
    'Parkside Lawn Renovation',
    'Milton, ON',
    'Lawns',
    ['Sod Installation', 'Lawn Care'],
    'A patchy, drainage-poor lawn was regraded, re-sodded, and enrolled in a seasonal care program.',
    'https://images.unsplash.com/photo-1592150621744-aca64f48394a?q=80&w=1600&auto=format&fit=crop',
    [
      'https://images.unsplash.com/photo-1592150621744-aca64f48394a?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?q=80&w=1600&auto=format&fit=crop',
    ]
  ),
  projSeed(
    'sundale-garden-refresh',
    'Sundale Garden Refresh',
    'Mississauga, ON',
    'Gardens',
    ['Garden & Planting'],
    'A tired shrub border was cleared and replanted with a layered, low-maintenance perennial scheme.',
    'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=1600&auto=format&fit=crop',
    [
      'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?q=80&w=1600&auto=format&fit=crop',
    ]
  ),
  projSeed(
    'ashgrove-walkway',
    'Ashgrove Front Walkway',
    'Guelph, ON',
    'Interlocking',
    ['Interlocking & Pavers', 'Garden & Planting'],
    'A cracked concrete walkway was replaced with a curved paver path and refreshed foundation planting.',
    'https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=1600&auto=format&fit=crop',
    [
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1600&auto=format&fit=crop',
    ]
  ),
];

export const testimonials = [
  {
    name: 'Marla Devine',
    location: 'Georgetown, ON',
    project: 'Backyard Patio & Lighting',
    rating: 5,
    quote:
      'The crew showed up when they said they would, every single day, and left the site clean every night. The patio looks better than the renderings.',
  },
  {
    name: 'Tom Rescigno',
    location: 'Milton, ON',
    project: 'Driveway Interlocking',
    rating: 5,
    quote:
      'Communication was the difference. We always knew what was happening and why. Two years on, the driveway hasn\u2019t shifted an inch.',
  },
  {
    name: 'Priya Nair',
    location: 'Oakville, ON',
    project: 'Retaining Wall & Terraced Garden',
    rating: 5,
    quote:
      'They turned a slope we couldn\u2019t use into the best part of our yard. Genuinely impressed by how clean and precise the finished walls are.',
  },
];

export const stats = [
  { value: '10+', label: 'Years Experience' },
  { value: '500+', label: 'Projects Completed' },
  { value: '250+', label: 'Happy Clients' },
  { value: '100%', label: 'Satisfaction Focused' },
];

export const whyChooseUs = [
  { title: 'Experienced Crew', description: 'Every foreman on site has run landscaping crews for a decade or more.' },
  { title: 'Quality Materials', description: 'We build with materials rated for real Ontario freeze-thaw cycles, not the cheapest option available.' },
  { title: 'Reliable Scheduling', description: 'When we give you a start date, we show up on it — and we tell you if anything changes.' },
  { title: 'Detailed Workmanship', description: 'Base prep, drainage, and finishing get the same attention as the parts you can see.' },
  { title: 'Clear Communication', description: 'You get a single point of contact for the life of the project, start to finish.' },
  { title: 'Clean Job Sites', description: 'Materials staged neatly, debris cleared daily, property protected throughout.' },
];

export const processSteps = [
  {
    step: '01',
    title: 'Request an Estimate',
    description: 'Tell us about your property and what you\u2019re looking to build.',
  },
  {
    step: '02',
    title: 'Design & Plan',
    description: 'We develop a plan based on your property, goals, and budget.',
  },
  {
    step: '03',
    title: 'We Build',
    description: 'Our crew handles the project with professional equipment and attention to detail.',
  },
  {
    step: '04',
    title: 'Enjoy Your Space',
    description: 'Your new outdoor space is ready to enjoy.',
  },
];

export const companyValues = [
  { title: 'Work Hard', description: 'There\u2019s no substitute for it, and every crew member on site knows that.' },
  { title: 'Show Up', description: 'On the date we agreed to, with the crew and equipment the job needs.' },
  { title: 'Do It Right', description: 'The first time — even when that means the slower, harder way.' },
  { title: 'Respect The Property', description: 'It\u2019s your home before it\u2019s our job site. We treat it that way.' },
  { title: 'Never Cut Corners', description: 'Base prep and drainage don\u2019t show on install day, but they show in year five.' },
];

export const beforeAfter = {
  before: 'https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?q=80&w=1600&auto=format&fit=crop',
  after: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop',
};

export const img = {
  heroHome: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2400&auto=format&fit=crop', // -> /images/hero/home.jpg
  heroServices: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2000&auto=format&fit=crop', // -> /images/hero/services.jpg
  heroProjects: 'https://images.unsplash.com/photo-1621274790572-7c32596bc67f?q=80&w=2000&auto=format&fit=crop', // -> /images/hero/projects.jpg
  heroAbout: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=2000&auto=format&fit=crop', // -> /images/hero/about.jpg
  heroContact: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=2000&auto=format&fit=crop', // -> /images/hero/contact.jpg
  finalCta: 'https://images.unsplash.com/photo-1601758228041-3caa4b1a5f38?q=80&w=2400&auto=format&fit=crop', // -> /images/cta/final.jpg
  crew: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=1800&auto=format&fit=crop', // -> /images/about/crew.jpg
  equipment: 'https://images.unsplash.com/photo-1591825381442-b6ea6d3c22e4?q=80&w=1800&auto=format&fit=crop', // -> /images/about/equipment.jpg
  ourStory: 'https://images.unsplash.com/photo-1611843467160-25afb8df1074?q=80&w=1800&auto=format&fit=crop', // -> /images/about/story.jpg
};
