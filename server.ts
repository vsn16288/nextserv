import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

// Lazy initialization of Gemini SDK
let genAIClient: GoogleGenAI | null = null;
function getGenAI(): GoogleGenAI | null {
  if (!genAIClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey && apiKey !== 'MY_GEMINI_API_KEY') {
      try {
        genAIClient = new GoogleGenAI({ apiKey });
      } catch (e) {
        console.error('Failed to init Gemini SDK:', e);
      }
    }
  }
  return genAIClient;
}

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Mock Database State in Memory
const CATEGORIES = [
  { id: 'cat_1', name: 'Electrician', icon: 'Zap', avgHourlyRate: 45, totalProviders: 142, description: 'Wiring, circuit breakers, lighting, and fault finding.' },
  { id: 'cat_2', name: 'Plumber', icon: 'Wrench', avgHourlyRate: 50, totalProviders: 118, description: 'Pipe leakage, faucet installation, drainage, and water heaters.' },
  { id: 'cat_3', name: 'Carpenter', icon: 'Hammer', avgHourlyRate: 40, totalProviders: 85, description: 'Custom furniture, woodwork repair, doors, and cabinet framing.' },
  { id: 'cat_4', name: 'Painter', icon: 'Paintbrush', avgHourlyRate: 35, totalProviders: 94, description: 'Interior/exterior painting, wall putty, waterproofing, and polishing.' },
  { id: 'cat_5', name: 'Cleaner', icon: 'Sparkles', avgHourlyRate: 25, totalProviders: 210, description: 'Deep home cleaning, office sanitation, move-in/move-out cleaning.' },
  { id: 'cat_6', name: 'AC Repair', icon: 'Wind', avgHourlyRate: 55, totalProviders: 76, description: 'Air conditioner servicing, gas refilling, PCB repair, and installation.' },
  { id: 'cat_7', name: 'Appliance Repair', icon: 'Cpu', avgHourlyRate: 45, totalProviders: 64, description: 'Washing machine, refrigerator, microwave, and dishwasher fixing.' },
  { id: 'cat_8', name: 'Mechanic', icon: 'Cog', avgHourlyRate: 60, totalProviders: 52, description: 'General engine maintenance, diagnostics, and breakdown assistance.' },
  { id: 'cat_9', name: 'Bike Mechanic', icon: 'Bike', avgHourlyRate: 30, totalProviders: 88, description: 'Two-wheeler servicing, chain lube, brake adjustment, and tire punch.' },
  { id: 'cat_10', name: 'Car Mechanic', icon: 'Car', avgHourlyRate: 65, totalProviders: 71, description: 'Car battery jumpstart, oil change, brake pads, and roadside towing.' },
  { id: 'cat_11', name: 'Tutor', icon: 'BookOpen', avgHourlyRate: 35, totalProviders: 156, description: 'Academic coaching, language learning, test prep, and coding classes.' },
  { id: 'cat_12', name: 'Computer Technician', icon: 'Laptop', avgHourlyRate: 50, totalProviders: 92, description: 'PC formatting, virus removal, hardware upgrades, and network setup.' },
  { id: 'cat_13', name: 'Mobile Repair', icon: 'Smartphone', avgHourlyRate: 40, totalProviders: 104, description: 'Screen replacement, battery swap, water damage recovery, and unlocking.' },
  { id: 'cat_14', name: 'Gardener', icon: 'Trees', avgHourlyRate: 30, totalProviders: 45, description: 'Lawn mowing, hedge trimming, landscaping, and plant pest treatment.' },
  { id: 'cat_15', name: 'Pest Control', icon: 'Bug', avgHourlyRate: 70, totalProviders: 38, description: 'Termite proofing, cockroach gel treatment, bedbugs, and rodent control.' },
  { id: 'cat_16', name: 'Home Cleaning', icon: 'Home', avgHourlyRate: 30, totalProviders: 180, description: 'Kitchen degreasing, bathroom scrubbing, sofa shampoo, and vacuuming.' },
  { id: 'cat_17', name: 'Beauty', icon: 'Scissors', avgHourlyRate: 45, totalProviders: 130, description: 'Facial, makeup artist, skincare, waxing, and bridal grooming.' },
  { id: 'cat_18', name: 'Salon', icon: 'Smile', avgHourlyRate: 40, totalProviders: 115, description: 'Hair styling, haircutting, coloring, beard trimming, and spa treatments.' },
  { id: 'cat_19', name: 'Tailor', icon: 'Scissors', avgHourlyRate: 25, totalProviders: 68, description: 'Custom stitching, suit fitting, dress alteration, and embroidery.' },
  { id: 'cat_20', name: 'Photographer', icon: 'Camera', avgHourlyRate: 80, totalProviders: 54, description: 'Event photography, wedding shoots, product catalogs, and videography.' },
  { id: 'cat_21', name: 'Packers Movers', icon: 'Package', avgHourlyRate: 120, totalProviders: 42, description: 'Relocation packing, heavy furniture shifting, transport truck rental.' },
  { id: 'cat_22', name: 'Driver', icon: 'Navigation', avgHourlyRate: 25, totalProviders: 165, description: 'Personal chauffeur, outstation driving, hourly luxury driver services.' },
  { id: 'cat_23', name: 'Cook', icon: 'Utensils', avgHourlyRate: 30, totalProviders: 95, description: 'Daily meal preparation, party catering, dietary and gourmet cooking.' },
  { id: 'cat_24', name: 'Nurse', icon: 'HeartPulse', avgHourlyRate: 50, totalProviders: 62, description: 'Home healthcare, elder care, post-surgery monitoring, and IV drip.' },
  { id: 'cat_25', name: 'Lawyer', icon: 'Scale', avgHourlyRate: 150, totalProviders: 34, description: 'Legal consultation, agreement drafting, property verification, advice.' },
  { id: 'cat_26', name: 'Accountant', icon: 'FileText', avgHourlyRate: 90, totalProviders: 48, description: 'Tax filing, GST compliance, bookkeeping, and financial auditing.' },
  { id: 'cat_27', name: 'Architect', icon: 'Building', avgHourlyRate: 140, totalProviders: 29, description: 'Building blueprints, 3D elevation design, structural engineering.' },
  { id: 'cat_28', name: 'Interior Designer', icon: 'Layout', avgHourlyRate: 110, totalProviders: 41, description: 'Space planning, modular kitchen layout, lighting design, and styling.' },
  { id: 'cat_29', name: 'Water Supplier', icon: 'Droplets', avgHourlyRate: 20, totalProviders: 75, description: 'Bulk drinking water delivery, mineral water cans, tanker booking.' },
  { id: 'cat_30', name: 'Gas Service', icon: 'Flame', avgHourlyRate: 35, totalProviders: 58, description: 'LPG cylinder check, stove repair, pipeline leakage inspection.' }
];

