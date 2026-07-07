import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ServiceCategory, ProviderProfile, JobRequest } from '../types';
import { 
  Search, 
  Sparkles, 
  MapPin, 
  Star, 
  ShieldCheck, 
  Zap, 
  Wrench, 
  Hammer, 
  Paintbrush, 
  Wind, 
  Cpu, 
  Cog, 
  Bike, 
  Car, 
  BookOpen, 
  Laptop, 
  Smartphone, 
  Trees, 
  Bug, 
  Home, 
  Scissors, 
  Smile, 
  Camera, 
  Package, 
  Navigation, 
  Utensils, 
  HeartPulse, 
  Scale, 
  FileText, 
  Building, 
  Layout, 
  Droplets, 
  Flame, 
  Filter, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  PhoneCall, 
  MessageSquare, 
  X, 
  Send, 
  SlidersHorizontal, 
  Layers, 
  Compass,
  ArrowRight,
  ShieldAlert,
  Award
} from 'lucide-react';
import confetti from 'canvas-confetti';

// Helper to render Lucide icon dynamically
const getCategoryIcon = (iconName: string, className: string = "w-5 h-5") => {
  switch (iconName) {
    case 'Zap': return <Zap className={className} />;
    case 'Wrench': return <Wrench className={className} />;
    case 'Hammer': return <Hammer className={className} />;
    case 'Paintbrush': return <Paintbrush className={className} />;
    case 'Sparkles': return <Sparkles className={className} />;
    case 'Wind': return <Wind className={className} />;
    case 'Cpu': return <Cpu className={className} />;
    case 'Cog': return <Cog className={className} />;
    case 'Bike': return <Bike className={className} />;
    case 'Car': return <Car className={className} />;
    case 'BookOpen': return <BookOpen className={className} />;
    case 'Laptop': return <Laptop className={className} />;
    case 'Smartphone': return <Smartphone className={className} />;
    case 'Trees': return <Trees className={className} />;
    case 'Bug': return <Bug className={className} />;
    case 'Home': return <Home className={className} />;
    case 'Scissors': return <Scissors className={className} />;
    case 'Smile': return <Smile className={className} />;
    case 'Camera': return <Camera className={className} />;
    case 'Package': return <Package className={className} />;
    case 'Navigation': return <Navigation className={className} />;
    case 'Utensils': return <Utensils className={className} />;
    case 'HeartPulse': return <HeartPulse className={className} />;
    case 'Scale': return <Scale className={className} />;
    case 'FileText': return <FileText className={className} />;
    case 'Building': return <Building className={className} />;
    case 'Layout': return <Layout className={className} />;
    case 'Droplets': return <Droplets className={className} />;
    case 'Flame': return <Flame className={className} />;
    default: return <Wrench className={className} />;
  }
};

