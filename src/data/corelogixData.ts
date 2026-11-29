export interface ServiceItem {
  id: 'storage-services' | 'package-handling' | 'pickup-delivery' | 'moving-assistance';
  index: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  idealFor: string[];
  includes: string[];
  ctaLabel: string;
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  iconName: 'shield' | 'zap' | 'package' | 'compass' | 'users';
}

export interface StepItem {
  number: string;
  title: string;
  description: string;
  detail: string;
}

export const BRAND_INFO = {
  name: 'CORELOGIX',
  tagline: 'Store Smart. Move Easy.',
  messaging: 'We Store It. We Move It. We Deliver It.',
  description:
    'CORELOGIX makes storage and logistics simple, convenient, and reliable for students, individuals, and the general public. We provide storage services, package handling, pickup and delivery, and moving assistance.',
  whatsappDisplay: '0915 159 0199',
  whatsappNumber: '2349151590199',
  whatsappUrl: 'https://wa.me/2349151590199',
  email: 'corelogix02@gmail.com',
  emailHref: 'mailto:corelogix02@gmail.com',
  instagramUrl: 'https://www.instagram.com/corelogix_/',
  instagramHandle: '@corelogix_',
  location: 'Pizza Events, Opposite Campus Gate.',
  /** Replace null with the path to the actual CORELOGIX vehicle photograph once provided */
  vehiclePhotoUrl: null as string | null,
} as const;

export function buildWhatsAppEnquiryUrl(message?: string): string {
  if (!message) {
    return BRAND_INFO.whatsappUrl;
  }
  return `${BRAND_INFO.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'How It Works', to: '/how-it-works' },
  { label: 'Reviews', to: '/reviews' },
  { label: 'Contact', to: '/contact' },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'storage-services',
    index: '01',
    title: 'Storage Services',
    shortDescription:
      'Safe temporary and seasonal storage for students, individuals, and households needing extra space.',
    fullDescription:
      'Clean, organized storage built for anyone between spaces. Whether you are travelling, renovating a room, changing apartments, or clearing out personal belongings, your boxes, luggage, and household items stay safe until you need them.',
    idealFor: [
      'Students away on holidays or school breaks',
      'Individuals between apartment leases or relocations',
      'Households and professionals needing temporary extra space',
    ],
    includes: [
      'Clean, dry, and neatly organized storage space',
      'Labeled tracking for each box or luggage item',
      'Flexible storage periods with easy pickup or delivery',
    ],
    ctaLabel: 'Reserve Storage Space',
  },
  {
    id: 'package-handling',
    index: '02',
    title: 'Package Handling',
    shortDescription:
      'Reliable parcel receiving, organized holding, and safekeeping until you are ready to collect.',
    fullDescription:
      'Never miss an important delivery when your day is busy. Send your packages to CORELOGIX at Pizza Events, Opposite Campus Gate for careful intake, safekeeping, and timely collection or forwarding.',
    idealFor: [
      'Online orders when you are at work, in class, or away',
      'Parcels and packages sent by family or suppliers',
      'Multiple deliveries that need safe holding in one place',
    ],
    includes: [
      'Careful intake and secure safekeeping',
      'Prompt arrival updates via WhatsApp',
      'Convenient desk collection or scheduled delivery',
    ],
    ctaLabel: 'Arrange Package Handling',
  },
  {
    id: 'pickup-delivery',
    index: '03',
    title: 'Pickup and Delivery',
    shortDescription:
      'Convenient collection and delivery of packages, luggage, and personal belongings across homes, offices, and residences.',
    fullDescription:
      'Reliable pickup and delivery for individuals, students, and local businesses. Our team collects your boxed belongings, luggage, or parcels from your location and delivers them safely on schedule.',
    idealFor: [
      'Scheduled pickups from homes, offices, and residences',
      'Direct parcel and luggage transport across town',
      'Timely return of stored items when you are back',
    ],
    includes: [
      'Scheduled collection and transport by our team',
      'Careful loading and protective transit handling',
      'Direct WhatsApp updates from pickup to delivery',
    ],
    ctaLabel: 'Schedule a Pickup',
  },
  {
    id: 'moving-assistance',
    index: '04',
    title: 'Moving Assistance',
    shortDescription:
      'Practical loading, transport, and relocation support for smooth residential and personal moves.',
    fullDescription:
      'Changing rooms, moving apartments, or relocating your belongings? Our team takes the heavy work out of moving day by helping organize, load, transport, and unload your items safely.',
    idealFor: [
      'Apartment, lodge, and accommodation relocations',
      'Local moves that need organized transport and extra hands',
      'Moving boxed items into or out of CORELOGIX storage',
    ],
    includes: [
      'Coordinated transport for boxed items and luggage',
      'Careful loading and unloading assistance',
      'Flexible timing arranged around your moving schedule',
    ],
    ctaLabel: 'Book Moving Assistance',
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    id: 'safe-secure',
    title: 'Safe and Secure',
    description:
      'Every box, suitcase, and parcel is logged, organized, and kept in a monitored, dry facility so your belongings stay protected.',
    iconName: 'shield',
  },
  {
    id: 'fast-delivery',
    title: 'Fast Delivery',
    description:
      'Located at Pizza Events, Opposite Campus Gate for quick collection and timely deliveries across nearby neighborhoods.',
    iconName: 'zap',
  },
  {
    id: 'professional-handling',
    title: 'Professional Handling',
    description:
      'From fragile electronics and household items to stacked cartons and luggage, our team handles every item with care.',
    iconName: 'package',
  },
  {
    id: 'stress-free',
    title: 'Stress-Free Logistics',
    description:
      'Skip the packing rush and transport headaches. A quick WhatsApp message sets your storage or delivery in motion.',
    iconName: 'compass',
  },
  {
    id: 'customer-focused',
    title: 'Customer Focused',
    description:
      'Clear WhatsApp communication, straightforward arrangements, and flexible scheduling built for students, individuals, and busy households.',
    iconName: 'users',
  },
];

export const HOW_IT_WORKS_STEPS: StepItem[] = [
  {
    number: '01',
    title: 'Contact Us',
    description: 'Tell us what you need stored, delivered, or moved.',
    detail:
      'Message us on WhatsApp or fill in the enquiry form with your items, pickup address, and preferred dates.',
  },
  {
    number: '02',
    title: 'Arrange Your Service',
    description: 'Confirm your storage, pickup, or delivery timing with our team.',
    detail:
      'We confirm your box count, collection window, or arrival details at Pizza Events, Opposite Campus Gate.',
  },
  {
    number: '03',
    title: "Relax, We've Got It",
    description: 'Let CORELOGIX handle the heavy work from start to finish.',
    detail:
      'We store, safeguard, move, and deliver your belongings safely and on time, so your day stays simple.',
  },
];

export const LIFESTYLE_PHOTOS = {
  deliveryWorkerPhoto: '/assets/aistudio/IMG-20261129-WA0017_cac10b91.jpg',
  cleanPackingPhoto: '/assets/aistudio/IMG-20261129-WA0007_2dd1f61d.jpg',
} as const;
