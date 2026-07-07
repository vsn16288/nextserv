import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Wrench, 
  ShieldCheck, 
  Zap, 
  Clock, 
  DollarSign, 
  CheckCircle2, 
  AlertCircle, 
  MapPin, 
  Calendar, 
  Award, 
  Upload, 
  Camera, 
  FileText, 
  TrendingUp, 
  UserCheck, 
  PhoneCall, 
  MessageSquare, 
  SlidersHorizontal, 
  Check, 
  Lock, 
  Sparkles,
  RefreshCw
} from 'lucide-react';
import { SUBSCRIPTION_PLANS } from '../data/mockData';
import { SubscriptionPlanType } from '../types';
import confetti from 'canvas-confetti';

export const ProviderPortal: React.FC = () => {
  const { 
    myProviderProfile, 
    updateMyProfile, 
    requests, 
    acceptRequest, 
    currentCountry, 
    triggerNotification, 
    addAuditLog 
  } = useApp();

  const [activeTab, setActiveTab] = useState<'feed' | 'kyc' | 'subscription' | 'settings'>('feed');
  const [showPlanModal, setShowPlanModal] = useState(false);
  const [uploadingKyc, setUploadingKyc] = useState(false);

  // Filter requests for this provider (pending or accepted by me)
  const availableRequests = requests.filter(r => 
    r.status === 'PENDING' || (r.status === 'ACCEPTED' && r.acceptedProviderId === myProviderProfile.id)
  );

  const handleAcceptJob = (reqId: string) => {
    const res = acceptRequest(reqId);
    if (res.success) {
      try {
        confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
      } catch (e) {/* silent */}
    } else {
      alert(res.message);
    }
  };

  const handleSimulateKycUpload = () => {
    setUploadingKyc(true);
    setTimeout(() => {
      setUploadingKyc(false);
      updateMyProfile({ kycStatus: 'APPROVED', verified: true });
      triggerNotification('KYC Verified! 🎉', 'Your government ID and selfie verification have been approved by the moderator AI.', 'IN_APP');
      addAuditLog('KYC_SELF_VERIFIED', 'Provider uploaded valid ID and selfie');
    }, 1500);
  };

  const handleChangeSubscription = (planId: SubscriptionPlanType) => {
    updateMyProfile({ subscriptionPlan: planId });
    setShowPlanModal(false);
    triggerNotification('Plan Updated! 🌟', `Your provider subscription has been switched to the ${planId} plan. 0% commission active!`, 'PUSH');
    addAuditLog('SUBSCRIPTION_PLAN_CHANGE', `Switched to plan ${planId}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 text-left">
      
      {/* 1. Hero Header & 0% Commission Banner */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex items-center gap-4 relative z-10">
          <img src={myProviderProfile.avatar} alt={myProviderProfile.name} className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover ring-2 ring-blue-500 shadow-sm" />
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight">{myProviderProfile.name}</h1>
              <span className="bg-blue-600 text-white font-bold uppercase tracking-wider text-xs px-2.5 py-0.5 rounded-lg flex items-center gap-1 shadow-sm">
                <ShieldCheck className="w-3.5 h-3.5" /> 0% Commission Pro
              </span>
            </div>
            <p className="text-blue-400 font-bold text-sm mt-0.5">{myProviderProfile.businessName} • {myProviderProfile.category}</p>
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300 mt-2">
              <span className="bg-white/10 px-2.5 py-1 rounded-lg border border-white/10 font-bold uppercase tracking-wider text-[11px]">
                ⭐ {myProviderProfile.rating} ({myProviderProfile.reviewCount} reviews)
              </span>
              <span className="bg-white/10 px-2.5 py-1 rounded-lg border border-white/10 font-mono text-[11px]">
                Rate: {currentCountry.currencySymbol}{myProviderProfile.hourlyRate}/h (You keep 100%)
              </span>
              <span className={`px-2.5 py-1 rounded-lg font-bold uppercase tracking-wider text-[11px] flex items-center gap-1.5 ${myProviderProfile.availableNow ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'bg-slate-800 text-slate-400 border border-slate-700'}`}>
                <span className={`w-2 h-2 rounded-full ${myProviderProfile.availableNow ? 'bg-emerald-400 animate-ping' : 'bg-slate-500'}`} />
                {myProviderProfile.availableNow ? 'ONLINE & READY' : 'OFFLINE'}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row gap-2.5 w-full md:w-auto relative z-10 shrink-0">
          <button
            onClick={() => updateMyProfile({ availableNow: !myProviderProfile.availableNow })}
            className={`px-5 py-3 rounded-xl font-bold uppercase tracking-wider text-xs shadow-sm transition-all flex items-center justify-center gap-2 ${
              myProviderProfile.availableNow
                ? 'bg-amber-600 hover:bg-amber-700 text-white'
                : 'bg-emerald-600 hover:bg-emerald-700 text-white'
            }`}
          >
            <Zap className="w-4 h-4" />
            <span>{myProviderProfile.availableNow ? 'Go Offline / Pause' : 'Go Online (Receive Jobs)'}</span>
          </button>
          <button
            onClick={() => setShowPlanModal(true)}
            className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold uppercase tracking-wider text-xs border border-white/20 shadow-sm transition-colors flex items-center justify-center gap-2"
          >
            <Award className="w-4 h-4 text-blue-400" />
            <span>Plan: {myProviderProfile.subscriptionPlan}</span>
          </button>
        </div>
      </div>

      {/* 2. Portal Navigation Sub-tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3 overflow-x-auto">
        <button
          onClick={() => setActiveTab('feed')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shrink-0 ${
            activeTab === 'feed'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          <Zap className="w-4 h-4" />
          <span>Live Job Feed (First Accept Wins)</span>
          <span className="bg-white/20 text-white px-1.5 py-0.5 rounded-md text-[10px] font-bold">
            {availableRequests.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('kyc')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shrink-0 ${
            activeTab === 'kyc'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          <ShieldCheck className="w-4 h-4" />
          <span>KYC Identity & Verification</span>
          {myProviderProfile.kycStatus === 'APPROVED' ? (
            <span className="bg-emerald-500 text-slate-950 font-bold text-[9px] px-1.5 py-0.5 rounded uppercase tracking-wider">APPROVED</span>
          ) : (
            <span className="bg-amber-500 text-slate-950 font-bold text-[9px] px-1.5 py-0.5 rounded uppercase tracking-wider">PENDING</span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('subscription')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shrink-0 ${
            activeTab === 'subscription'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          <Award className="w-4 h-4" />
          <span>Subscription & $0 Fee Model</span>
        </button>

        <button
          onClick={() => setActiveTab('settings')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shrink-0 ${
            activeTab === 'settings'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          <SlidersHorizontal className="w-4 h-4" />
          <span>Working Radius & Availability</span>
        </button>
      </div>

      {/* 3. Tab Contents */}
      {activeTab === 'feed' && (
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-white flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center">
                <Zap className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <h3 className="font-black text-sm uppercase tracking-wider">Real-Time Request Dispatch Engine</h3>
                <p className="text-xs text-slate-400 font-medium mt-0.5">
                  When a customer within your {myProviderProfile.workingRadiusKm}km radius requests a {myProviderProfile.category}, it appears below.
                </p>
              </div>
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-950/60 border border-amber-800/40 px-3 py-1.5 rounded-xl whitespace-nowrap">
              ⚡ First Accept Wins
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {availableRequests.length === 0 ? (
              <div className="col-span-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-12 text-center space-y-3">
                <Clock className="w-10 h-10 text-slate-400 mx-auto" />
                <h4 className="text-base font-black text-slate-800 dark:text-slate-200 uppercase tracking-wider">No New Requests Right Now</h4>
                <p className="text-xs text-slate-500 max-w-md mx-auto font-normal">
                  Make sure your "Available Now" status is online. You can also switch to Customer view at the top to simulate broadcasting a test request!
                </p>
              </div>
            ) : (
              availableRequests.map(req => {
                const isMyAcceptedJob = req.status === 'ACCEPTED' && req.acceptedProviderId === myProviderProfile.id;
                return (
                  <div
                    key={req.id}
                    className={`rounded-2xl border-2 p-6 transition-all space-y-4 relative overflow-hidden shadow-sm ${
                      isMyAcceptedJob
                        ? 'bg-emerald-950/20 border-emerald-500 dark:bg-emerald-950/40'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-blue-500'
                    }`}
                  >
                    {isMyAcceptedJob ? (
                      <div className="bg-emerald-600 text-white font-bold uppercase tracking-wider text-[10px] px-3 py-1 rounded-lg inline-flex items-center gap-1 shadow-sm">
                        <CheckCircle2 className="w-3 h-3" /> JOB LOCKED TO YOU (0% FEE)
                      </div>
                    ) : (
                      <div className="flex items-center justify-between">
                        <span className="bg-amber-500/20 text-amber-600 dark:text-amber-400 border border-amber-500/30 font-bold text-[10px] px-2.5 py-0.5 rounded-lg uppercase tracking-wider animate-pulse">
                          🚨 INCOMING REQUEST • 5:00 TIMEOUT
                        </span>
                        <span className="text-[11px] font-mono font-bold text-slate-400">#{req.id}</span>
                      </div>
                    )}

                    <div>
                      <h4 className="text-base font-black text-slate-900 dark:text-white">{req.title}</h4>
                      <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl border border-slate-200 dark:border-slate-700/60 leading-relaxed font-normal">
                        {req.description}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="bg-slate-100 dark:bg-slate-800 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Customer Address</span>
                        <span className="font-bold text-slate-800 dark:text-slate-200 truncate block mt-0.5">
                          📍 {req.address}
                        </span>
                      </div>
                      <div className="bg-slate-100 dark:bg-slate-800 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Budget Estimate</span>
                        <span className="font-black text-emerald-600 dark:text-emerald-400 font-mono block mt-0.5">
                          {req.budgetEstimate}
                        </span>
                      </div>
                    </div>

                    {isMyAcceptedJob ? (
                      <div className="space-y-3 pt-2 border-t border-emerald-500/30">
                        <div className="text-xs text-emerald-800 dark:text-emerald-300 font-medium">
                          You won this job! Contact the customer directly to confirm appointment time.
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => triggerNotification('Calling Customer', `Dialing ${req.customerName} at ${req.customerPhone}...`, 'PUSH')}
                            className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold uppercase tracking-wider text-xs py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2"
                          >
                            <PhoneCall className="w-4 h-4" />
                            <span>Call {req.customerPhone}</span>
                          </button>
                          <button
                            onClick={() => triggerNotification('WhatsApp Customer', `Opening direct WhatsApp chat with ${req.customerName}...`, 'IN_APP')}
                            className="bg-slate-800 hover:bg-slate-700 text-white px-4 py-3 rounded-xl font-bold uppercase tracking-wider text-xs transition-colors"
                          >
                            <MessageSquare className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="pt-2">
                        <button
                          onClick={() => handleAcceptJob(req.id)}
                          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold uppercase tracking-wider text-xs py-3.5 rounded-xl shadow-sm transition-all active:scale-95 flex items-center justify-center gap-2"
                        >
                          <Zap className="w-4 h-4 text-amber-300 fill-amber-300" />
                          <span>ACCEPT JOB FIRST (LOCK TO YOU) ⚡</span>
                        </button>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* 4. KYC Identity & Verification Tab */}
      {activeTab === 'kyc' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div>
              <h3 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
                <ShieldCheck className="w-6 h-6 text-emerald-500" />
                KYC Identity & Self-Verification Hub
              </h3>
              <p className="text-xs text-slate-500 mt-1 font-normal">
                To maintain a safe local community without background check fees, we require Government ID and a real-time photo selfie check.
              </p>
            </div>
            {myProviderProfile.kycStatus === 'APPROVED' ? (
              <span className="bg-emerald-500 text-slate-950 font-bold uppercase tracking-wider text-xs px-3 py-1.5 rounded-lg flex items-center gap-1 shadow-sm">
                <Check className="w-4 h-4" /> VERIFIED PROVIDER
              </span>
            ) : (
              <span className="bg-amber-500/20 text-amber-600 dark:text-amber-400 font-bold uppercase tracking-wider text-xs px-3 py-1.5 rounded-lg border border-amber-500/30">
                PENDING AI APPROVAL
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Government ID Card */}
            <div className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-slate-800 dark:text-slate-200 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-blue-500" /> Government Issued Photo ID
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-lg">
                  AES-256 ENCRYPTED
                </span>
              </div>

              <div className="aspect-video rounded-xl overflow-hidden bg-slate-200 dark:bg-slate-900 relative border border-slate-300 dark:border-slate-700 flex items-center justify-center">
                {myProviderProfile.governmentIdUrl ? (
                  <img src={myProviderProfile.governmentIdUrl} alt="Gov ID" className="w-full h-full object-cover" />
                ) : (
                  <div className="text-center p-4 text-slate-400 text-xs">
                    No Government ID uploaded yet.
                  </div>
                )}
                <div className="absolute bottom-2 right-2 bg-slate-950/80 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-lg">
                  ✓ Verified by NextForge AI OCR
                </div>
              </div>

              <p className="text-xs text-slate-500 font-normal">
                Accepted documents: Driver's License, National Passport, or State Identity Card.
              </p>
            </div>

            {/* Selfie Verification Card */}
            <div className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-slate-800 dark:text-slate-200 flex items-center gap-2">
                  <Camera className="w-4 h-4 text-emerald-500" /> Live Liveness Selfie Check
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-2 py-0.5 rounded-lg">
                  BIOMETRIC MATCHED
                </span>
              </div>

              <div className="aspect-video rounded-xl overflow-hidden bg-slate-200 dark:bg-slate-900 relative border border-slate-300 dark:border-slate-700 flex items-center justify-center">
                {myProviderProfile.selfieUrl ? (
                  <img src={myProviderProfile.selfieUrl} alt="Selfie" className="w-full h-full object-cover" />
                ) : (
                  <div className="text-center p-4 text-slate-400 text-xs">
                    No selfie uploaded yet.
                  </div>
                )}
                <div className="absolute bottom-2 right-2 bg-slate-950/80 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-lg">
                  ✓ Face Liveness Score: 99.4%
                </div>
              </div>

              <p className="text-xs text-slate-500 font-normal">
                Selfie must match the photograph on your submitted government identification document.
              </p>
            </div>
          </div>

          <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/60 rounded-2xl p-5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Sparkles className="w-6 h-6 text-blue-600 dark:text-blue-400 shrink-0" />
              <div>
                <h4 className="font-black text-xs uppercase tracking-wider text-slate-900 dark:text-white">Need to update or simulate re-verification?</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 font-normal mt-0.5">Clicking below runs our instant simulated AI OCR & Liveness check for demo purposes.</p>
              </div>
            </div>
            <button
              onClick={handleSimulateKycUpload}
              disabled={uploadingKyc}
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold uppercase tracking-wider text-xs shadow-sm transition-all shrink-0"
            >
              {uploadingKyc ? 'Inspecting ID...' : 'Simulate KYC Re-Verify'}
            </button>
          </div>
        </div>
      )}

      {/* 5. Subscription & $0 Fee Model Tab */}
      {activeTab === 'subscription' && (
        <div className="space-y-6">
          <div className="bg-slate-900 text-white p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="bg-blue-600 text-white font-bold text-[10px] px-2.5 py-0.5 rounded-lg uppercase tracking-wider">
                  disruptive zero-commission model
                </span>
                <h3 className="text-2xl font-black tracking-tight mt-2">Why Pay 20% Commission to Other Apps?</h3>
                <p className="text-slate-300 text-xs mt-1 max-w-2xl font-normal">
                  Traditional service platforms take 20% to 30% out of your hard-earned labor. NextServe is a software subscription marketplace: you pay a small flat fee and keep 100% of your earnings!
                </p>
              </div>
              <button
                onClick={() => setShowPlanModal(true)}
                className="bg-blue-600 hover:bg-blue-500 text-white font-bold uppercase tracking-wider text-xs px-6 py-3 rounded-xl shadow-sm transition-transform active:scale-95"
              >
                Change Subscription Tier
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700">
                <span className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">Current Active Plan</span>
                <div className="text-lg font-black text-blue-400 mt-1">{myProviderProfile.subscriptionPlan} Plan</div>
                <div className="text-xs text-slate-300 mt-0.5 font-mono">Expires: {myProviderProfile.subscriptionExpiry}</div>
              </div>
              <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700">
                <span className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">Est. Monthly Earnings</span>
                <div className="text-lg font-black text-white mt-1">{currentCountry.currencySymbol}4,850.00</div>
                <div className="text-xs text-emerald-400 font-bold mt-0.5 uppercase tracking-wider">+$970 Saved in zero commission!</div>
              </div>
              <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700">
                <span className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">Direct Payment Freedom</span>
                <div className="text-lg font-black text-white mt-1">100% Direct Cash / UPI</div>
                <div className="text-xs text-slate-300 mt-0.5">No payout holds or platform delays</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {SUBSCRIPTION_PLANS.map(plan => {
              const isCurrent = myProviderProfile.subscriptionPlan === plan.id;
              return (
                <div
                  key={plan.id}
                  className={`bg-white dark:bg-slate-900 rounded-2xl p-6 border-2 flex flex-col justify-between transition-all ${
                    isCurrent
                      ? 'border-blue-500 bg-blue-50/10 dark:bg-blue-950/20 shadow-md scale-[1.02]'
                      : plan.recommended
                      ? 'border-blue-400 shadow-sm'
                      : 'border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-1 mb-2">
                      <span className="font-black text-sm text-slate-900 dark:text-white uppercase tracking-wider">{plan.name}</span>
                      {isCurrent && (
                        <span className="bg-blue-600 text-white font-bold uppercase tracking-wider text-[9px] px-2 py-0.5 rounded-lg">
                          ACTIVE
                        </span>
                      )}
                      {!isCurrent && plan.recommended && (
                        <span className="bg-emerald-600 text-white font-bold uppercase tracking-wider text-[9px] px-2 py-0.5 rounded-lg">
                          POPULAR
                        </span>
                      )}
                    </div>

                    <div className="flex items-baseline gap-1 my-3">
                      <span className="text-3xl font-black text-slate-900 dark:text-white font-mono">
                        {currentCountry.currencySymbol}{plan.price}
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">/{plan.interval}</span>
                    </div>
                    {plan.savings && (
                      <span className="inline-block bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 font-bold uppercase tracking-wider text-[10px] px-2 py-0.5 rounded-lg border border-emerald-500/20 mb-4">
                        {plan.savings}
                      </span>
                    )}

                    <ul className="space-y-2.5 text-xs text-slate-600 dark:text-slate-300 font-normal">
                      {plan.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-6">
                    <button
                      onClick={() => handleChangeSubscription(plan.id)}
                      disabled={isCurrent}
                      className={`w-full py-3 rounded-xl font-bold uppercase tracking-wider text-xs transition-all ${
                        isCurrent
                          ? 'bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 cursor-default'
                          : 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm'
                      }`}
                    >
                      {isCurrent ? 'Current Plan' : `Switch to ${plan.name}`}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 6. Working Radius & Settings Tab */}
      {activeTab === 'settings' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6 max-w-3xl">
          <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
            <h3 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
              <SlidersHorizontal className="w-5 h-5 text-blue-500" />
              Working Radius & Service Preferences
            </h3>
            <p className="text-xs text-slate-500 mt-0.5 font-normal">
              Configure how far you are willing to travel for service jobs and toggle emergency priority status.
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  Working GPS Radius: <span className="text-blue-600 dark:text-blue-400 font-black">{myProviderProfile.workingRadiusKm} km</span>
                </label>
                <span className="text-[10px] font-bold text-slate-400">You will only receive customer broadcasts inside this boundary</span>
              </div>
              <input
                type="range"
                min="5"
                max="50"
                value={myProviderProfile.workingRadiusKm}
                onChange={(e) => updateMyProfile({ workingRadiusKm: Number(e.target.value) })}
                className="w-full accent-blue-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-mono mt-1">
                <span>5 km (Local Neighborhood)</span>
                <span>25 km (City Wide)</span>
                <span>50 km (Metro Region)</span>
              </div>
            </div>

            <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-4">
              <div>
                <h4 className="font-black text-sm uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-1.5">
                  <Zap className="w-4 h-4 text-amber-500" /> 24/7 Emergency Service Option
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 font-normal">
                  When enabled, your profile is highlighted with a red badge and boosted during priority SOS emergency broadcasts.
                </p>
              </div>
              <input
                type="checkbox"
                checked={myProviderProfile.emergencyService}
                onChange={(e) => updateMyProfile({ emergencyService: e.target.checked })}
                className="w-5 h-5 accent-emerald-600 rounded cursor-pointer"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                Active Working Days
              </label>
              <div className="flex flex-wrap gap-2">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => {
                  const isSelected = myProviderProfile.workingDays.includes(day);
                  return (
                    <button
                      key={day}
                      type="button"
                      onClick={() => {
                        const nextDays = isSelected
                          ? myProviderProfile.workingDays.filter(d => d !== day)
                          : [...myProviderProfile.workingDays, day];
                        updateMyProfile({ workingDays: nextDays });
                      }}
                      className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all border ${
                        isSelected
                          ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                Your Public Bio / Experience Pitch
              </label>
              <textarea
                rows={3}
                value={myProviderProfile.bio}
                onChange={(e) => updateMyProfile({ bio: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>
          </div>
        </div>
      )}

      {/* 7. Plan Upgrade Modal */}
      {showPlanModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-4xl w-full shadow-lg p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
              <div>
                <h3 className="text-xl font-black text-slate-900 dark:text-white">Select Your Subscription Tier</h3>
                <p className="text-xs text-slate-500 font-normal">All plans include 0% commission forever. Keep 100% of your earnings!</p>
              </div>
              <button onClick={() => setShowPlanModal(false)} className="text-slate-400 hover:text-white p-1 rounded-lg">
                <AlertCircle className="w-6 h-6" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {SUBSCRIPTION_PLANS.filter(p => p.id !== 'FREE_TRIAL').map(plan => (
                <div key={plan.id} className="bg-slate-50 dark:bg-slate-800/60 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 flex flex-col justify-between">
                  <div>
                    <h4 className="font-black text-base text-slate-900 dark:text-white uppercase tracking-wider">{plan.name}</h4>
                    <div className="text-2xl font-black text-blue-600 dark:text-blue-400 font-mono my-2">
                      {currentCountry.currencySymbol}{plan.price} <span className="text-xs font-normal text-slate-500">/{plan.interval}</span>
                    </div>
                    <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300 mt-4 font-normal">
                      {plan.features.map((f, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button
                    onClick={() => handleChangeSubscription(plan.id)}
                    className="w-full mt-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold uppercase tracking-wider text-xs shadow-sm transition-all"
                  >
                    Select {plan.name}
                  </button>
                </div>
              ))}
            </div>
            <button onClick={() => setShowPlanModal(false)} className="w-full py-2.5 rounded-xl bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 text-slate-700 dark:text-slate-300 text-xs font-bold uppercase tracking-wider transition-colors">
              Close Without Changes
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