export const CustomerMarketplace: React.FC = () => {
  const { 
    categories, 
    providers, 
    requests, 
    createRequest, 
    cancelRequest, 
    currentCountry, 
    searchQuery, 
    setSearchQuery, 
    selectedCategoryFilter, 
    setSelectedCategoryFilter, 
    emergencyOnlyFilter, 
    setEmergencyOnlyFilter, 
    maxDistanceFilter, 
    setMaxDistanceFilter, 
    triggerNotification, 
    addAuditLog 
  } = useApp();

  const [aiPrompt, setAiPrompt] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResult, setAiResult] = useState<any>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');
  const [selectedProvider, setSelectedProvider] = useState<ProviderProfile | null>(null);
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [requestForm, setRequestForm] = useState({
    title: '',
    description: '',
    address: '742 Evergreen Terrace, Suite 4B, Downtown',
    phone: currentCountry.phonePrefix + ' (555) 019-3821'
  });

  // Filter providers
  const filteredProviders = providers.filter(p => {
    if (selectedCategoryFilter !== 'All' && p.category.toLowerCase() !== selectedCategoryFilter.toLowerCase()) {
      return false;
    }
    if (emergencyOnlyFilter && !p.emergencyService) {
      return false;
    }
    if (p.distanceKm > maxDistanceFilter) {
      return false;
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const match = p.name.toLowerCase().includes(q) ||
        p.businessName.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.skills.some(s => s.toLowerCase().includes(q)) ||
        p.bio.toLowerCase().includes(q);
      if (!match) return false;
    }
    return true;
  });

  const handleAiDiagnose = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiPrompt.trim()) return;
    setAiLoading(true);
    setAiResult(null);

    try {
      const res = await fetch('/api/v1/ai/match', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: aiPrompt })
      });
      const json = await res.json();
      if (json.success && json.data) {
        setAiResult(json.data);
        if (json.data.recommendedCategory) {
          setSelectedCategoryFilter(json.data.recommendedCategory);
        }
        addAuditLog('AI_DIAGNOSIS_QUERY', `Query: "${aiPrompt.slice(0, 30)}..." -> Matched: ${json.data.recommendedCategory}`);
      }
    } catch (err) {
      console.warn('AI diagnosis failed:', err);
    } finally {
      setAiLoading(false);
    }
  };

  const handleSendJobRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProvider) return;

    createRequest({
      category: selectedProvider.category,
      title: requestForm.title || `Request for ${selectedProvider.category}`,
      description: requestForm.description || `Customer requested ${selectedProvider.name} for local assistance.`,
      customerName: 'Verified Guest Customer',
      customerPhone: requestForm.phone,
      address: requestForm.address,
      budgetEstimate: `${currentCountry.currencySymbol}${selectedProvider.hourlyRate} / hr base rate`
    });

    try {
      confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
    } catch (e) {/* silent */}

    setShowRequestModal(false);
    setSelectedProvider(null);
    setRequestForm({ title: '', description: '', address: '742 Evergreen Terrace, Suite 4B, Downtown', phone: currentCountry.phonePrefix + ' (555) 019-3821' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      
      {/* 1. Hero Banner & AI Problem Diagnostic Search */}
      <div className="relative overflow-hidden rounded-2xl bg-slate-900 text-white p-8 sm:p-12 border border-slate-800 shadow-sm">
        <div className="absolute -top-12 -right-12 w-64 h-64 border-[32px] border-white/5 rounded-full pointer-events-none" />
        <div className="absolute -bottom-12 -left-12 w-48 h-48 border-[24px] border-blue-500/10 rounded-full pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20 text-[10px] font-bold uppercase tracking-widest">
              <span className="w-1.5 h-1.5 bg-blue-400 rotate-45 inline-block animate-pulse"></span>
              AI Problem-to-Trade Diagnosis Engine
            </span>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-bold uppercase tracking-widest">
              <ShieldCheck className="w-3.5 h-3.5" /> 0% Commission • Direct Payments
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Find Nearby Professionals. <br />
            <span className="text-blue-400">
              Zero Markup. Direct Booking.
            </span>
          </h1>
          <p className="text-slate-300 text-xs sm:text-sm max-w-2xl leading-relaxed font-normal">
            Describe what's broken in your home or office in any language. Our Gemini AI engine diagnoses the exact trade required, estimates duration, and recommends safety advice before the provider arrives!
          </p>

          {/* AI Search Bar Form */}
          <form onSubmit={handleAiDiagnose} className="flex flex-col sm:flex-row gap-2.5 pt-2">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                placeholder="e.g., 'ac is blowing hot air and buzzing' or 'preciso de encanador urgente'..."
                className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-slate-950/80 border border-slate-700 text-white placeholder-slate-500 text-xs font-medium focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>
            <button
              type="submit"
              disabled={aiLoading}
              className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-widest shadow-sm transition-all active:scale-95 disabled:opacity-50 shrink-0"
            >
              {aiLoading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                  <span>Diagnosing...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-blue-200" />
                  <span>AI Diagnose & Match</span>
                </>
              )}
            </button>
          </form>

          {/* AI Diagnosis Result Card */}
          {aiResult && (
            <div className="mt-6 p-6 rounded-2xl bg-slate-950 border border-blue-500/40 shadow-sm space-y-4 animate-fadeIn text-left">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-600/20 text-blue-400 font-bold flex items-center justify-center border border-blue-500/30">
                    {getCategoryIcon('Sparkles', 'w-5 h-5')}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">Recommended Trade: {aiResult.recommendedCategory}</h4>
                    <p className="text-[11px] text-slate-400 mt-0.5">{aiResult.reasoning}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {aiResult.urgency === 'EMERGENCY' ? (
                    <span className="px-2.5 py-1 rounded-lg bg-rose-500/20 text-rose-400 border border-rose-500/30 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 animate-pulse">
                      <AlertTriangle className="w-3.5 h-3.5" /> EMERGENCY
                    </span>
                  ) : (
                    <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold uppercase tracking-wider">
                      {aiResult.urgency || 'NORMAL'} URGENCY
                    </span>
                  )}
                  <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 text-[10px] font-mono font-bold">
                    Est: {aiResult.estimatedCostRange || '$50-$100'}
                  </span>
                </div>
              </div>

              {aiResult.safetyAdvice && (
                <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-3.5 flex items-start gap-2.5 text-xs text-amber-200">
                  <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="font-bold text-amber-300 uppercase tracking-wider text-[10px] block mb-0.5">Before Provider Arrives:</strong> {aiResult.safetyAdvice}
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between pt-1 text-xs">
                <span className="text-slate-400">Filter applied to: <strong className="text-blue-400 uppercase tracking-wider text-[11px]">{aiResult.recommendedCategory}</strong></span>
                <button
                  onClick={() => setAiResult(null)}
                  className="text-[11px] text-slate-400 hover:text-white uppercase tracking-wider font-bold underline"
                >
                  Clear AI Diagnosis
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 2. Service Categories Grid (All 30+ Categories) */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-[0.2em] flex items-center gap-2 mb-1">
              <span className="w-2 h-2 bg-blue-600 rotate-45 inline-block"></span>
              Explore 30+ Service Trades
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
              Verified Marketplace Catalog
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Select a trade to view nearby verified professionals. Zero commission, direct payments.
            </p>
          </div>
          {selectedCategoryFilter !== 'All' && (
            <button
              onClick={() => setSelectedCategoryFilter('All')}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold uppercase tracking-wider hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors"
            >
              <X className="w-3.5 h-3.5" /> Reset Filter ({selectedCategoryFilter})
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          <button
            onClick={() => setSelectedCategoryFilter('All')}
            className={`p-3.5 rounded-2xl border transition-all text-left flex flex-col justify-between h-24 ${
              selectedCategoryFilter === 'All'
                ? 'bg-blue-600 text-white border-blue-600 shadow-sm font-black scale-[1.02]'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-blue-400 text-slate-800 dark:text-slate-200'
            }`}
          >
            <div className="flex items-center justify-between w-full">
              <div className={`p-2 rounded-xl ${selectedCategoryFilter === 'All' ? 'bg-white/20 text-white' : 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400'}`}>
                <Compass className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider opacity-80">{providers.length} Pros</span>
            </div>
            <span className="text-xs font-extrabold truncate">All Categories</span>
          </button>

          {categories.map(cat => {
            const isSelected = selectedCategoryFilter.toLowerCase() === cat.name.toLowerCase();
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategoryFilter(cat.name)}
                className={`p-3.5 rounded-2xl border transition-all text-left flex flex-col justify-between h-24 ${
                  isSelected
                    ? 'bg-blue-600 text-white border-blue-600 shadow-sm font-black scale-[1.02]'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-blue-400 text-slate-800 dark:text-slate-200 group'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <div className={`p-2 rounded-xl transition-colors ${isSelected ? 'bg-white/20 text-white' : 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 group-hover:bg-blue-100 dark:group-hover:bg-blue-900/60'}`}>
                    {getCategoryIcon(cat.icon, "w-5 h-5")}
                  </div>
                  <span className={`text-[10px] font-mono font-bold ${isSelected ? 'text-blue-100' : 'text-slate-400'}`}>
                    ~{currentCountry.currencySymbol}{cat.avgHourlyRate}/h
                  </span>
                </div>
                <span className="text-xs font-extrabold truncate w-full">{cat.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Live Active Customer Requests Tracker ("First Accept Wins" engine status) */}
      {requests.length > 0 && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-white shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
              <h3 className="font-black text-base tracking-tight uppercase">Active Service Broadcasts</h3>
              <span className="bg-blue-500/10 text-blue-400 text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-lg border border-blue-500/20">
                First Accept Wins Engine
              </span>
            </div>
            <span className="text-xs text-slate-400">
              Nearby providers are alerted within radius. First provider to accept locks the job!
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {requests.map(req => (
              <div
                key={req.id}
                className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3 relative overflow-hidden"
              >
                {req.status === 'ACCEPTED' && (
                  <div className="absolute top-0 right-0 bg-emerald-600 text-white font-extrabold text-[9px] px-3 py-1 rounded-bl-xl uppercase tracking-wider flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> JOB LOCKED
                  </div>
                )}
                {req.status === 'PENDING' && (
                  <div className="absolute top-0 right-0 bg-blue-600 text-white font-extrabold text-[9px] px-3 py-1 rounded-bl-xl uppercase tracking-wider flex items-center gap-1 animate-pulse">
                    <Clock className="w-3 h-3" /> BROADCASTING TO PROS...
                  </div>
                )}
                {req.status === 'CANCELLED' && (
                  <div className="absolute top-0 right-0 bg-slate-700 text-white font-extrabold text-[9px] px-3 py-1 rounded-bl-xl uppercase tracking-wider">
                    CANCELLED
                  </div>
                )}

                <div className="flex items-start justify-between pr-24">
                  <div>
                    <span className="text-[9px] font-bold uppercase tracking-widest text-blue-400 bg-blue-950/60 px-2 py-0.5 rounded border border-blue-800/40">
                      {req.category}
                    </span>
                    <h4 className="font-bold text-sm text-white mt-1.5">{req.title}</h4>
                  </div>
                </div>

                <p className="text-xs text-slate-300 line-clamp-2 bg-slate-900 p-2.5 rounded-lg border border-slate-800/80">
                  {req.description}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
                  <span className="flex items-center gap-1 text-slate-400 text-[11px]">
                    <MapPin className="w-3.5 h-3.5 text-blue-400" /> {req.address}
                  </span>
                  <span className="font-mono font-bold text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-800/40">
                    Est: {req.budgetEstimate}
                  </span>
                </div>

                {req.status === 'ACCEPTED' ? (
                  <div className="bg-emerald-950/40 border border-emerald-500/30 rounded-xl p-3 flex items-center justify-between gap-2 mt-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xs">
                        {req.acceptedProviderName?.[0] || 'P'}
                      </div>
                      <div>
                        <div className="text-xs font-bold text-white">{req.acceptedProviderName || 'Verified Provider'}</div>
                        <div className="text-[10px] text-emerald-300 font-mono">Direct contact enabled • 0% platform fee</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => triggerNotification('Direct Call', `Calling provider ${req.acceptedProviderName}...`, 'PUSH')}
                        className="bg-emerald-600 hover:bg-emerald-500 text-white p-2 rounded-lg transition-colors"
                        title="Call Provider Directly"
                      >
                        <PhoneCall className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => triggerNotification('Direct Chat', `Opening WhatsApp / direct messaging with ${req.acceptedProviderName}...`, 'IN_APP')}
                        className="bg-slate-700 hover:bg-slate-600 text-white p-2 rounded-lg transition-colors"
                        title="Open Direct Message"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ) : req.status === 'PENDING' ? (
                  <div className="flex items-center justify-between pt-2 border-t border-slate-800">
                    <span className="text-[11px] text-blue-300 flex items-center gap-1 font-mono">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-ping" /> Waiting for first acceptance...
                    </span>
                    <button
                      onClick={() => cancelRequest(req.id)}
                      className="text-[11px] text-rose-400 hover:text-rose-300 underline font-bold uppercase tracking-wider"
                    >
                      Cancel Request
                    </button>
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. Filter Controls & View Mode (Grid vs Simulated GPS Map) */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Left filters */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* Search keyword filter */}
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search providers by name or skill..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-xs font-medium focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>

          {/* Emergency Only Toggle */}
          <button
            onClick={() => setEmergencyOnlyFilter(!emergencyOnlyFilter)}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider border transition-all ${
              emergencyOnlyFilter
                ? 'bg-rose-600 text-white border-rose-600 shadow-sm animate-pulse'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>24/7 Emergency Only</span>
          </button>

          {/* Max Distance Slider */}
          <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs">
            <MapPin className="w-3.5 h-3.5 text-blue-500" />
            <span className="font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider text-[11px] whitespace-nowrap">Max Radius: {maxDistanceFilter} km</span>
            <input
              type="range"
              min="2"
              max="50"
              value={maxDistanceFilter}
              onChange={(e) => setMaxDistanceFilter(Number(e.target.value))}
              className="w-20 accent-blue-600 cursor-pointer"
            />
          </div>
        </div>

        {/* Right View Switcher */}
        <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 p-1.5 rounded-xl border border-slate-200 dark:border-slate-700 shrink-0 self-end md:self-auto">
          <button
            onClick={() => setViewMode('grid')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
              viewMode === 'grid'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Grid View ({filteredProviders.length})</span>
          </button>
          <button
            onClick={() => setViewMode('map')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
              viewMode === 'map'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <MapPin className="w-3.5 h-3.5" />
            <span>Live Map View</span>
          </button>
        </div>
      </div>

      {/* 5. Marketplace Feed: Grid or Simulated GPS Map */}
      {viewMode === 'map' ? (
        <div className="bg-slate-900 border-2 border-indigo-500/30 rounded-3xl p-6 relative overflow-hidden shadow-2xl min-h-[500px] flex flex-col justify-between">
          
          {/* Simulated Radar Background */}
          <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:24px_24px] opacity-30 pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 border border-indigo-500/20 rounded-full animate-ping" style={{ animationDuration: '4s' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border border-cyan-500/30 rounded-full" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border border-emerald-500/40 rounded-full bg-emerald-500/5" />

          {/* Customer Center Marker */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center pointer-events-none">
            <span className="bg-indigo-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-lg mb-1 whitespace-nowrap">
              📍 Your Detected GPS Location
            </span>
            <div className="w-6 h-6 rounded-full bg-indigo-600 border-2 border-white shadow-xl flex items-center justify-center animate-bounce">
              <span className="w-2 h-2 rounded-full bg-white" />
            </div>
          </div>

          {/* Provider Markers on Map */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 bg-slate-950/80 backdrop-blur-md p-4 rounded-2xl border border-slate-800">
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-indigo-400 animate-bounce" />
              <span className="text-xs font-bold text-white">Live GPS Map Simulation • {filteredProviders.length} Providers in {maxDistanceFilter}km Radius</span>
            </div>
            <span className="text-[11px] text-slate-400">Click any marker card below to view verified KYC profile & direct rates</span>
          </div>

          {/* Floating Provider Cards arranged around the map */}
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 my-8">
            {filteredProviders.slice(0, 6).map((prov) => (
              <div
                key={prov.id}
                onClick={() => setSelectedProvider(prov)}
                className="bg-slate-900/90 hover:bg-slate-800/90 border border-slate-700/80 hover:border-indigo-500 rounded-2xl p-4 transition-all cursor-pointer shadow-xl flex items-center gap-3 group"
              >
                <img src={prov.avatar} alt={prov.name} className="w-12 h-12 rounded-xl object-cover ring-2 ring-indigo-500/40 group-hover:scale-105 transition-transform" />
                <div className="flex-1 min-w-0 text-left">
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-bold text-xs text-white truncate">{prov.name}</span>
                    <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950/60 px-1.5 py-0.2 rounded border border-emerald-800/40 shrink-0">
                      📍 {prov.distanceKm} km
                    </span>
                  </div>
                  <div className="text-[11px] text-indigo-300 truncate font-medium">{prov.businessName} ({prov.category})</div>
                  <div className="flex items-center gap-2 mt-1 text-[10px] text-slate-400">
                    <span className="flex items-center gap-0.5 text-amber-400 font-bold">
                      <Star className="w-3 h-3 fill-amber-400" /> {prov.rating}
                    </span>
                    <span>•</span>
                    <span className="text-white font-semibold">{currentCountry.currencySymbol}{prov.hourlyRate}/h</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="relative z-10 bg-slate-950/90 backdrop-blur-md p-3 rounded-2xl border border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <span>Enterprise GPS Routing with 0% Platform Commission</span>
            <button
              onClick={() => setViewMode('grid')}
              className="text-indigo-400 hover:text-indigo-300 font-semibold flex items-center gap-1"
            >
              Back to Full Grid View <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredProviders.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-12 text-center space-y-3">
              <Filter className="w-10 h-10 text-slate-400 mx-auto" />
              <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">No Providers Match Your Criteria</h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Try expanding your search radius, resetting category filters, or toggling off 24/7 emergency only mode.
              </p>
              <button
                onClick={() => { setSelectedCategoryFilter('All'); setEmergencyOnlyFilter(false); setMaxDistanceFilter(50); setSearchQuery(''); }}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold uppercase tracking-wider text-xs px-5 py-2.5 rounded-xl shadow-sm transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProviders.map(prov => (
                <div
                  key={prov.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-500 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between space-y-4 group"
                >
                  {/* Top card header */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      <div className="relative">
                        <img src={prov.avatar} alt={prov.name} className="w-14 h-14 rounded-xl object-cover shadow-sm group-hover:scale-105 transition-transform" />
                        {prov.verified && (
                          <span className="absolute -bottom-1 -right-1 bg-blue-600 text-white p-1 rounded-full shadow-sm" title="Government ID & KYC Verified">
                            <ShieldCheck className="w-3 h-3" />
                          </span>
                        )}
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h3 className="font-extrabold text-sm text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                            {prov.name}
                          </h3>
                          {prov.kycStatus === 'APPROVED' && (
                            <span className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border border-emerald-500/20">
                              KYC VERIFIED
                            </span>
                          )}
                        </div>
                        <p className="text-xs font-bold text-blue-600 dark:text-blue-400 mt-0.5">{prov.businessName}</p>
                        <span className="inline-block mt-1 text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-lg">
                          {prov.category} • {prov.experienceYears} yrs exp
                        </span>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="flex items-center justify-end gap-1 font-extrabold text-sm text-amber-500">
                        <Star className="w-4 h-4 fill-amber-500" />
                        <span>{prov.rating}</span>
                      </div>
                      <span className="text-[10px] text-slate-400">({prov.reviewCount} reviews)</span>
                      <div className="mt-1 font-mono text-[11px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-lg border border-emerald-500/20">
                        📍 {prov.distanceKm} km
                      </div>
                    </div>
                  </div>

                  {/* Bio */}
                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed font-normal">
                    {prov.bio}
                  </p>

                  {/* Skills tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {prov.skills.slice(0, 3).map((skill, i) => (
                      <span key={i} className="text-[10px] font-bold uppercase tracking-wider bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded-lg">
                        {skill}
                      </span>
                    ))}
                    {prov.skills.length > 3 && (
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-100 dark:bg-slate-800 text-slate-500 px-1.5 py-0.5 rounded-lg">
                        +{prov.skills.length - 3}
                      </span>
                    )}
                  </div>

                  {/* Footer & Action Button */}
                  <div className="border-t border-slate-100 dark:border-slate-800 pt-4 flex items-center justify-between gap-3">
                    <div>
                      <div className="text-xs font-black text-slate-900 dark:text-white">
                        {currentCountry.currencySymbol}{prov.hourlyRate} <span className="text-[10px] font-normal text-slate-500">/ hr rate</span>
                      </div>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 flex items-center gap-1 mt-0.5">
                        <CheckCircle2 className="w-3 h-3" /> 100% Direct Payout
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setSelectedProvider(prov)}
                        className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold uppercase tracking-wider text-xs transition-colors"
                      >
                        Profile
                      </button>
                      <button
                        onClick={() => { setSelectedProvider(prov); setShowRequestModal(true); }}
                        className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold uppercase tracking-wider text-xs shadow-sm transition-all active:scale-95 flex items-center gap-1.5"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Request Job</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 6. Provider Detail Modal */}
      {selectedProvider && !showRequestModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-2xl w-full shadow-lg overflow-hidden max-h-[90vh] flex flex-col">
            
            {/* Modal Header */}
            <div className="bg-slate-900 text-white p-6 flex items-start justify-between relative border-b border-slate-800">
              <div className="flex items-center gap-4">
                <img src={selectedProvider.avatar} alt={selectedProvider.name} className="w-16 h-16 rounded-xl object-cover ring-2 ring-blue-500 shadow-sm" />
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-xl font-black">{selectedProvider.name}</h2>
                    {selectedProvider.verified && (
                      <span className="bg-blue-600 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-lg flex items-center gap-1">
                        <ShieldCheck className="w-3 h-3" /> Verified KYC
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-bold text-blue-400 mt-0.5">{selectedProvider.businessName}</p>
                  <div className="flex items-center gap-3 text-xs text-slate-300 mt-1">
                    <span className="flex items-center gap-1 text-amber-400 font-bold">
                      <Star className="w-3.5 h-3.5 fill-amber-400" /> {selectedProvider.rating} ({selectedProvider.reviewCount} reviews)
                    </span>
                    <span>•</span>
                    <span>{selectedProvider.completedJobs} jobs completed</span>
                  </div>
                </div>
              </div>
              <button onClick={() => setSelectedProvider(null)} className="text-white/80 hover:text-white p-1 rounded-lg">
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1 text-left">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 dark:bg-slate-800/60 p-4 rounded-xl border border-slate-200 dark:border-slate-800 text-center">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Direct Rate</span>
                  <div className="text-sm font-black text-blue-600 dark:text-blue-400 mt-0.5">
                    {currentCountry.currencySymbol}{selectedProvider.hourlyRate}/h
                  </div>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Distance</span>
                  <div className="text-sm font-black text-slate-800 dark:text-slate-200 mt-0.5">
                    {selectedProvider.distanceKm} km away
                  </div>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Experience</span>
                  <div className="text-sm font-black text-slate-800 dark:text-slate-200 mt-0.5">
                    {selectedProvider.experienceYears} Years
                  </div>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Commission</span>
                  <div className="text-sm font-black text-emerald-600 dark:text-emerald-400 mt-0.5">
                    0% (Direct)
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">About Provider</h4>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-normal">
                  {selectedProvider.bio}
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Verified Skills & Services</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProvider.skills.map((skill, idx) => (
                    <span key={idx} className="bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider">
                      ✓ {skill}
                    </span>
                  ))}
                </div>
              </div>

              {selectedProvider.certificates && (
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Licenses & Certificates (KYC Inspected)</h4>
                  <div className="space-y-1.5">
                    {selectedProvider.certificates.map((cert, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700">
                        <Award className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span className="font-bold">{cert}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 bg-emerald-50 dark:bg-emerald-950/30 p-4 rounded-xl border border-emerald-200 dark:border-emerald-900/50">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-6 h-6 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <div>
                    <h5 className="font-black text-xs text-emerald-900 dark:text-emerald-300 uppercase tracking-wider">0% Commission Payout Policy</h5>
                    <p className="text-[11px] text-emerald-800 dark:text-emerald-400">Pay directly via Cash, Bank Transfer, or UPI after service completion!</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
              <button
                onClick={() => setSelectedProvider(null)}
                className="px-5 py-2.5 rounded-xl bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-200 font-bold uppercase tracking-wider text-xs transition-colors"
              >
                Close Profile
              </button>
              <button
                onClick={() => setShowRequestModal(true)}
                className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold uppercase tracking-wider text-xs shadow-sm transition-transform active:scale-95 flex items-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Send Immediate Job Request</span>
              </button>
            </div>

          </div>
        </div>
      )}

      {/* 7. Send Request Modal */}
      {showRequestModal && selectedProvider && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-lg w-full shadow-lg overflow-hidden">
            
            <div className="bg-slate-900 text-white p-6 flex items-start justify-between border-b border-slate-800">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-blue-600 text-white px-2.5 py-0.5 rounded-lg">
                  First Accept Wins Broadcast
                </span>
                <h3 className="text-lg font-black mt-2">Request Service from {selectedProvider.name}</h3>
                <p className="text-xs text-slate-300 mt-0.5">0% platform markup • Direct communication upon acceptance</p>
              </div>
              <button onClick={() => setShowRequestModal(false)} className="text-white/80 hover:text-white p-1 rounded-lg">
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSendJobRequest} className="p-6 space-y-4 text-left">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                  Job Title / Problem Summary *
                </label>
                <input
                  type="text"
                  required
                  value={requestForm.title}
                  onChange={(e) => setRequestForm({ ...requestForm, title: e.target.value })}
                  placeholder="e.g., Leaking under sink or AC filter cleaning"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                  Detailed Description & Preferred Time
                </label>
                <textarea
                  rows={3}
                  value={requestForm.description}
                  onChange={(e) => setRequestForm({ ...requestForm, description: e.target.value })}
                  placeholder="Provide details about the issue and when you need the provider to arrive..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                    Your Contact Phone *
                  </label>
                  <input
                    type="text"
                    required
                    value={requestForm.phone}
                    onChange={(e) => setRequestForm({ ...requestForm, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-mono focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                    Detected GPS Address
                  </label>
                  <input
                    type="text"
                    required
                    value={requestForm.address}
                    onChange={(e) => setRequestForm({ ...requestForm, address: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>
              </div>

              <div className="bg-blue-50 dark:bg-blue-950/40 p-3.5 rounded-xl border border-blue-200 dark:border-blue-800/60 flex items-center justify-between text-xs">
                <span className="font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider text-[11px]">Estimated Base Rate:</span>
                <span className="font-black text-blue-600 dark:text-blue-400 font-mono text-sm">
                  {currentCountry.currencySymbol}{selectedProvider.hourlyRate}/h (Direct Pay)
                </span>
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowRequestModal(false)}
                  className="px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 font-bold uppercase tracking-wider text-xs transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold uppercase tracking-wider text-xs shadow-sm transition-transform active:scale-95"
                >
                  Confirm & Transmit Request 🚀
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
