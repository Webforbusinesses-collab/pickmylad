export interface LaundryService {
  id: string;
  index: string;
  name: string;
  turnaround: string;
  summary: string;
  careNote: string;
  image?: string;
  visualKind?: 'carpet' | 'shoe' | 'bedding';
  featured?: boolean;
}

export interface WorkVideoItem {
  id: string;
  title: string;
  category: 'Dry Cleaning & Stain Removal' | 'Our Laundromat Facility';
  description: string;
  src: string;
  durationLabel: string;
}

export interface BranchLocation {
  id: string;
  index: string;
  label: string;
  name: string;
  addressLines: string[];
  mapsUrl: string;
  image: string;
  imageAlt: string;
  addressNote?: string;
}

export const BUSINESS_WHATSAPP_DISPLAY = '9640936876';
export const BUSINESS_WHATSAPP_INTL = '919640936876';
export const STORE_MAPS_URL = 'https://maps.app.goo.gl/2knunHAg4zw7QDGw5';
export const BRAND_LOGO_URL = '/assets/aistudio/Pick_My_Laundry_Logo_c9dc7626.png';
export const WASHING_MACHINE_IMAGE_URL =
  '/src/assets/images/washing_machine_studio_1796829616187.jpg';

export const BRANCH_LOCATIONS: BranchLocation[] = [
  {
    id: 'rl-nagar-rampally',
    index: '01',
    label: 'RL Nagar, Rampally',
    name: 'Pick My Laundry – RL Nagar, Rampally',
    addressLines: [
      'Opposite RL Nagar Bus Stop, Rampally',
      'First Floor, Plot No. 9, Survey No. 406',
      'Near Sing Hospital, Keesara Mandal, Medchal-Malkajgiri, Hyderabad, Telangana – 501301',
    ],
    mapsUrl: 'https://maps.app.goo.gl/2knunHAg4zw7QDGw5',
    image: '/src/assets/images/branch_rl_nagar_1796905165726.jpg',
    imageAlt: 'Pick My Laundry RL Nagar Rampally commercial laundromat branch',
  },
  {
    id: 'annojiguda',
    index: '02',
    label: 'Annojiguda',
    name: 'Pick My Laundry, Annojiguda',
    addressLines: [
      'H.No. 18-6, Satya Sai Housing Colony, NTPC Road',
      'Annojiguda, Badesahebguda, Telangana – 500088',
    ],
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Pick+My+Laundry%2C+H.No.+18-6%2C+Satya+Sai+Housing+Colony%2C+NTPC+Road%2C+Annojiguda%2C+Badesahebguda%2C+Telangana+500088',
    image: '/src/assets/images/service_wash_fold_1796829616277.jpg',
    imageAlt: 'Pick My Laundry Annojiguda branch fresh wash and fold garment studio',
  },
  {
    id: 'madhapur',
    index: '03',
    label: 'Madhapur',
    name: 'Pick My Laundry – Madhapur',
    addressLines: ['Madhapur, Hyderabad, Telangana'],
    addressNote: 'Share your exact Madhapur Google Maps link to update pin details.',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Pick+My+Laundry+Madhapur+Hyderabad+Telangana',
    image: '/src/assets/images/branch_madhapur_1796905166190.jpg',
    imageAlt: 'Pick My Laundry Madhapur express garment care branch',
  },
];