const PROVIDERS = [
  {
    id: 'prov_101',
    name: 'Marcus Vance',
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
    skills: ['High Voltage Wiring', 'Smart Home Setup', 'EV Charger Install', 'Breaker Diagnostics'],
    workingDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    workingRadiusKm: 15,
    subscriptionPlan: 'YEARLY',
    bio: 'Master licensed electrician specializing in smart home automation, solar panel wiring, and emergency electrical troubleshooting. 24/7 rapid response.'
  },
  {
    id: 'prov_102',
    name: 'Elena Rostova',
    businessName: 'Rostova Rapid Plumbing',
    category: 'Plumber',
    rating: 4.8,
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
    skills: ['Pipe Burst Repair', 'Water Heater Replacement', 'Hydro Jetting', 'Leak Detection'],
    workingDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    workingRadiusKm: 10,
    subscriptionPlan: 'YEARLY',
    bio: 'Certified master plumber with 9+ years experience. Expert in non-destructive electronic leak detection and high-pressure drain cleaning.'
  },
  {
    id: 'prov_103',
    name: 'Devon Thorne',
    businessName: 'Thorne Fine Carpentry',
    category: 'Carpenter',
    rating: 4.95,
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
    skills: ['Custom Cabinetry', 'Hardwood Flooring', 'Door & Window Framing', 'Staircase Restoration'],
    workingDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    workingRadiusKm: 20,
    subscriptionPlan: 'QUARTERLY',
    bio: 'Artisanal woodworker and carpenter crafting custom shelving, structural beam repairs, and bespoke residential finishes with surgical precision.'
  },
  {
    id: 'prov_104',
    name: 'Amina Al-Sayed',
    businessName: 'Polaris Climate Systems',
    category: 'AC Repair',
    rating: 4.85,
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
    skills: ['Inverter AC Gas Topup', 'PCB Motherboard Repair', 'Ductless Mini-Split Install', 'Compressor Overhaul'],
    workingDays: ['Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    workingRadiusKm: 18,
    subscriptionPlan: 'MONTHLY',
    bio: 'HVAC certified HVAC engineer. Specializing in low-power inverter systems, duct sanitization, and rapid cooling recovery during peak summer.'
  },
  {
    id: 'prov_105',
    name: 'Carlos Mendoza',
    businessName: 'Mendoza Mobile Automotive',
    category: 'Car Mechanic',
    rating: 4.9,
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
    skills: ['OBD2 Computer Diagnostics', 'Roadside Battery Jump', 'Alternator Rebuild', 'Brake Pad & Rotor Swap'],
    workingDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    workingRadiusKm: 25,
    subscriptionPlan: 'YEARLY',
    bio: 'Mobile auto repair clinic coming directly to your driveway or breakdown location. Master ASE technician equipped with full computer diagnostics.'
  },
  {
    id: 'prov_106',
    name: 'Sarah Jenkins',
    businessName: 'Jenkins Eco Cleaners',
    category: 'Home Cleaning',
    rating: 4.75,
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
    skills: ['Deep Sanitation', 'Steam Upholstery Cleaning', 'Eco-Friendly Chemicals', 'Move-In / Move-Out Polish'],
    workingDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    workingRadiusKm: 12,
    subscriptionPlan: 'MONTHLY',
    bio: 'Using 100% pet-safe, hypoallergenic botanical cleaning agents. We transform messy homes into spotless sanctuaries with military thoroughness.'
  },
  {
    id: 'prov_107',
    name: 'Kenji Takahashi',
    businessName: 'Takahashi Tech & Cyber',
    category: 'Computer Technician',
    rating: 4.98,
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
    skills: ['Data Recovery', 'Custom PC Building', 'MacBook Logic Board Fix', 'Home Mesh Wi-Fi 6 Setup'],
    workingDays: ['Mon', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    workingRadiusKm: 15,
    subscriptionPlan: 'YEARLY',
    bio: 'Former enterprise IT hardware engineer. Fixes laptops, data corruption, network latency, and custom gaming rigs with 100% data privacy guarantee.'
  },
  {
    id: 'prov_108',
    name: 'Chloe Bennett',
    businessName: 'Luxe Mobile Salon & Spa',
    category: 'Beauty',
    rating: 4.88,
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
    skills: ['Bridal Airbrush Makeup', 'Keratin Hair Treatment', 'Organic Facial Treatments', 'Gel Nail Artistry'],
    workingDays: ['Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    workingRadiusKm: 15,
    subscriptionPlan: 'QUARTERLY',
    bio: 'Bringing a 5-star luxury celebrity salon experience directly to your home suite. Using premium organic serums and sterile instruments.'
  }
];

let requests = [
  {
    id: 'req_8921',
    category: 'Electrician',
    title: 'Main Circuit Breaker Tripping Continuously',
    description: 'Whenever we turn on the AC and microwave together, the entire apartment loses power. Need emergency breaker inspection.',
    customerName: 'David Sterling',
    customerPhone: '+1 (555) 019-2834',
    address: '442 Elm Street, Apt 3B, Downtown',
    status: 'PENDING',
    createdAt: new Date(Date.now() - 1000 * 60 * 4).toISOString(), // 4 mins ago
    timeoutSeconds: 300,
    acceptedProviderId: null,
    budgetEstimate: '$80 - $120'
  },
  {
    id: 'req_8922',
    category: 'Plumber',
    title: 'Kitchen Sink Drain Pipe Leaking Badly',
    description: 'Water is pooling under the sink cabinet. Valve seems stuck and pipe joint has sprung a steady drip.',
    customerName: 'Sophie Martinez',
    customerPhone: '+1 (555) 018-9921',
    address: '1088 Oakwood Ave, Suite 12',
    status: 'ACCEPTED',
    createdAt: new Date(Date.now() - 1000 * 60 * 25).toISOString(),
    acceptedProviderId: 'prov_102',
    acceptedProviderName: 'Elena Rostova',
    budgetEstimate: '$60 - $90'
  }
];

// API Endpoints
app.get('/api/v1/health', (req, res) => {
  res.json({
    status: 'ONLINE',
    version: '3.4.0-ENTERPRISE',
    timestamp: new Date().toISOString(),
    platform: 'NextServe by NextForge Technologies',
    architecture: 'Spring Boot 3 / Java 21 / Microservices Simulation',
    services: {
      postgreSql: { status: 'HEALTHY', latencyMs: 3.2, poolSize: 50 },
      redisCache: { status: 'HEALTHY', hitRatio: '94.8%', memoryUsed: '142 MB' },
      kafkaCluster: { status: 'READY', activeBrokers: 3, topics: 18 },
      jwtAuthEngine: { status: 'ACTIVE', algorithm: 'RS256' },
      fcmPushNotifications: { status: 'ONLINE', queueDepth: 0 },
      geminiAiEngine: { status: getGenAI() ? 'CONNECTED' : 'STANDBY_LOCAL_FALLBACK' }
    }
  });
});

app.get('/api/v1/categories', (req, res) => {
  res.json({ success: true, count: CATEGORIES.length, data: CATEGORIES });
});

app.get('/api/v1/providers', (req, res) => {
  const { category, emergencyOnly, maxDistance, query } = req.query;
  let filtered = [...PROVIDERS];

  if (category && category !== 'All') {
    filtered = filtered.filter(p => p.category.toLowerCase() === String(category).toLowerCase());
  }
  if (emergencyOnly === 'true') {
    filtered = filtered.filter(p => p.emergencyService);
  }
  if (maxDistance) {
    filtered = filtered.filter(p => p.distanceKm <= Number(maxDistance));
  }
  if (query) {
    const q = String(query).toLowerCase();
    filtered = filtered.filter(p => 
      p.name.toLowerCase().includes(q) ||
      p.businessName.toLowerCase().includes(q) ||
      p.skills.some(s => s.toLowerCase().includes(q)) ||
      p.bio.toLowerCase().includes(q)
    );
  }

  res.json({ success: true, count: filtered.length, data: filtered });
});

app.get('/api/v1/providers/:id', (req, res) => {
  const provider = PROVIDERS.find(p => p.id === req.params.id);
  if (!provider) return res.status(404).json({ success: false, error: 'Provider not found' });
  res.json({ success: true, data: provider });
});

app.get('/api/v1/requests', (req, res) => {
  res.json({ success: true, count: requests.length, data: requests });
});

app.post('/api/v1/requests', (req, res) => {
  const { category, title, description, customerName, address, customerPhone } = req.body;
  if (!category || !title) {
    return res.status(400).json({ success: false, error: 'Category and title are required' });
  }

  const newReq = {
    id: `req_${Math.floor(1000 + Math.random() * 9000)}`,
    category,
    title,
    description: description || 'Immediate local assistance requested.',
    customerName: customerName || 'Verified Guest Customer',
    customerPhone: customerPhone || '+1 (555) 012-3456',
    address: address || 'Current Detected GPS Location',
    status: 'PENDING',
    createdAt: new Date().toISOString(),
    timeoutSeconds: 300,
    acceptedProviderId: null,
    budgetEstimate: '$50 - $120'
  };

  requests.unshift(newReq);
  res.status(201).json({ success: true, message: 'Request broadcasted to nearby providers!', data: newReq });
});

app.post('/api/v1/requests/:id/accept', (req, res) => {
  const { providerId, providerName } = req.body;
  const reqItem = requests.find(r => r.id === req.params.id);
  if (!reqItem) return res.status(404).json({ success: false, error: 'Request not found' });

  if (reqItem.status !== 'PENDING') {
    return res.status(409).json({
      success: false,
      error: 'JOB_ALREADY_CLOSED',
      message: 'Another provider accepted this request first (First Accept Wins engine).'
    });
  }

  reqItem.status = 'ACCEPTED';
  reqItem.acceptedProviderId = providerId || 'prov_101';
  reqItem.acceptedProviderName = providerName || 'Marcus Vance';

  res.json({
    success: true,
    message: 'Job successfully locked to you! Contact customer directly.',
    data: reqItem
  });
});

app.post('/api/v1/requests/:id/cancel', (req, res) => {
  const reqItem = requests.find(r => r.id === req.params.id);
  if (!reqItem) return res.status(404).json({ success: false, error: 'Request not found' });
  reqItem.status = 'CANCELLED';
  res.json({ success: true, message: 'Request cancelled successfully', data: reqItem });
});

// AI Service Matching & Diagnostic Endpoint
app.post('/api/v1/ai/match', async (req, res) => {
  const { prompt } = req.body;
  if (!prompt) return res.status(400).json({ success: false, error: 'Prompt required' });

  const ai = getGenAI();
  if (ai) {
    try {
      const systemInstruction = `You are the AI Service Diagnostic Engine for NextServe marketplace.
Analyze the user's home or service problem description (which may be in any language).
Return a JSON object with strictly these keys:
- "recommendedCategory": Must be one of: Electrician, Plumber, Carpenter, Painter, Cleaner, AC Repair, Appliance Repair, Mechanic, Bike Mechanic, Car Mechanic, Tutor, Computer Technician, Mobile Repair, Gardener, Pest Control, Home Cleaning, Beauty, Salon, Tailor, Photographer, Packers Movers, Driver, Cook, Nurse, Lawyer, Accountant, Architect, Interior Designer, Water Supplier, Gas Service.
- "urgency": "EMERGENCY" | "HIGH" | "NORMAL"
- "estimatedDuration": e.g. "1 - 2 hours"
- "estimatedCostRange": e.g. "$45 - $80"
- "safetyAdvice": Short actionable safety precaution before provider arrives (e.g., turn off main circuit breaker or water valve).
- "reasoning": 1 sentence explaining why this trade was chosen.
Respond ONLY with valid JSON without markdown wrapping if possible.`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `${systemInstruction}\n\nUser Problem: "${prompt}"`,
        config: { responseMimeType: 'application/json' }
      });

      let text = response.text || '{}';
      const parsed = JSON.parse(text);
      return res.json({ success: true, aiPowered: true, data: parsed });
    } catch (err) {
      console.warn('Gemini API match failed, falling back to local heuristic:', err);
    }
  }

  // Local Heuristic Fallback
  const p = prompt.toLowerCase();
  let category = 'Electrician';
  let urgency = 'NORMAL';
  let advice = 'Ensure the work area is clear and take photos of the issue.';
  let cost = '$50 - $100';

  if (p.includes('leak') || p.includes('water') || p.includes('pipe') || p.includes('sink') || p.includes('drain') || p.includes('faucet')) {
    category = 'Plumber';
    if (p.includes('flood') || p.includes('burst')) urgency = 'EMERGENCY';
    advice = 'Turn off the main water isolation valve under the sink or near the water meter.';
    cost = '$60 - $110';
  } else if (p.includes('ac') || p.includes('cool') || p.includes('heat') || p.includes('air') || p.includes('gas')) {
    category = 'AC Repair';
    advice = 'Turn off power to the AC unit to prevent compressor overheating.';
    cost = '$70 - $150';
  } else if (p.includes('wood') || p.includes('door') || p.includes('table') || p.includes('cabinet') || p.includes('lock')) {
    category = 'Carpenter';
    advice = 'Keep small children and pets away from splintered wood or loose hinges.';
    cost = '$40 - $85';
  } else if (p.includes('spark') || p.includes('breaker') || p.includes('wire') || p.includes('light') || p.includes('power') || p.includes('shock')) {
    category = 'Electrician';
    urgency = 'EMERGENCY';
    advice = 'DO NOT touch exposed wiring. Immediately flip the main electrical circuit breaker off.';
    cost = '$75 - $140';
  } else if (p.includes('car') || p.includes('engine') || p.includes('battery') || p.includes('breakdown') || p.includes('tire') || p.includes('start')) {
    category = 'Car Mechanic';
    urgency = 'HIGH';
    advice = 'Turn on hazard flashers and move to a safe spot off the roadway if possible.';
    cost = '$80 - $180';
  } else if (p.includes('pc') || p.includes('laptop') || p.includes('computer') || p.includes('wifi') || p.includes('virus') || p.includes('screen')) {
    category = 'Computer Technician';
    advice = 'Do not force restart if the hard drive is clicking. Keep unit plugged into a surge protector.';
    cost = '$50 - $95';
  } else if (p.includes('clean') || p.includes('wash') || p.includes('dust') || p.includes('sofa')) {
    category = 'Home Cleaning';
    advice = 'Clear away fragile personal items from surfaces to be sanitized.';
    cost = '$35 - $75';
  }

  res.json({
    success: true,
    aiPowered: false,
    data: {
      recommendedCategory: category,
      urgency,
      estimatedDuration: '1.5 - 2.5 hours',
      estimatedCostRange: cost,
      safetyAdvice: advice,
      reasoning: `Matched based on keyword analysis of "${prompt.slice(0, 40)}..."`
    }
  });
});

// AI Fraud & Scam Check Endpoint
app.post('/api/v1/ai/fraud-check', async (req, res) => {
  const { entityType, text, details } = req.body;
  
  const ai = getGenAI();
  if (ai && text) {
    try {
      const resp = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Analyze this ${entityType} submission on a local service marketplace for scam indicators, fee evasion attempts, fake KYC identities, or harmful bot behavior:
Text: "${text}"
Details: ${JSON.stringify(details || {})}
Return JSON with:
"riskScore": number 0 to 100 (0=safe, 100=scam),
"verdict": "SAFE" | "SUSPICIOUS" | "HIGH_RISK",
"reasons": array of strings explaining findings,
"recommendedAction": e.g. "Auto-Approve" or "Flag for Human Moderator Review".`,
        config: { responseMimeType: 'application/json' }
      });
      return res.json({ success: true, aiPowered: true, data: JSON.parse(resp.text || '{}') });
    } catch (e) {
      console.warn('Fraud check Gemini failed, using local rules:', e);
    }
  }

  // Heuristic rule check
  const txt = String(text || '').toLowerCase();
  let riskScore = 12;
  let verdict = 'SAFE';
  let reasons = ['Profile info matches standard local provider patterns.', 'No banned phone redirect strings found.'];
  let action = 'Auto-Approve for 24hr trial';

  if (txt.includes('wire transfer') || txt.includes('bitcoin') || txt.includes('telegram me') || txt.includes('crypto') || txt.includes('send advance outside')) {
    riskScore = 88;
    verdict = 'HIGH_RISK';
    reasons = ['Detected off-platform advance fee solicitation string.', 'High risk of escrow bypass scam.'];
    action = 'Block & Notify Security Moderator';
  } else if (txt.includes('guaranteed 1000%') || txt.includes('test test') || txt.includes('asdf')) {
    riskScore = 65;
    verdict = 'SUSPICIOUS';
    reasons = ['Low quality gibberish or unrealistic promotional claims detected.'];
    action = 'Flag for KYC Human Review';
  }

  res.json({
    success: true,
    aiPowered: false,
    data: { riskScore, verdict, reasons, recommendedAction: action }
  });
});

// Admin Analytics & KPIs Endpoint
app.get('/api/v1/admin/analytics', (req, res) => {
  res.json({
    success: true,
    data: {
      metrics: {
        totalCustomers: 48920,
        totalProviders: 3410,
        activeSubscriptions: 2890,
        monthlyRecurringRevenue: 142500, // $142.5k MRR from provider subs!
        jobsCompletedThisMonth: 18450,
        avgResponseTimeSec: 42,
        zeroCommissionSavedForUsers: 485000 // $485k saved vs 20% commission apps!
      },
      revenueByPlan: [
        { name: 'Yearly Plan ($249/yr)', subscribers: 1420, revenue: 353580, share: 62 },
        { name: 'Quarterly Plan ($79/qtr)', subscribers: 850, revenue: 67150, share: 22 },
        { name: 'Monthly Plan ($29/mo)', subscribers: 620, revenue: 17980, share: 16 }
      ],
      topCategoriesDemand: [
        { category: 'Electrician', requests: 4210, growth: '+18%' },
        { category: 'Plumber', requests: 3890, growth: '+14%' },
        { category: 'Home Cleaning', requests: 3450, growth: '+25%' },
        { category: 'AC Repair', requests: 2980, growth: '+42%' },
        { category: 'Car Mechanic', requests: 2150, growth: '+11%' }
      ],
      systemHealth: {
        uptime: '99.994%',
        avgApiLatency: '18ms',
        activeWebSocketConnections: 1240,
        securityRateLimitBlocks: 42,
        aiRequestsProcessed: 89400
      }
    }
  });
});

// Setup Vite Middleware for Dev and Static for Prod
if (process.env.NODE_ENV !== 'production') {
  createViteServer({
    server: { middlewareMode: true },
    appType: 'spa',
  }).then(vite => {
    app.use(vite.middlewares);
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`[NextServe Backend] Server running in Dev Mode on http://localhost:${PORT}`);
    });
  });
} else {
  const distPath = path.join(process.cwd(), 'dist');
  app.use(express.static(distPath));
  app.get('*', (req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[NextServe Backend] Server running in Prod Mode on port ${PORT}`);
  });
}
