import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { ShieldAlert, PhoneCall, AlertTriangle, MapPin, Zap, Wrench, Car, Lock, X, CheckCircle2, Clock } from 'lucide-react';

interface EmergencyModalProps {
  isOpen?: boolean;
  onClose: () => void;
}

export const EmergencyModal: React.FC<EmergencyModalProps> = ({ isOpen = true, onClose }) => {
  const { createRequest, currentCountry, triggerNotification, addAuditLog } = useApp();
  const [dispatched, setDispatched] = useState(false);
  const [selectedTrade, setSelectedTrade] = useState('Electrician');

  useEffect(() => {
    if (isOpen) {
      setDispatched(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const emergencyTrades = [
    { category: 'Electrician', title: '🚨 IMMEDIATE ELECTRICAL HAZARD / FIRE RISK', desc: 'Main breaker sparking, short circuit, or complete power outage.', icon: <Zap className="w-5 h-5 text-amber-500" /> },
    { category: 'Plumber', title: '🚨 MAJOR PIPE BURST / FLOODING', desc: 'Uncontrolled water leak, sewage backup, or broken main isolation valve.', icon: <Wrench className="w-5 h-5 text-blue-500" /> },
    { category: 'Car Mechanic', title: '🚨 ROADSIDE VEHICLE BREAKDOWN', desc: 'Stranded on highway, dead battery in dangerous traffic, or tire blowout.', icon: <Car className="w-5 h-5 text-rose-500" /> },
    { category: 'Carpenter', title: '🚨 EMERGENCY LOCKOUT / DOOR DAMAGE', desc: 'Broken security door lock, jammed entrance, or structural storm break.', icon: <Lock className="w-5 h-5 text-emerald-500" /> }
  ];

  const handleDispatch = (trade: typeof emergencyTrades[0]) => {
    createRequest({
      category: trade.category,
      title: trade.title,
      description: `EMERGENCY SOS PRIORITY DISPATCH: ${trade.desc}. Customer requires immediate nearby provider response. First Accept Wins engine priority override active.`,
      budgetEstimate: 'Emergency Rates Apply ($100+)'
    });
    setDispatched(true);
    addAuditLog('EMERGENCY_SOS_DISPATCH', `Priority broadcast sent for ${trade.category}`, 'WARNING');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 border-2 border-rose-600 rounded-3xl max-w-lg w-full shadow-2xl shadow-rose-500/20 overflow-hidden relative">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-rose-600 to-red-700 text-white p-6 flex items-start justify-between relative">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center animate-pulse">
              <ShieldAlert className="w-7 h-7 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold tracking-tight">24/7 EMERGENCY SOS</h2>
              <p className="text-xs text-rose-100 mt-0.5">Instant Priority Dispatch & Life Safety Assistance</p>
            </div>
          </div>
          <button onClick={onClose} className="text-white/80 hover:text-white p-1 rounded-lg">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          
          {/* Quick Call Emergency Numbers */}
          <div className="bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-center sm:text-left">
              <PhoneCall className="w-8 h-8 text-rose-600 dark:text-rose-400 shrink-0 mx-auto sm:mx-0" />
              <div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">Life-Threatening Emergency?</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300">Call local emergency medical/police responders immediately.</p>
              </div>
            </div>
            <button
              onClick={() => {
                triggerNotification('Simulated 911 / 112 Call', `Dialing local emergency responder for ${currentCountry.name}...`, 'PUSH');
              }}
              className="w-full sm:w-auto bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-xs px-4 py-2.5 rounded-xl shadow-md whitespace-nowrap transition-transform active:scale-95"
            >
              DIAL EMERGENCY ({currentCountry.code === 'US' || currentCountry.code === 'CA' ? '911' : currentCountry.code === 'UK' ? '999' : currentCountry.code === 'IN' ? '112' : '112'})
            </button>
          </div>

          {!dispatched ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Select Urgent Trade for Priority Broadcast:
                </span>
                <span className="text-[10px] font-semibold text-rose-500 flex items-center gap-1">
                  <Clock className="w-3 h-3" /> First Accept Wins Override
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {emergencyTrades.map((trade, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleDispatch(trade)}
                    className="flex flex-col items-start p-4 rounded-2xl border-2 border-slate-200 dark:border-slate-800 hover:border-rose-500 dark:hover:border-rose-500 bg-slate-50 dark:bg-slate-800/50 hover:bg-rose-50/50 dark:hover:bg-rose-950/20 text-left transition-all group"
                  >
                    <div className="flex items-center justify-between w-full mb-2">
                      {trade.icon}
                      <span className="text-[10px] font-bold text-rose-600 dark:text-rose-400 bg-rose-100 dark:bg-rose-900/50 px-2 py-0.5 rounded-full">
                        RAPID
                      </span>
                    </div>
                    <span className="font-extrabold text-sm text-slate-800 dark:text-white group-hover:text-rose-600 dark:group-hover:text-rose-400">
                      {trade.category}
                    </span>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                      {trade.desc}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 rounded-2xl p-6 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto animate-bounce" />
              <h3 className="text-lg font-extrabold text-emerald-900 dark:text-emerald-300">
                🚨 Emergency Broadcast Transmitted!
              </h3>
              <p className="text-xs text-emerald-800 dark:text-emerald-200 leading-relaxed max-w-sm mx-auto">
                Your emergency request is currently alerting all verified 24/7 providers within a 15km radius. The first provider to accept will immediately unlock direct contact!
              </p>
              <div className="pt-2">
                <button
                  onClick={onClose}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-6 py-2.5 rounded-xl shadow-md transition-all"
                >
                  View Active Request in Dashboard
                </button>
              </div>
            </div>
          )}

          <div className="border-t border-slate-100 dark:border-slate-800 pt-4 flex items-center justify-between text-[11px] text-slate-400">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-rose-500" />
              GPS: Lat 37.7749, Lng -122.4194 (Verified)
            </span>
            <button onClick={onClose} className="hover:text-slate-600 dark:hover:text-slate-300 font-medium">
              Close SOS
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
