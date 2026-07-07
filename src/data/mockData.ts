import { ServiceCategory, SubscriptionDetail, LanguageOption, CountryOption, ProviderProfile, JobRequest, Review, AuditLog, FraudAlert } from '../types';

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: 'en', name: 'English', native: 'English', flag: '🇺🇸' },
  { code: 'es', name: 'Spanish', native: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'French', native: 'Français', flag: '🇫🇷' },
  { code: 'ar', name: 'Arabic', native: 'العربية', flag: '🇦🇪' },
  { code: 'hi', name: 'Hindi', native: 'हिन्दी', flag: '🇮🇳' },
  { code: 'pt', name: 'Portuguese', native: 'Português', flag: '🇧🇷' },
  { code: 'de', name: 'German', native: 'Deutsch', flag: '🇩🇪' },
  { code: 'ja', name: 'Japanese', native: '日本語', flag: '🇯🇵' }
];

export const SUPPORTED_COUNTRIES: CountryOption[] = [
  { code: 'US', name: 'United States', currency: 'USD', currencySymbol: '$', phonePrefix: '+1', flag: '🇺🇸' },
  { code: 'UK', name: 'United Kingdom', currency: 'GBP', currencySymbol: '£', phonePrefix: '+44', flag: '🇬🇧' },
  { code: 'CA', name: 'Canada', currency: 'CAD', currencySymbol: 'CA$', phonePrefix: '+1', flag: '🇨🇦' },
  { code: 'AU', name: 'Australia', currency: 'AUD', currencySymbol: 'A$', phonePrefix: '+61', flag: '🇦🇺' },
  { code: 'IN', name: 'India', currency: 'INR', currencySymbol: '₹', phonePrefix: '+91', flag: '🇮🇳' },
  { code: 'BR', name: 'Brazil', currency: 'BRL', currencySymbol: 'R$', phonePrefix: '+55', flag: '🇧🇷' },
  { code: 'AE', name: 'United Arab Emirates', currency: 'AED', currencySymbol: 'AED', phonePrefix: '+971', flag: '🇦🇪' },
  { code: 'SG', name: 'Singapore', currency: 'SGD', currencySymbol: 'S$', phonePrefix: '+65', flag: '🇸🇬' }
];

export const SUBSCRIPTION_PLANS: SubscriptionDetail[] = [
  {
    id: 'FREE_TRIAL',
    name: '30-Day Free Trial',
    price: 0,
    interval: 'first month',
    features: [
      '0% Commission on all jobs',
      'Receive nearby customer job alerts',
      'Basic profile listing with skills & bio',
      'Direct customer phone & chat contact',
      'Working radius up to 10 km',
      'Standard customer reviews'
    ],
    recommended: false,
    savings: 'Try 100% Risk Free'
  },
  {
    id: 'MONTHLY',
    name: 'Pro Monthly Plan',
    price: 29,
    interval: 'per month',
    features: [
      '0% Commission forever (Keep 100% earnings)',
      'Real-time First Accept Wins engine priority',
      'Verified Gold Badge & KYC Checkmark',
      'Working radius up to 25 km',
      'Emergency 24/7 Service tag booster',
      'Multi-language customer auto-translation',
      'Priority in AI search recommendations',
      'Direct bank & offline payment freedom'
    ],
    recommended: false,
    savings: 'Save $150+ vs 20% commission apps'
  },
  {
    id: 'QUARTERLY',
    name: 'Growth Quarterly Plan',
    price: 79,
    interval: 'every 3 months',
    features: [
      'All Pro Monthly Plan features included',
      'Working radius up to 35 km',
      'Featured top placement in category search',
      'Advanced analytics on profile views & clicks',
      'Custom promo codes for your clients',
      'Dedicated WhatsApp VIP support channel',
      'Renewal reminder & grace period protection'
    ],
    recommended: true,
    savings: 'Save 10% vs monthly billing'
  },
  {
    id: 'YEARLY',
    name: 'Enterprise Yearly Plan',
    price: 249,
    interval: 'per year',
    features: [
      'All Growth Quarterly features included',
      'Unlimited working radius up to 50+ km',
      'VIP Featured Banner on city homepage',
      'AI Fraud protection & review dispute shield',
      'White-label quote & invoice generator',
      'Multi-city service dispatch allowance',
      'Franchise & team management dashboard',
      '2 months completely FREE!'
    ],
    recommended: false,
    savings: 'Save 28% ($99/year discount)'
  }
];

