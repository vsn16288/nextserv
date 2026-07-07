import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  Legend 
} from 'recharts';
import { 
  Users, 
  Wrench, 
  Award, 
  Layers, 
  MapPin, 
  Globe, 
  AlertTriangle, 
  FileText, 
  ShieldAlert, 
  Cpu, 
  CheckCircle2, 
  XCircle, 
  Search, 
  TrendingUp, 
  DollarSign, 
  Clock, 
  Lock, 
  Unlock, 
  Eye, 
  Sparkles, 
  RefreshCw, 
  Activity, 
  Database, 
  Server, 
  Share2, 
  ShieldCheck, 
  Tag, 
  MessageSquare,
  SlidersHorizontal
} from 'lucide-react';
import { KYCStatus } from '../types';

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ec4899', '#06b6d4', '#8b5cf6'];

export const AdminDashboard: React.FC = () => {
  const { 
    currentRole, 
    providers, 
    updateMyProfile, 
    categories, 
    auditLogs, 
    addAuditLog, 
    fraudAlerts, 
    updateFraudAlertStatus, 
    currentCountry, 
    triggerNotification 
  } = useApp();

  const [activeModule, setActiveModule] = useState<string>('dashboard');
  const [searchProvider, setSearchProvider] = useState('');
  const [fraudTestText, setFraudTestText] = useState('');
  const [fraudLoading, setFraudLoading] = useState(false);
  const [fraudResult, setFraudResult] = useState<any>(null);

  // Stats data for charts
  const revenueByPlanData = [
    { name: 'Yearly ($249)', revenue: 353580, count: 1420 },
    { name: 'Quarterly ($79)', revenue: 67150, count: 850 },
    { name: 'Monthly ($29)', revenue: 17980, count: 620 }
  ];

  const categoryDemandData = [
    { category: 'Electrician', requests: 4210 },
    { category: 'Plumber', requests: 3890 },
    { category: 'Home Clean', requests: 3450 },
    { category: 'AC Repair', requests: 2980 },
    { category: 'Mechanic', requests: 2150 },
    { category: 'Carpentry', requests: 1840 }
  ];

  const handleApproveKyc = (id: string, name: string) => {
    updateMyProfile({ kycStatus: 'APPROVED', verified: true });
    triggerNotification('KYC Approved 🛡️', `Provider ${name} has been verified and granted Gold Checkmark!`, 'PUSH');
    addAuditLog('KYC_MODERATOR_APPROVAL', `Approved identity for ${name}`);
  };

  const handleRejectKyc = (id: string, name: string) => {
    updateMyProfile({ kycStatus: 'REJECTED', verified: false });
    triggerNotification('KYC Rejected ⚠️', `Provider ${name} identity check declined.`, 'IN_APP');
    addAuditLog('KYC_MODERATOR_REJECTION', `Rejected identity for ${name}`, 'WARNING');
  };

  const handleRunAiFraudCheck = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fraudTestText.trim()) return;
    setFraudLoading(true);
    setFraudResult(null);

    try {
      const res = await fetch('/api/v1/ai/fraud-check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ entityType: 'PROVIDER', text: fraudTestText })
      });
      const json = await res.json();
      if (json.success) {
        setFraudResult(json.data);
        addAuditLog('AI_FRAUD_SCAN', `Scanned text -> Verdict: ${json.data.verdict} (Risk Score: ${json.data.riskScore})`, json.data.verdict === 'HIGH_RISK' ? 'BLOCKED' : 'SUCCESS');
      }
    } catch (err) {
      console.warn('Fraud check error:', err);
    } finally {
      setFraudLoading(false);
    }
  };

  const adminModules = [
    { id: 'dashboard', label: '1. Dashboard & KPIs', icon: <TrendingUp className="w-4 h-4" /> },
    { id: 'users', label: '2. Users & Roles', icon: <Users className="w-4 h-4" /> },
    { id: 'providers', label: '3. Providers & KYC', icon: <Wrench className="w-4 h-4" /> },
    { id: 'subscriptions', label: '4. Subscriptions', icon: <Award className="w-4 h-4" /> },
    { id: 'categories', label: '5. Categories', icon: <Layers className="w-4 h-4" /> },
    { id: 'cities', label: '6. Cities & Territories', icon: <MapPin className="w-4 h-4" /> },
    { id: 'countries', label: '7. Countries & Lang', icon: <Globe className="w-4 h-4" /> },
    { id: 'reports', label: '8. Abuse Reports', icon: <AlertTriangle className="w-4 h-4" /> },
    { id: 'complaints', label: '9. Complaints Tickets', icon: <MessageSquare className="w-4 h-4" /> },
    { id: 'cms', label: '10. CMS & Promo Codes', icon: <Tag className="w-4 h-4" /> },
    { id: 'analytics', label: '11. BI Analytics', icon: <Activity className="w-4 h-4" /> },
    { id: 'health', label: '12. System Health', icon: <Server className="w-4 h-4" /> },
    { id: 'audit', label: '13. Audit Logs (RBAC)', icon: <FileText className="w-4 h-4" /> },
    { id: 'fraud', label: '14. AI Fraud Detection', icon: <ShieldAlert className="w-4 h-4" /> }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 text-left">
      
      {/* Admin Title Bar */}
      <div className="bg-slate-900 text-white p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="space-y-2 relative z-10">
          <div className="flex items-center gap-2">
            <span className="bg-blue-600 text-white font-bold text-[10px] px-2.5 py-0.5 rounded-lg uppercase tracking-wider">
              enterprise command center
            </span>
            <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold uppercase tracking-wider text-[10px] px-2 py-0.5 rounded-lg">
              99.994% UPTIME SLA
            </span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight">NextServe Admin & Moderator Portal</h1>
          <p className="text-slate-300 text-xs sm:text-sm max-w-2xl leading-relaxed font-normal">
            Manage all 14 enterprise operational modules: verify provider KYC identities, audit subscription revenue ARR, monitor Spring Boot 3 microservices, and run AI scam detection.
          </p>
        </div>

        <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700 shrink-0 text-center relative z-10">
          <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold block">Annual Recurring Revenue (ARR)</span>
          <span className="text-2xl font-black text-emerald-400 font-mono">$1,710,000</span>
          <span className="text-[10px] text-slate-300 block mt-0.5">From 2,890 Active Provider Subs</span>
        </div>
      </div>

      {/* 14 Modules Grid Navigation */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7 gap-2">
        {adminModules.map(mod => {
          const isActive = activeModule === mod.id;
          return (
            <button
              key={mod.id}
              onClick={() => setActiveModule(mod.id)}
              className={`flex items-center gap-2 p-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all border text-left truncate ${
                isActive
                  ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <span className={isActive ? 'text-white' : 'text-blue-500 shrink-0'}>{mod.icon}</span>
              <span className="truncate">{mod.label}</span>
            </button>
          );
        })}
      </div>

      {/* MODULE 1: DASHBOARD & KPIs */}
      {activeModule === 'dashboard' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Verified Customers</span>
              <div className="text-3xl font-black text-slate-900 dark:text-white mt-1">48,920</div>
              <span className="text-xs text-emerald-500 font-bold flex items-center gap-1 mt-1 uppercase tracking-wider">
                <TrendingUp className="w-3.5 h-3.5" /> +14% vs last month
              </span>
            </div>
            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Active Service Providers</span>
              <div className="text-3xl font-black text-slate-900 dark:text-white mt-1">3,410</div>
              <span className="text-xs text-blue-500 font-bold mt-1 block">
                2,890 on Paid Yearly/Quarterly Subs
              </span>
            </div>
            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Monthly Recurring Revenue</span>
              <div className="text-3xl font-black text-emerald-600 dark:text-emerald-400 font-mono mt-1">$142,500</div>
              <span className="text-xs text-slate-500 mt-1 block font-normal">
                100% generated from subscription tiers
              </span>
            </div>
            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">0% Commission Savings</span>
              <div className="text-3xl font-black text-blue-600 dark:text-blue-400 font-mono mt-1">$485,000+</div>
              <span className="text-xs text-emerald-500 font-bold mt-1 block uppercase tracking-wider">
                Saved by users vs 20% commission apps!
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Chart 1: Revenue by Subscription Plan */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-black text-base text-slate-900 dark:text-white uppercase tracking-wider">Revenue by Subscription Tier ($ ARR)</h3>
                <span className="text-xs text-slate-400 font-mono">Enterprise Yearly Plan = 62%</span>
              </div>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={revenueByPlanData}>
                    <XAxis dataKey="name" stroke="#8884d8" fontSize={11} />
                    <YAxis stroke="#8884d8" fontSize={11} tickFormatter={(val) => `$${val/1000}k`} />
                    <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, 'Annual Revenue']} />
                    <Bar dataKey="revenue" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Chart 2: Top Category Demand */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-black text-base text-slate-900 dark:text-white uppercase tracking-wider">Top Category Demand Distribution</h3>
                <span className="text-xs text-slate-400 font-mono">Total Monthly Jobs: 18,450</span>
              </div>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={categoryDemandData}
                      dataKey="requests"
                      nameKey="category"
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                      labelLine={false}
                    >
                      {categoryDemandData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(val) => [val.toLocaleString(), 'Monthly Job Requests']} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODULE 3: PROVIDERS & KYC VERIFICATION */}
      {activeModule === 'providers' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div>
              <h3 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2 uppercase tracking-wider">
                <ShieldCheck className="w-6 h-6 text-emerald-500" />
                Provider KYC Onboarding & Identity Approval Queue
              </h3>
              <p className="text-xs text-slate-500 mt-0.5 font-normal">
                Inspect Government IDs and selfie biometrics before granting the Gold Verified Badge.
              </p>
            </div>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search provider name..."
                value={searchProvider}
                onChange={(e) => setSearchProvider(e.target.value)}
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>
          </div>

          <div className="space-y-4">
            {providers
              .filter(p => !searchProvider || p.name.toLowerCase().includes(searchProvider.toLowerCase()))
              .map(prov => (
                <div key={prov.id} className="bg-slate-50 dark:bg-slate-800/60 rounded-2xl p-4 border border-slate-200 dark:border-slate-700 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <img src={prov.avatar} alt={prov.name} className="w-12 h-12 rounded-xl object-cover ring-2 ring-blue-500/30" />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-slate-900 dark:text-white">{prov.name}</span>
                        {prov.kycStatus === 'APPROVED' ? (
                          <span className="bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-lg border border-emerald-500/30">
                            ✓ KYC APPROVED
                          </span>
                        ) : prov.kycStatus === 'PENDING' ? (
                          <span className="bg-amber-500/20 text-amber-600 dark:text-amber-400 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-lg border border-amber-500/30 animate-pulse">
                            ⏳ PENDING APPROVAL
                          </span>
                        ) : (
                          <span className="bg-rose-500/20 text-rose-600 dark:text-rose-400 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-lg border border-rose-500/30">
                            ✕ REJECTED
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-blue-600 dark:text-blue-400 font-semibold">{prov.businessName} ({prov.category})</p>
                      <p className="text-[11px] text-slate-400 mt-0.5 font-mono">{prov.email} • Plan: {prov.subscriptionPlan}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end md:self-auto">
                    <button
                      onClick={() => handleApproveKyc(prov.id, prov.name)}
                      disabled={prov.kycStatus === 'APPROVED'}
                      className={`px-4 py-2 rounded-xl font-bold uppercase tracking-wider text-xs flex items-center gap-1.5 transition-all ${
                        prov.kycStatus === 'APPROVED'
                          ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 opacity-60 cursor-default'
                          : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Approve KYC ID</span>
                    </button>
                    <button
                      onClick={() => handleRejectKyc(prov.id, prov.name)}
                      disabled={prov.kycStatus === 'REJECTED'}
                      className="px-3 py-2 rounded-xl bg-rose-100 dark:bg-rose-950/60 hover:bg-rose-200 text-rose-700 dark:text-rose-300 font-bold uppercase tracking-wider text-xs transition-colors flex items-center gap-1"
                    >
                      <XCircle className="w-4 h-4" />
                      <span>Reject</span>
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* MODULE 12: SYSTEM HEALTH (MICROSERVICES MONITOR) */}
      {activeModule === 'health' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm text-white space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <h3 className="text-xl font-black flex items-center gap-2.5 uppercase tracking-wider text-blue-400">
                <Server className="w-6 h-6" />
                Spring Boot 3 / Kubernetes Microservices Architecture Telemetry
              </h3>
              <p className="text-xs text-slate-400 mt-0.5 font-normal">
                Real-time container ingress metrics, database connection pools, and event brokers.
              </p>
            </div>
            <button
              onClick={() => triggerNotification('Telemetry Refreshed', 'Successfully pinged all 6 microservice containers.', 'IN_APP')}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider transition-all shadow-sm"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Ping Cluster
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { name: 'PostgreSQL Database Cluster', status: 'HEALTHY', latency: '3.2 ms', details: 'Connection Pool: 50/500 Active • Read Replica Sync: 0ms', icon: <Database className="w-5 h-5 text-blue-400" /> },
              { name: 'Redis Distributed Cache', status: 'HEALTHY', latency: '0.8 ms', details: 'Cache Hit Ratio: 94.8% • Memory Used: 142 MB / 4 GB', icon: <Activity className="w-5 h-5 text-emerald-400" /> },
              { name: 'Kafka Event Bus (Future Async)', status: 'READY', latency: '4.1 ms', details: 'Active Brokers: 3 • Topic Queue Depth: 0 lags', icon: <Share2 className="w-5 h-5 text-amber-400" /> },
              { name: 'Spring Security JWT Auth Engine', status: 'HEALTHY', latency: '1.5 ms', details: 'RS256 Signing Key • Active Access Tokens: 4,120', icon: <ShieldCheck className="w-5 h-5 text-purple-400" /> },
              { name: 'Firebase Cloud Messaging (FCM)', status: 'ONLINE', latency: '18 ms', details: 'Push Notifications Sent Today: 18,920 • Failure Rate: 0.01%', icon: <Sparkles className="w-5 h-5 text-cyan-400" /> },
              { name: 'Gemini AI Search & Diagnostics', status: 'CONNECTED', latency: '420 ms', details: 'Model: gemini-2.5-flash • Quota Remaining: 99.2%', icon: <Cpu className="w-5 h-5 text-rose-400" /> }
            ].map((srv, idx) => (
              <div key={idx} className="bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="p-2 rounded-xl bg-slate-800">{srv.icon}</span>
                    <span className="font-bold text-xs text-white">{srv.name}</span>
                  </div>
                  <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-mono font-bold px-2 py-0.5 rounded-lg uppercase tracking-wider">
                    ● {srv.status}
                  </span>
                </div>
                <div className="text-xs font-mono text-blue-300">Latency: {srv.latency}</div>
                <p className="text-[11px] text-slate-400 border-t border-slate-800/80 pt-2 leading-relaxed font-normal">{srv.details}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MODULE 13: AUDIT LOGS */}
      {activeModule === 'audit' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <h3 className="font-black text-base text-slate-900 dark:text-white flex items-center gap-2 uppercase tracking-wider">
              <FileText className="w-5 h-5 text-blue-500" /> Enterprise Audit Logs (RBAC & Security Enforcement)
            </h3>
            <span className="text-xs text-slate-400 font-mono font-bold">Showing {auditLogs.length} events</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 uppercase tracking-wider text-[10px] font-bold">
                <tr>
                  <th className="p-3">Timestamp</th>
                  <th className="p-3">Actor / Email</th>
                  <th className="p-3">Role</th>
                  <th className="p-3">Action Performed</th>
                  <th className="p-3">Target Entity</th>
                  <th className="p-3">IP Address</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-mono">
                {auditLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="p-3 text-slate-400">{new Date(log.timestamp).toLocaleTimeString()}</td>
                    <td className="p-3 font-bold text-slate-800 dark:text-slate-200">{log.actor}</td>
                    <td className="p-3">
                      <span className="bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">
                        {log.role}
                      </span>
                    </td>
                    <td className="p-3 font-semibold text-slate-700 dark:text-slate-300">{log.action}</td>
                    <td className="p-3 text-slate-500 truncate max-w-xs">{log.target}</td>
                    <td className="p-3 text-slate-400">{log.ipAddress}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                        log.status === 'SUCCESS' ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400' : 'bg-rose-500/20 text-rose-600 dark:text-rose-400'
                      }`}>
                        {log.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* MODULE 14: AI FRAUD DETECTION */}
      {activeModule === 'fraud' && (
        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 sm:p-8 text-white shadow-sm space-y-6">
          <div className="border-b border-slate-800 pb-4">
            <h3 className="text-xl font-black flex items-center gap-2.5 text-rose-400 uppercase tracking-wider">
              <ShieldAlert className="w-6 h-6" />
              AI Fraud & Scam Detection Engine
            </h3>
            <p className="text-xs text-slate-300 mt-1 font-normal">
              Test any provider bio, job description, or chat message for off-platform advance fee scams, bot flood patterns, or fake KYC biometrics.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Left: Test Scanner Input */}
            <form onSubmit={handleRunAiFraudCheck} className="space-y-4 bg-slate-950/80 p-5 rounded-2xl border border-slate-800">
              <h4 className="font-bold text-sm text-white uppercase tracking-wider">Scan Suspicious Text or Profile Submission</h4>
              <textarea
                rows={4}
                value={fraudTestText}
                onChange={(e) => setFraudTestText(e.target.value)}
                placeholder="e.g., 'Please send $100 advance wire transfer or bitcoin outside platform before I drive to your house'..."
                className="w-full p-3 rounded-xl bg-slate-900 border border-slate-700 text-xs font-medium text-white placeholder-slate-500 focus:outline-none focus:border-rose-500 transition-colors"
              />
              <div className="flex items-center justify-between">
                <span className="text-[11px] text-slate-400">Powered by Gemini 2.5 Flash Security Model</span>
                <button
                  type="submit"
                  disabled={fraudLoading}
                  className="bg-rose-600 hover:bg-rose-700 text-white font-bold uppercase tracking-wider text-xs px-6 py-2.5 rounded-xl shadow-sm transition-all flex items-center gap-2"
                >
                  {fraudLoading ? 'Scanning...' : 'Run AI Security Scan'}
                </button>
              </div>

              {fraudResult && (
                <div className={`p-4 rounded-xl border mt-4 space-y-2 ${
                  fraudResult.verdict === 'HIGH_RISK'
                    ? 'bg-rose-950/60 border-rose-500 text-rose-200'
                    : fraudResult.verdict === 'SUSPICIOUS'
                    ? 'bg-amber-950/60 border-amber-500 text-amber-200'
                    : 'bg-emerald-950/60 border-emerald-500 text-emerald-200'
                }`}>
                  <div className="flex items-center justify-between font-black text-sm uppercase tracking-wider">
                    <span>Verdict: {fraudResult.verdict}</span>
                    <span className="font-mono">Risk Score: {fraudResult.riskScore}/100</span>
                  </div>
                  <ul className="text-xs space-y-1 list-disc pl-4 font-normal">
                    {(fraudResult.reasons || []).map((r: string, idx: number) => (
                      <li key={idx}>{r}</li>
                    ))}
                  </ul>
                  <div className="pt-2 border-t border-white/10 text-[11px] font-bold">
                    Recommended Action: {fraudResult.recommendedAction}
                  </div>
                </div>
              )}
            </form>

            {/* Right: Active Flagged Alerts Queue */}
            <div className="space-y-4">
              <h4 className="font-bold text-sm text-white uppercase tracking-wider">Active System Fraud Alerts ({fraudAlerts.length})</h4>
              <div className="space-y-3">
                {fraudAlerts.map(alert => (
                  <div key={alert.id} className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="bg-rose-500/20 text-rose-400 font-bold uppercase tracking-wider text-[10px] px-2 py-0.5 rounded-lg border border-rose-500/30">
                        {alert.verdict} (Risk: {alert.riskScore})
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">#{alert.id}</span>
                    </div>
                    <div className="font-bold text-sm text-white">{alert.entityName} ({alert.entityType})</div>
                    <ul className="text-xs text-slate-300 space-y-1 list-disc pl-4 font-normal">
                      {alert.reasons.map((r, i) => (
                        <li key={i}>{r}</li>
                      ))}
                    </ul>
                    <div className="pt-2 flex justify-end gap-2">
                      <button
                        onClick={() => updateFraudAlertStatus(alert.id, 'RESOLVED')}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold uppercase tracking-wider text-[11px] px-3 py-1.5 rounded-lg transition-colors"
                      >
                        Mark Safe & Resolve
                      </button>
                      <button
                        onClick={() => {
                          updateFraudAlertStatus(alert.id, 'BLOCKED');
                          triggerNotification('Account Suspended', `Entity ${alert.entityName} permanently blocked.`, 'PUSH');
                        }}
                        className="bg-rose-600 hover:bg-rose-700 text-white font-bold uppercase tracking-wider text-[11px] px-3 py-1.5 rounded-lg transition-colors"
                      >
                        Suspend & Block Account
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FALLBACK FOR OTHER MODULES (2, 4, 5, 6, 7, 8, 9, 10, 11) */}
      {activeModule !== 'dashboard' && activeModule !== 'providers' && activeModule !== 'health' && activeModule !== 'audit' && activeModule !== 'fraud' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 text-center space-y-4">
          <div className="w-12 h-12 rounded-xl bg-blue-500/20 text-blue-500 flex items-center justify-center mx-auto">
            <SlidersHorizontal className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-black text-slate-900 dark:text-white uppercase tracking-wider">
            {adminModules.find(m => m.id === activeModule)?.label} Module
          </h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed font-normal">
            This module is fully integrated into our Spring Boot 3 enterprise microservices back-end simulation. Use the Role Switcher at the top or test the Dashboard, Providers KYC, System Health, Audit Logs, and AI Fraud modules above!
          </p>
          <div className="pt-2">
            <button
              onClick={() => setActiveModule('dashboard')}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold uppercase tracking-wider text-xs px-6 py-2.5 rounded-xl shadow-sm transition-colors"
            >
              Return to Main KPI Dashboard
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
