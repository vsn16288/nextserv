import React, { useState } from 'react';
import { FileText, Shield, CheckCircle2, Lock, AlertCircle, Scale, Users, Award, BookOpen } from 'lucide-react';
import { LEGAL_DOCS } from '../data/mockData';

export const LegalHub: React.FC = () => {
  const [activeDoc, setActiveDoc] = useState<string>('privacy');

  const legalItems = [
    { id: 'privacy', label: '1. Privacy Policy (GDPR & CCPA)', icon: <Lock className="w-4 h-4" /> },
    { id: 'terms', label: '2. Terms of Service', icon: <Scale className="w-4 h-4" /> },
    { id: 'cookie', label: '3. Cookie Policy', icon: <FileText className="w-4 h-4" /> },
    { id: 'disclaimer', label: '4. Marketplace Disclaimer', icon: <AlertCircle className="w-4 h-4" /> },
    { id: 'provider-agree', label: '5. Provider Agreement ($0 Fee)', icon: <Award className="w-4 h-4" /> },
    { id: 'customer-agree', label: '6. Customer Agreement', icon: <Users className="w-4 h-4" /> },
    { id: 'refund', label: '7. Subscription Refund Policy', icon: <CheckCircle2 className="w-4 h-4" /> },
    { id: 'termination', label: '8. Account Termination Policy', icon: <Shield className="w-4 h-4" /> },
    { id: 'guidelines', label: '9. Community Guidelines', icon: <BookOpen className="w-4 h-4" /> }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 text-left">
      
      {/* Header */}
      <div className="bg-slate-900 text-white p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 relative overflow-hidden">
        <div className="space-y-2 relative z-10">
          <span className="bg-blue-600 text-white font-bold text-[10px] px-2.5 py-0.5 rounded-lg uppercase tracking-wider">
            global compliance & legal hub
          </span>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">NextServe Legal Center</h1>
          <p className="text-slate-300 text-xs sm:text-sm max-w-2xl leading-relaxed font-normal">
            Transparent legal framework governing our zero-commission marketplace, direct customer-provider contracts, and First Accept Wins real-time dispatch engine.
          </p>
        </div>
        <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700 text-xs font-mono text-slate-300 shrink-0 font-bold">
          Last Verified: July 1, 2026
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        
        {/* Left Sidebar Navigation */}
        <div className="space-y-1.5 bg-white dark:bg-slate-900 p-3 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm h-fit">
          <div className="px-3 py-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 dark:border-slate-800 mb-1">
            Select Legal Agreement
          </div>
          {legalItems.map(item => (
            <button
              key={item.id}
              onClick={() => setActiveDoc(item.id)}
              className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider text-left transition-all ${
                activeDoc === item.id
                  ? 'bg-blue-600 text-white shadow-sm font-bold'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <span className={activeDoc === item.id ? 'text-white' : 'text-blue-500 shrink-0'}>{item.icon}</span>
              <span className="truncate">{item.label}</span>
            </button>
          ))}
        </div>

        {/* Right Content Area */}
        <div className="md:col-span-3 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-6">
          
          {activeDoc === 'privacy' && (
            <div className="space-y-4">
              <h3 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-wider">{LEGAL_DOCS.privacyPolicy.title}</h3>
              <div className="text-xs text-slate-500 font-mono">Effective Date: {LEGAL_DOCS.privacyPolicy.lastUpdated}</div>
              <div className="prose dark:prose-invert text-xs text-slate-700 dark:text-slate-300 leading-relaxed space-y-3 pt-2 font-normal">
                <p>{LEGAL_DOCS.privacyPolicy.content}</p>
                <h4 className="font-bold text-slate-900 dark:text-white mt-4 uppercase tracking-wider">1. GPS Location Data Policy</h4>
                <p>Because NextServe relies on proximity matching, we collect real-time geolocation coordinates when a customer opens the explore map or broadcasts a job request. This data is processed in memory to calculate working radius boundaries and is never sold to third-party ad networks.</p>
                <h4 className="font-bold text-slate-900 dark:text-white mt-4 uppercase tracking-wider">2. Zero Commission Data Exemption</h4>
                <p>We do not store credit card numbers, CVV codes, or bank account credentials for customer-provider transactions, as all payments are settled directly between parties via cash, bank transfer, or offline payment apps.</p>
              </div>
            </div>
          )}

          {activeDoc === 'terms' && (
            <div className="space-y-4">
              <h3 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-wider">{LEGAL_DOCS.termsOfService.title}</h3>
              <div className="text-xs text-slate-500 font-mono">Effective Date: {LEGAL_DOCS.termsOfService.lastUpdated}</div>
              <div className="prose dark:prose-invert text-xs text-slate-700 dark:text-slate-300 leading-relaxed space-y-3 pt-2 font-normal">
                <p>{LEGAL_DOCS.termsOfService.content}</p>
              </div>
            </div>
          )}

          {activeDoc === 'provider-agree' && (
            <div className="space-y-4">
              <h3 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-wider">{LEGAL_DOCS.providerAgreement.title}</h3>
              <div className="text-xs text-slate-500 font-mono">Effective Date: {LEGAL_DOCS.providerAgreement.lastUpdated}</div>
              <div className="prose dark:prose-invert text-xs text-slate-700 dark:text-slate-300 leading-relaxed space-y-3 pt-2 font-normal">
                <p>{LEGAL_DOCS.providerAgreement.content}</p>
              </div>
            </div>
          )}

          {activeDoc === 'refund' && (
            <div className="space-y-4">
              <h3 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-wider">{LEGAL_DOCS.refundPolicy.title}</h3>
              <div className="text-xs text-slate-500 font-mono">Effective Date: {LEGAL_DOCS.refundPolicy.lastUpdated}</div>
              <div className="prose dark:prose-invert text-xs text-slate-700 dark:text-slate-300 leading-relaxed space-y-3 pt-2 font-normal">
                <p>{LEGAL_DOCS.refundPolicy.content}</p>
              </div>
            </div>
          )}

          {(activeDoc !== 'privacy' && activeDoc !== 'terms' && activeDoc !== 'provider-agree' && activeDoc !== 'refund') && (
            <div className="space-y-4">
              <h3 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-wider">
                {legalItems.find(i => i.id === activeDoc)?.label}
              </h3>
              <div className="text-xs text-slate-500 font-mono">Effective Date: July 1, 2026 • Verified by NextForge Legal Counsel</div>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed pt-2 font-normal">
                This policy reinforces our commitment to transparency, ethical marketplace conduct, and mutual respect between customers and independent service professionals across all supported international jurisdictions.
              </p>
              <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-400 font-normal">
                <strong>Need custom legal assistance?</strong> Our Support Executives and Country Admins are available 24/7 to resolve jurisdictional questions.
              </div>
            </div>
          )}

          <div className="border-t border-slate-100 dark:border-slate-800 pt-6 flex items-center justify-between text-xs text-slate-500 font-mono">
            <span>© 2026 NextForge Technologies. All rights reserved.</span>
            <button
              onClick={() => console.log('Legal document specification ready for download.')}
              className="text-blue-600 dark:text-blue-400 font-bold uppercase tracking-wider hover:underline"
            >
              Download PDF Spec
            </button>
          </div>

        </div>
      </div>

    </div>
  );
};