export const ALL_CATEGORIES: ServiceCategory[] = [
  { id: 'cat_1', name: 'Electrician', icon: 'Zap', avgHourlyRate: 55, totalProviders: 142, featured: true, description: 'Wiring, circuit breakers, lighting installation, and emergency power fault finding.' },
  { id: 'cat_2', name: 'Plumber', icon: 'Wrench', avgHourlyRate: 60, totalProviders: 118, featured: true, description: 'Pipe leakage, faucet installation, drainage unclogging, and water heaters.' },
  { id: 'cat_3', name: 'Carpenter', icon: 'Hammer', avgHourlyRate: 50, totalProviders: 85, featured: true, description: 'Custom furniture crafting, woodwork repair, door fitting, and cabinet framing.' },
  { id: 'cat_4', name: 'Painter', icon: 'Paintbrush', avgHourlyRate: 40, totalProviders: 94, featured: false, description: 'Interior/exterior painting, wall putty, waterproofing, and wood polishing.' },
  { id: 'cat_5', name: 'Cleaner', icon: 'Sparkles', avgHourlyRate: 35, totalProviders: 210, featured: true, description: 'Deep residential cleaning, office sanitation, move-in/move-out scrubbing.' },
  { id: 'cat_6', name: 'AC Repair', icon: 'Wind', avgHourlyRate: 65, totalProviders: 76, featured: true, description: 'Air conditioner servicing, refrigerant gas refilling, PCB repair, and installation.' },
  { id: 'cat_7', name: 'Appliance Repair', icon: 'Cpu', avgHourlyRate: 50, totalProviders: 64, featured: false, description: 'Washing machine, refrigerator, microwave oven, and dishwasher diagnostics.' },
  { id: 'cat_8', name: 'Mechanic', icon: 'Cog', avgHourlyRate: 60, totalProviders: 52, featured: false, description: 'General engine maintenance, diagnostics, and breakdown assistance.' },
  { id: 'cat_9', name: 'Bike Mechanic', icon: 'Bike', avgHourlyRate: 35, totalProviders: 88, featured: false, description: 'Two-wheeler servicing, chain lubrication, brake adjustment, and tire punch.' },
  { id: 'cat_10', name: 'Car Mechanic', icon: 'Car', avgHourlyRate: 70, totalProviders: 71, featured: true, description: 'Car battery jumpstart, oil change, brake pads, and roadside towing.' },
  { id: 'cat_11', name: 'Tutor', icon: 'BookOpen', avgHourlyRate: 45, totalProviders: 156, featured: false, description: 'Academic coaching, language learning, test prep, and coding classes.' },
  { id: 'cat_12', name: 'Computer Technician', icon: 'Laptop', avgHourlyRate: 60, totalProviders: 92, featured: true, description: 'PC formatting, virus removal, hardware upgrades, and home mesh Wi-Fi setup.' },
  { id: 'cat_13', name: 'Mobile Repair', icon: 'Smartphone', avgHourlyRate: 45, totalProviders: 104, featured: false, description: 'Screen replacement, battery swap, water damage recovery, and unlocking.' },
  { id: 'cat_14', name: 'Gardener', icon: 'Trees', avgHourlyRate: 35, totalProviders: 45, featured: false, description: 'Lawn mowing, hedge trimming, landscape maintenance, and plant pest treatment.' },
  { id: 'cat_15', name: 'Pest Control', icon: 'Bug', avgHourlyRate: 75, totalProviders: 38, featured: false, description: 'Termite proofing, cockroach gel treatment, bedbug fumigation, and rodent control.' },
  { id: 'cat_16', name: 'Home Cleaning', icon: 'Home', avgHourlyRate: 35, totalProviders: 180, featured: false, description: 'Kitchen degreasing, bathroom scrubbing, sofa shampoo, and vacuuming.' },
  { id: 'cat_17', name: 'Beauty', icon: 'Scissors', avgHourlyRate: 50, totalProviders: 130, featured: true, description: 'Facial, makeup artist, skincare, waxing, and bridal grooming at home.' },
  { id: 'cat_18', name: 'Salon', icon: 'Smile', avgHourlyRate: 45, totalProviders: 115, featured: false, description: 'Hair styling, haircutting, coloring, beard trimming, and spa treatments.' },
  { id: 'cat_19', name: 'Tailor', icon: 'Scissors', avgHourlyRate: 30, totalProviders: 68, featured: false, description: 'Custom stitching, suit fitting, dress alteration, and embroidery.' },
  { id: 'cat_20', name: 'Photographer', icon: 'Camera', avgHourlyRate: 90, totalProviders: 54, featured: false, description: 'Event photography, wedding shoots, product catalogs, and videography.' },
  { id: 'cat_21', name: 'Packers Movers', icon: 'Package', avgHourlyRate: 130, totalProviders: 42, featured: true, description: 'Relocation packing, heavy furniture shifting, transport truck rental.' },
  { id: 'cat_22', name: 'Driver', icon: 'Navigation', avgHourlyRate: 30, totalProviders: 165, featured: false, description: 'Personal chauffeur, outstation driving, hourly luxury driver services.' },
  { id: 'cat_23', name: 'Cook', icon: 'Utensils', avgHourlyRate: 35, totalProviders: 95, featured: false, description: 'Daily meal preparation, party catering, dietary and gourmet cooking.' },
  { id: 'cat_24', name: 'Nurse', icon: 'HeartPulse', avgHourlyRate: 55, totalProviders: 62, featured: true, description: 'Home healthcare, elder care, post-surgery monitoring, and IV drip assistance.' },
  { id: 'cat_25', name: 'Lawyer', icon: 'Scale', avgHourlyRate: 160, totalProviders: 34, featured: false, description: 'Legal consultation, agreement drafting, property verification, advice.' },
  { id: 'cat_26', name: 'Accountant', icon: 'FileText', avgHourlyRate: 95, totalProviders: 48, featured: false, description: 'Tax filing, GST compliance, bookkeeping, and financial auditing.' },
  { id: 'cat_27', name: 'Architect', icon: 'Building', avgHourlyRate: 150, totalProviders: 29, featured: false, description: 'Building blueprints, 3D elevation design, structural engineering.' },
  { id: 'cat_28', name: 'Interior Designer', icon: 'Layout', avgHourlyRate: 120, totalProviders: 41, featured: false, description: 'Space planning, modular kitchen layout, lighting design, and styling.' },
  { id: 'cat_29', name: 'Water Supplier', icon: 'Droplets', avgHourlyRate: 25, totalProviders: 75, featured: false, description: 'Bulk drinking water delivery, mineral water cans, tanker booking.' },
  { id: 'cat_30', name: 'Gas Service', icon: 'Flame', avgHourlyRate: 40, totalProviders: 58, featured: false, description: 'LPG cylinder check, stove repair, pipeline leakage inspection.' }
];