export const LAUNDRY_SERVICES: LaundryService[] = [
  {
    id: 'wash-fold',
    index: '01',
    name: 'Wash & Fold',
    turnaround: '24–48 hrs',
    summary:
      'Everyday garments sorted by colour and fabric weight, washed with gentle fabric-safe detergents, tumble dried, and neatly folded.',
    careNote: 'Separate load per customer · Hygienic water filtration',
    image: '/src/assets/images/service_wash_fold_1796829616277.jpg',
    featured: true,
  },
  {
    id: 'wash-iron',
    index: '02',
    name: 'Wash & Steam Iron',
    turnaround: '48 hrs',
    summary:
      'Complete wash cycle paired with crisp high-pressure steam finishing so work shirts, trousers, and daily wear arrive ready for the hanger.',
    careNote: 'Temperature-calibrated pressing · Hanger or folded pack',
    image: '/src/assets/images/service_wash_iron_1796829617108.jpg',
    featured: true,
  },
  {
    id: 'dry-cleaning',
    index: '03',
    name: 'Dry Cleaning & Stain Removal',
    turnaround: '48–72 hrs',
    summary:
      'Targeted pre-spotting for stubborn mud, oil, and water dust stains on white trousers, suits, blazers, and delicate festive garments.',
    careNote: 'Pre-inspection & spot treatment · Fabric-safe solvents',
    image: '/src/assets/images/service_dry_cleaning_1796829616497.jpg',
    featured: true,
  },
  {
    id: 'steam-ironing',
    index: '04',
    name: 'Steam Ironing',
    turnaround: 'Same / Next Day',
    summary:
      'Wrinkle-free steam finishing that relaxes fibres without scorching collars, pleats, or embroidered fabrics.',
    careNote: 'Zero shine marks · Crisp crease control',
    image: '/src/assets/images/service_steam_ironing_1796829618113.jpg',
  },
  {
    id: 'saree-rolling',
    index: '05',
    name: 'Saree Rolling & Polishing',
    turnaround: '72 hrs',
    summary:
      'Specialized care for silk, cotton, and zari sarees using traditional rolling and lustre-preserving finishing.',
    careNote: 'Protective tissue fold · Zari-safe handling',
    image: '/src/assets/images/service_saree_rolling_1796829619092.jpg',
  },
  {
    id: 'carpet-curtain',
    index: '06',
    name: 'Carpet & Curtain Cleaning',
    turnaround: '3–5 Days',
    summary:
      'Deep dust extraction and sanitizing wash for heavy drapes, blackout curtains, and household rugs.',
    careNote: 'Deep allergen extraction · Colour-lock wash',
    image: '/src/assets/images/service_carpet_curtain_1796829822860.jpg',
  },
  {
    id: 'shoe-cleaning',
    index: '07',
    name: 'Shoe & Bag Cleaning',
    turnaround: '48–72 hrs',
    summary:
      'Hand-brushed sole detailing, upper conditioning, and deodorizing care for sneakers, formal leather shoes, and travel bags.',
    careNote: 'Air-dried finish · Odour neutralization',
    image: '/src/assets/images/service_shoe_bag_1796829823029.jpg',
  },
  {
    id: 'bedding-blankets',
    index: '08',
    name: 'Bedding & Blanket Care',
    turnaround: '48–72 hrs',
    summary:
      'High-capacity commercial drum cleaning for comforters, quilts, bedsheets, and pillow covers.',
    careNote: 'Large-drum commercial wash · Fresh-pack wrap',
    image: '/src/assets/images/service_bedding_blankets_1796829823213.jpg',
  },
];

export const WORK_VIDEOS: WorkVideoItem[] = [
  {
    id: 'dry-clean-white-trousers',
    title: 'Deep Stain Inspection & Dry Cleaning',
    category: 'Dry Cleaning & Stain Removal',
    description:
      'Our specialist inspects heavily dust- and mud-stained white trousers in front of our commercial LG stacked machines before dry cleaning them back to crisp white.',
    src: '/assets/aistudio/WhatsApp_Video_2026-12-09_at_8.31.18_PM_31469365.mp4',
    durationLabel: '0:21',
  },
  {
    id: 'store-branches-overview',
    title: 'Store Branches, Dry Cleaning & Steam Ironing',
    category: 'Our Laundromat Facility',
    description:
      'Our team introduces the Pick My Laundry main branch and sister locations while highlighting our stain-removal dry cleaning and steam ironing services.',
    src: '/assets/aistudio/WhatsApp_Video_2026-12-09_at_8.31.18_PM_b058e1c0.mp4',
    durationLabel: '0:24',
  },
  {
    id: 'store-laundromat-tour',
    title: 'Inside Our Pick My Laundry Store',
    category: 'Our Laundromat Facility',
    description:
      'A direct look inside the Pick My Laundry reception counter and our commercial laundromat room powered by stacked washer and dryer units.',
    src: '/assets/aistudio/WhatsApp_Video_2026-12-09_at_8.31.17_PM_ec9f045a.mp4',
    durationLabel: '0:07',
  },
];

export const WHY_CHOOSE_FEATURES = [
  {
    index: '01',
    title: 'Commercial LG Washer-Dryer Systems',
    description:
      'Every batch runs through dedicated commercial-grade stacked drums calibrated for thorough rinse cycles and fabric longevity.',
  },
  {
    index: '02',
    title: 'Individual Customer Wash Loads',
    description:
      'Your clothes are never mixed with another household’s laundry, preserving hygiene and preventing colour transfer.',
  },
  {
    index: '03',
    title: 'Targeted Pre-Wash Stain Inspection',
    description:
      'Collar grime, dust splashes, and tough spots are inspected by hand before treatment so whites come back bright.',
  },
  {
    index: '04',
    title: 'Free 5 KM Doorstep Pickup & Delivery',
    description:
      'Schedule a pickup directly from your phone, share your live GPS pin, and let our rider handle the commute at zero delivery fee within 5 km.',
  },
];
