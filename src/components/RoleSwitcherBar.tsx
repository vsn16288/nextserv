import React from 'react';
import { useApp } from '../context/AppContext';
import { UserRole } from '../types';
import { Shield, User, Wrench, Eye, Headphones, MapPin, Globe, Award, Sparkles } from 'lucide-react';

const ROLES_INFO: { role: UserRole; label: string; icon: React.ReactNode; color: string; desc: string }[] = [
  { role: 'GUEST', label: 'Guest', icon: <Eye className="w-3.5 h-3.5" />, color: 'bg-slate-800 text-slate-100 border-slate-700', desc: 'Unregistered visitor view' },
  { role: 'CUSTOMER', label: 'Customer', icon: <User className="w-3.5 h-3.5" />, color: 'bg-blue-600 text-white border-blue-500', desc: 'Search nearby providers & broadcast jobs' },
  { role: 'PROVIDER', label: 'Service Provider', icon: <Wrench className="w-3.5 h-3.5" />, color: 'bg-blue-600 text-white border-blue-500', desc: '0% commission KYC portal & live job feed' },
  { role: 'MODERATOR', label: 'Moderator', icon: <Shield className="w-3.5 h-3.5" />, color: 'bg-blue-600 text-white border-blue-500', desc: 'Review KYC selfies & abuse reports' },
  { role: 'SUPPORT_EXECUTIVE', label: 'Support Exec', icon: <Headphones className="w-3.5 h-3.5" />, color: 'bg-blue-600 text-white border-blue-500', desc: 'Handle customer-provider dispute mediation' },
  { role: 'CITY_ADMIN', label: 'City Admin', icon: <MapPin className="w-3.5 h-3.5" />, color: 'bg-blue-600 text-white border-blue-500', desc: 'City level analytics & rates management' },
  { role: 'COUNTRY_ADMIN', label: 'Country Admin', icon: <Globe className="w-3.5 h-3.5" />, color: 'bg-blue-600 text-white border-blue-500', desc: 'Country territory & localization rules' },
  { role: 'SUPER_ADMIN', label: 'Super Admin', icon: <Award className="w-3.5 h-3.5" />, color: 'bg-slate-100 text-slate-900 border-slate-200', desc: 'Full enterprise command center & system health' }
];

export const RoleSwitcherBar: React.FC = () => {
  const { currentRole, setRole } = useApp();

  return (
    <div className="bg-slate-950 text-white text-xs border-b border-slate-800 px-4 py-2.5 shadow-sm">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 font-medium shrink-0">
          <span className="flex items-center gap-1.5 bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2.5 py-0.5 rounded-lg text-[10px] font-bold uppercase tracking-wider">
            <span className="w-1.5 h-1.5 bg-blue-400 rotate-45 inline-block"></span>
            NextForge PWA Sandbox
          </span>
          <span className="text-slate-400 text-[11px] uppercase tracking-wider font-bold hidden sm:inline">| Active Role Sandbox:</span>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto max-w-full pb-1 md:pb-0 scrollbar-none">
          {ROLES_INFO.map(item => {
            const isActive = currentRole === item.role;
            return (
              <button
                key={item.role}
                onClick={() => setRole(item.role)}
                title={item.desc}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-lg transition-all duration-150 border shrink-0 text-[10px] font-bold uppercase tracking-wider ${
                  isActive
                    ? `${item.color} shadow-sm font-extrabold ring-1 ring-blue-400/30 scale-[1.02]`
                    : 'bg-slate-900/90 hover:bg-slate-800 text-slate-400 border-slate-800 hover:text-slate-200'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse ml-0.5" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