export const INITIAL_PROVIDERS: ProviderProfile[] = [
  {
    id: 'prov_101',
    userId: 'usr_101',
    name: 'Marcus Vance',
    email: 'marcus@vanceelectric.com',
    phone: '+1 (555) 019-8821',
    businessName: 'Vance Electric & Power Tech',
    category: 'Electrician',
    rating: 4.9,
    reviewCount: 312,
    experienceYears: 12,
    completedJobs: 480,
    hourlyRate: 55,
    distanceKm: 1.2,
    avatar: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&w=300&q=80',
    verified: true,
    kycStatus: 'APPROVED',
    emergencyService: true,
    availableNow: true,
    languages: ['English', 'Spanish'],
    skills: ['High Voltage Wiring', 'Smart Home Setup', 'EV Charger Install', 'Breaker Diagnostics', 'Solar Grid Hookup'],
    workingDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    workingRadiusKm: 15,
    subscriptionPlan: 'YEARLY',
    subscriptionExpiry: '2027-05-15',
    bio: 'Master licensed electrician specializing in smart home automation, solar panel wiring, and emergency electrical troubleshooting. 24/7 rapid response with 0% commission direct pricing.',
    governmentIdUrl: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=400&q=80',
    selfieUrl: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&w=400&q=80',
    certificates: ['National Electrical Master Cert #E-8891', 'OSHA 30 Safety Certified']
  },
  {
    id: 'prov_102',
    userId: 'usr_102',
    name: 'Elena Rostova',
    email: 'elena@rostovaplumbing.com',
    phone: '+1 (555) 018-9932',
    businessName: 'Rostova Rapid Plumbing',
    category: 'Plumber',
    rating: 4.85,
    reviewCount: 245,
    experienceYears: 9,
    completedJobs: 390,
    hourlyRate: 60,
    distanceKm: 0.8,
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
    verified: true,
    kycStatus: 'APPROVED',
    emergencyService: true,
    availableNow: true,
    languages: ['English', 'Russian'],
    skills: ['Pipe Burst Repair', 'Water Heater Replacement', 'Hydro Jetting', 'Electronic Leak Detection', 'Sewer Line Camera Inspection'],
    workingDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    workingRadiusKm: 10,
    subscriptionPlan: 'YEARLY',
    subscriptionExpiry: '2027-02-10',
    bio: 'Certified master plumber with 9+ years experience. Expert in non-destructive electronic leak detection and high-pressure drain cleaning. We never charge platform markups!',
    governmentIdUrl: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=400&q=80',
    selfieUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    certificates: ['State Plumbing License #PL-9921']
  },
  {
    id: 'prov_103',
    userId: 'usr_103',
    name: 'Devon Thorne',
    email: 'devon@thornewood.com',
    phone: '+1 (555) 017-4481',
    businessName: 'Thorne Fine Carpentry',
    category: 'Carpenter',
    rating: 4.96,
    reviewCount: 189,
    experienceYears: 15,
    completedJobs: 290,
    hourlyRate: 50,
    distanceKm: 2.5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    verified: true,
    kycStatus: 'APPROVED',
    emergencyService: false,
    availableNow: true,
    languages: ['English'],
    skills: ['Custom Cabinetry', 'Hardwood Flooring', 'Door & Window Framing', 'Staircase Restoration', 'Bespoke Bookshelves'],
    workingDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    workingRadiusKm: 20,
    subscriptionPlan: 'QUARTERLY',
    subscriptionExpiry: '2026-09-30',
    bio: 'Artisanal woodworker and carpenter crafting custom shelving, structural beam repairs, and bespoke residential finishes with surgical precision.'
  },
  {
    id: 'prov_104',
    userId: 'usr_104',
    name: 'Amina Al-Sayed',
    email: 'amina@polarisac.com',
    phone: '+1 (555) 016-5591',
    businessName: 'Polaris Climate Systems',
    category: 'AC Repair',
    rating: 4.88,
    reviewCount: 178,
    experienceYears: 7,
    completedJobs: 310,
    hourlyRate: 50,
    distanceKm: 1.7,
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80',
    verified: true,
    kycStatus: 'APPROVED',
    emergencyService: true,
    availableNow: false,
    languages: ['English', 'Arabic', 'French'],
    skills: ['Inverter AC Gas Topup', 'PCB Motherboard Repair', 'Ductless Mini-Split Install', 'Compressor Overhaul', 'Chemical Coil Wash'],
    workingDays: ['Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    workingRadiusKm: 18,
    subscriptionPlan: 'MONTHLY',
    subscriptionExpiry: '2026-08-01',
    bio: 'HVAC certified HVAC engineer. Specializing in low-power inverter systems, duct sanitization, and rapid cooling recovery during peak summer.'
  },
  {
    id: 'prov_105',
    userId: 'usr_105',
    name: 'Carlos Mendoza',
    email: 'carlos@mendozamobile.com',
    phone: '+1 (555) 015-3342',
    businessName: 'Mendoza Mobile Automotive',
    category: 'Car Mechanic',
    rating: 4.92,
    reviewCount: 420,
    experienceYears: 14,
    completedJobs: 650,
    hourlyRate: 70,
    distanceKm: 3.1,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    verified: true,
    kycStatus: 'APPROVED',
    emergencyService: true,
    availableNow: true,
    languages: ['English', 'Spanish'],
    skills: ['OBD2 Computer Diagnostics', 'Roadside Battery Jump', 'Alternator Rebuild', 'Brake Pad & Rotor Swap', 'Serpentine Belt Replacement'],
    workingDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    workingRadiusKm: 25,
    subscriptionPlan: 'YEARLY',
    subscriptionExpiry: '2027-01-15',
    bio: 'Mobile auto repair clinic coming directly to your driveway or breakdown location. Master ASE technician equipped with full computer diagnostics.'
  },
  {
    id: 'prov_106',
    userId: 'usr_106',
    name: 'Sarah Jenkins',
    email: 'sarah@jenkinseco.com',
    phone: '+1 (555) 014-2289',
    businessName: 'Jenkins Eco Cleaners',
    category: 'Home Cleaning',
    rating: 4.79,
    reviewCount: 512,
    experienceYears: 6,
    completedJobs: 820,
    hourlyRate: 35,
    distanceKm: 0.9,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    verified: true,
    kycStatus: 'APPROVED',
    emergencyService: false,
    availableNow: true,
    languages: ['English'],
    skills: ['Deep Sanitation', 'Steam Upholstery Cleaning', 'Eco-Friendly Chemicals', 'Move-In / Move-Out Polish', 'Window Washing'],
    workingDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    workingRadiusKm: 12,
    subscriptionPlan: 'MONTHLY',
    subscriptionExpiry: '2026-07-28',
    bio: 'Using 100% pet-safe, hypoallergenic botanical cleaning agents. We transform messy homes into spotless sanctuaries with military thoroughness.'
  },
  {
    id: 'prov_107',
    userId: 'usr_107',
    name: 'Kenji Takahashi',
    email: 'kenji@takahashitech.com',
    phone: '+1 (555) 013-1198',
    businessName: 'Takahashi Tech & Cyber',
    category: 'Computer Technician',
    rating: 4.99,
    reviewCount: 165,
    experienceYears: 11,
    completedJobs: 275,
    hourlyRate: 60,
    distanceKm: 1.9,
    avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=300&q=80',
    verified: true,
    kycStatus: 'APPROVED',
    emergencyService: true,
    availableNow: true,
    languages: ['English', 'Japanese'],
    skills: ['Data Recovery', 'Custom PC Building', 'MacBook Logic Board Fix', 'Home Mesh Wi-Fi 6 Setup', 'Malware Removal'],
    workingDays: ['Mon', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    workingRadiusKm: 15,
    subscriptionPlan: 'YEARLY',
    subscriptionExpiry: '2027-04-01',
    bio: 'Former enterprise IT hardware engineer. Fixes laptops, data corruption, network latency, and custom gaming rigs with 100% data privacy guarantee.'
  },
  {
    id: 'prov_108',
    userId: 'usr_108',
    name: 'Chloe Bennett',
    email: 'chloe@luxemobilesalon.com',
    phone: '+1 (555) 012-9901',
    businessName: 'Luxe Mobile Salon & Spa',
    category: 'Beauty',
    rating: 4.89,
    reviewCount: 289,
    experienceYears: 8,
    completedJobs: 440,
    hourlyRate: 50,
    distanceKm: 1.4,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80',
    verified: true,
    kycStatus: 'APPROVED',
    emergencyService: false,
    availableNow: true,
    languages: ['English', 'French'],
    skills: ['Bridal Airbrush Makeup', 'Keratin Hair Treatment', 'Organic Facial Treatments', 'Gel Nail Artistry', 'Aromatherapy Massage'],
    workingDays: ['Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    workingRadiusKm: 15,
    subscriptionPlan: 'QUARTERLY',
    subscriptionExpiry: '2026-10-15',
    bio: 'Bringing a 5-star luxury celebrity salon experience directly to your home suite. Using premium organic serums and sterile instruments.'
  },
  {
    id: 'prov_109',
    userId: 'usr_109',
    name: 'Rajesh Kumar',
    email: 'rajesh@kumarpest.com',
    phone: '+1 (555) 011-8832',
    businessName: 'Kumar Armor Pest Control',
    category: 'Pest Control',
    rating: 4.82,
    reviewCount: 142,
    experienceYears: 10,
    completedJobs: 320,
    hourlyRate: 75,
    distanceKm: 3.8,
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80',
    verified: true,
    kycStatus: 'PENDING', // For Admin KYC approval testing!
    emergencyService: true,
    availableNow: true,
    languages: ['English', 'Hindi'],
    skills: ['Termite Proofing', 'Cockroach Gel Treatment', 'Bedbug Heat Fumigation', 'Rodent Sealing', 'Mosquito Fogging'],
    workingDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    workingRadiusKm: 20,
    subscriptionPlan: 'FREE_TRIAL',
    subscriptionExpiry: '2026-07-30',
    bio: 'Licensed pest eradication specialist using WHO-approved odorless chemical gels and botanical barriers. Guaranteed 6-month termite protection.'
  }
];

export const INITIAL_REQUESTS: JobRequest[] = [
  {
    id: 'req_9041',
    category: 'Electrician',
    title: 'Main Circuit Breaker Tripping Continuously',
    description: 'Whenever we turn on the AC and microwave together, the entire apartment loses power. Need emergency breaker inspection and potential wiring load balancing.',
    customerName: 'David Sterling',
    customerPhone: '+1 (555) 019-2834',
    address: '442 Elm Street, Apt 3B, Downtown Core',
    status: 'PENDING',
    createdAt: new Date(Date.now() - 1000 * 60 * 3).toISOString(), // 3 mins ago
    timeoutSeconds: 300,
    acceptedProviderId: null,
    budgetEstimate: '$80 - $140',
    lat: 37.7749,
    lng: -122.4194
  },
  {
    id: 'req_9042',
    category: 'Plumber',
    title: 'Kitchen Sink Drain Pipe Leaking Badly',
    description: 'Water is pooling under the sink cabinet. Valve seems stuck and pipe joint has sprung a steady drip. Flooding risk!',
    customerName: 'Sophie Martinez',
    customerPhone: '+1 (555) 018-9921',
    address: '1088 Oakwood Ave, Suite 12',
    status: 'ACCEPTED',
    createdAt: new Date(Date.now() - 1000 * 60 * 25).toISOString(),
    timeoutSeconds: 300,
    acceptedProviderId: 'prov_102',
    acceptedProviderName: 'Elena Rostova (Rostova Rapid Plumbing)',
    budgetEstimate: '$60 - $90',
    lat: 37.7812,
    lng: -122.4110
  },
  {
    id: 'req_9043',
    category: 'AC Repair',
    title: 'Split AC Blowing Warm Air & Making Buzzing Noise',
    description: 'Our bedroom inverter AC unit stopped cooling suddenly at 2 AM. The outdoor compressor is making a loud electric buzzing sound.',
    customerName: 'Michael Chang',
    customerPhone: '+1 (555) 017-3319',
    address: '720 Market St, Floor 5, Tech District',
    status: 'PENDING',
    createdAt: new Date(Date.now() - 1000 * 60 * 1).toISOString(), // 1 min ago
    timeoutSeconds: 300,
    acceptedProviderId: null,
    budgetEstimate: '$70 - $130',
    lat: 37.7890,
    lng: -122.4014
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev_1',
    jobRequestId: 'req_801',
    providerId: 'prov_101',
    providerName: 'Marcus Vance',
    customerName: 'Jonathan Green',
    rating: 5,
    comment: 'Marcus arrived within 15 minutes! Fixed our sparking distribution board safely and charged exactly what we agreed over the phone. Zero platform fees is amazing!',
    date: '2026-07-04',
    verifiedJob: true
  },
  {
    id: 'rev_2',
    jobRequestId: 'req_802',
    providerId: 'prov_102',
    providerName: 'Elena Rostova',
    customerName: 'Clara Oswald',
    rating: 5,
    comment: 'Elena used electronic sensors to find a hidden slab leak without breaking my bathroom tiles. Absolutely brilliant service and fair direct pricing.',
    date: '2026-07-02',
    verifiedJob: true
  },
  {
    id: 'rev_3',
    jobRequestId: 'req_803',
    providerId: 'prov_105',
    providerName: 'Carlos Mendoza',
    customerName: 'Brian Miller',
    rating: 5,
    comment: 'Jumpstarted my SUV battery on the freeway shoulder in 12 minutes. Honest mechanic who saved my business meeting!',
    date: '2026-06-29',
    verifiedJob: true
  }
];

export const INITIAL_AUDIT_LOGS: AuditLog[] = [
  {
    id: 'log_001',
    timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    actor: 'admin@nextforge.tech',
    role: 'SUPER_ADMIN',
    action: 'SYSTEM_HEALTH_CHECK',
    target: 'Kafka & Redis Cluster',
    ipAddress: '192.168.1.104',
    status: 'SUCCESS'
  },
  {
    id: 'log_002',
    timestamp: new Date(Date.now() - 1000 * 60 * 18).toISOString(),
    actor: 'marcus@vanceelectric.com',
    role: 'PROVIDER',
    action: 'SUBSCRIPTION_RENEWAL',
    target: 'Yearly Enterprise Plan ($249)',
    ipAddress: '172.16.0.45',
    status: 'SUCCESS'
  },
  {
    id: 'log_003',
    timestamp: new Date(Date.now() - 1000 * 60 * 42).toISOString(),
    actor: 'unknown_bot_cluster',
    role: 'GUEST',
    action: 'RATE_LIMIT_TRIGGERED',
    target: '/api/v1/providers/nearby (400 req/min)',
    ipAddress: '45.148.10.88',
    status: 'BLOCKED'
  },
  {
    id: 'log_004',
    timestamp: new Date(Date.now() - 1000 * 60 * 90).toISOString(),
    actor: 'moderator@nextforge.tech',
    role: 'MODERATOR',
    action: 'KYC_APPROVAL',
    target: 'Provider: Elena Rostova (Government ID verified)',
    ipAddress: '10.0.4.19',
    status: 'SUCCESS'
  }
];

export const INITIAL_FRAUD_ALERTS: FraudAlert[] = [
  {
    id: 'frd_901',
    timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    entityId: 'prov_999',
    entityName: 'Quick Fix Home Wire (Unverified)',
    entityType: 'PROVIDER',
    riskScore: 88,
    verdict: 'HIGH_RISK',
    reasons: [
      'Detected automated profile creation from blacklisted IP subnet.',
      'Bio contains solicitation for external cryptocurrency wire transfers before arrival.',
      'Selfie image hash matches known stock photo database.'
    ],
    status: 'OPEN'
  },
  {
    id: 'frd_902',
    timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
    entityId: 'cust_882',
    entityName: 'John Doe Temp Account',
    entityType: 'CUSTOMER',
    riskScore: 65,
    verdict: 'SUSPICIOUS',
    reasons: [
      'Created 12 pending emergency job requests within 4 minutes across 3 different cities.',
      'Possible competitor denial-of-service bot attempting to lock provider schedules.'
    ],
    status: 'INVESTIGATING'
  }
];

export const LEGAL_DOCS = {
  privacyPolicy: {
    title: 'Privacy Policy (GDPR & CCPA Compliant)',
    lastUpdated: 'July 1, 2026',
    content: `NextForge Technologies ("NextServe") respects your privacy. We collect GPS coordinates solely for calculating real-time distances between customers and independent service providers. Under our zero-commission model, we do not store customer credit cards or intervene in private financial settlements between parties. All KYC identity documents (Selfies and Government IDs) are encrypted at rest using AES-256 and stored in secure AWS S3 buckets with automated 90-day retention purge policies.`
  },
  termsOfService: {
    title: 'Terms of Service & Marketplace Disclaimer',
    lastUpdated: 'July 1, 2026',
    content: `1. ROLE OF NEXTSERVE: NextServe is a software subscription marketplace connecting independent local service providers with customers. The platform itself DOES NOT perform services, DOES NOT guarantee work quality, and DOES NOT fix pricing.
2. DIRECT CONTRACTS: Any agreement for home repair, tutoring, mechanical work, or consulting is formed solely between the Customer and the Service Provider. NextForge Technologies is not liable for property damage or delays.
3. FIRST ACCEPT WINS ENGINE: When a customer broadcasts a service request, it is transmitted to nearby eligible providers within their working radius. The first provider to accept locks the job; all other notifications automatically close.`
  },
  providerAgreement: {
    title: 'Service Provider Subscription & Zero-Commission Agreement',
    lastUpdated: 'July 1, 2026',
    content: `1. ZERO COMMISSION GUARANTEE: NextServe charges 0% commission on job payouts. Providers retain 100% of all cash, bank transfer, or digital wallet payments collected from customers.
2. SUBSCRIPTION FEES: Providers maintain access to the dispatch engine via Monthly ($29), Quarterly ($79), or Yearly ($249) subscription plans. Expired subscriptions result in an automatic temporary lock from the live job feed until renewed.
3. KYC & PROFESSIONAL CONDUCT: Providers must submit valid government photo ID and maintain accurate working radius settings. Unprofessional conduct or fraud will result in immediate RBAC account termination.`
  },
  refundPolicy: {
    title: 'Subscription Refund & Cancellation Policy',
    lastUpdated: 'July 1, 2026',
    content: `1. FREE TRIAL: All new providers receive a 30-Day Free Trial with no credit card required.
2. SUBSCRIPTION REFUNDS: If a provider cancels a paid subscription within 7 days of renewal without accepting any jobs during that period, a 100% refund is processed automatically.
3. CUSTOMER-PROVIDER DISPUTES: Because payments occur directly between customer and provider outside the platform, monetary job refunds must be negotiated directly between the parties. Our Support Executives can assist in mediation or moderation.`
  }
};
