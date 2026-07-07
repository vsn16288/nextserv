import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { RoleSwitcherBar } from './components/RoleSwitcherBar';
import { Header } from './components/Header';
import { EmergencyModal } from './components/EmergencyModal';
import { CustomerMarketplace } from './views/CustomerMarketplace';
import { ProviderPortal } from './views/ProviderPortal';
import { AdminDashboard } from './views/AdminDashboard';
import { ArchitectureHub } from './views/ArchitectureHub';
import { LegalHub } from './views/LegalHub';
import { ShieldCheck, Zap, Server, Globe, Heart, CheckCircle2 } from 'lucide-react';

const MainLayout: React.FC = () => {
  const { currentRole, activeTab, setActiveTab } = useApp();
  const [showEmergency, setShowEmergency] = useState(false);

  // Automatically adjust view if role switches to provider or admin
  React.useEffect(() => {
    if (currentRole === 'PROVIDER' && activeTab === 'marketplace') {
      setActiveTab('provider-portal');
    } else if (currentRole === 'SUPER_ADMIN' || currentRole === 'MODERATOR') {
      setActiveTab('admin');
    }
  }, [currentRole]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200">
      
      {/* 1. Global Role Testing Bar */}
      <RoleSwitcherBar />

      {/* 2. Primary Navigation Header */}
      <Header 
        onOpenSOS={() => setShowEmergency(true)} 
      />

      {/* 3. Main Content Views */}
      <main className="flex-1 pb-16">
        {(activeTab === 'marketplace' || activeTab === 'support' || !activeTab) && <CustomerMarketplace />}
        {activeTab === 'provider-portal' && <ProviderPortal />}
        {activeTab === 'admin' && <AdminDashboard />}
        {activeTab === 'architecture' && <ArchitectureHub />}
        {activeTab === 'legal' && <LegalHub />}
      </main>

      {/* 4. Priority Emergency SOS Modal */}
      <EmergencyModal 
        isOpen={showEmergency} 
        onClose={() => setShowEmergency(false)} 
      />

      {/* 5. Footer */}
      <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 text-xs py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white font-black text-sm relative overflow-hidden shadow-sm">
                <div className="w-4 h-4 bg-white rounded-sm rotate-45"></div>
              </div>
              <span className="text-lg font-black text-white tracking-tight">NextServe</span>
              <span className="bg-blue-500/10 text-blue-400 border border-blue-500/20 text-[9px] font-bold px-2 py-0.5 rounded-lg uppercase tracking-wider">
                0% COMMISSION
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed font-normal">
              The world's premier subscription-based local services marketplace by NextForge Technologies. Supporting every country, every language, and zero platform commission.
            </p>
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-blue-400 pt-1">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-ping" />
              <span>Spring Boot 3 / K8s Cluster Online (99.994% SLA)</span>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-xs text-white mb-4 uppercase tracking-[0.2em]">Quick Navigation</h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={() => setActiveTab('marketplace')} className="hover:text-blue-400 transition-colors flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                  Explore Marketplace & AI Diagnosis
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('provider-portal')} className="hover:text-blue-400 transition-colors flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                  Provider Portal ($0 Fee Model)
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('admin')} className="hover:text-blue-400 transition-colors flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                  Enterprise Admin Command Center
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('architecture')} className="hover:text-blue-400 transition-colors flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                  DDD / Clean Architecture Specs
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-xs text-white mb-4 uppercase tracking-[0.2em]">Disruptive Features</h4>
            <ul className="space-y-2.5 text-xs">
              <li className="flex items-center gap-2 text-slate-300">
                <span className="w-1.5 h-1.5 bg-blue-500 rotate-45 inline-block"></span>
                <span>First Accept Wins Engine</span>
              </li>
              <li className="flex items-center gap-2 text-slate-300">
                <span className="w-1.5 h-1.5 bg-blue-500 rotate-45 inline-block"></span>
                <span>AI KYC Biometric Liveness Check</span>
              </li>
              <li className="flex items-center gap-2 text-slate-300">
                <span className="w-1.5 h-1.5 bg-blue-500 rotate-45 inline-block"></span>
                <span>Java 21 / Spring Boot 3 Backend</span>
              </li>
              <li className="flex items-center gap-2 text-slate-300">
                <span className="w-1.5 h-1.5 bg-blue-500 rotate-45 inline-block"></span>
                <span>195 Countries & Localization</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-xs text-white mb-4 uppercase tracking-[0.2em]">Legal & Compliance</h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={() => setActiveTab('legal')} className="hover:text-blue-400 transition-colors flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-slate-600 rounded-full"></span>
                  Privacy Policy & GDPR
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('legal')} className="hover:text-blue-400 transition-colors flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-slate-600 rounded-full"></span>
                  0% Commission Provider Terms
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('legal')} className="hover:text-blue-400 transition-colors flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-slate-600 rounded-full"></span>
                  Marketplace Disclaimer & Liability
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('legal')} className="hover:text-blue-400 transition-colors flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-slate-600 rounded-full"></span>
                  Subscription Refund Policy
                </button>
              </li>
            </ul>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-[11px] text-slate-400">© 2026 NextForge Technologies. All rights reserved. World's Largest Local Services Platform.</div>
          <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest">
            <span className="text-slate-500">v3.4.0-PROD</span>
            <span className="text-blue-400">OWASP Hardened</span>
            <span className="text-emerald-400">100% Provider Payouts</span>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}
