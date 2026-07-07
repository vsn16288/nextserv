import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Bell, 
  Moon, 
  Sun, 
  ShieldAlert, 
  Globe, 
  MapPin, 
  CheckCircle, 
  CheckCircle2, 
  Menu, 
  X, 
  Sparkles, 
  Cpu, 
  FileText, 
  Headphones, 
  Search, 
  Wrench, 
  UserCheck 
} from 'lucide-react';
import { SUPPORTED_LANGUAGES, SUPPORTED_COUNTRIES } from '../data/mockData';

interface HeaderProps {
  onOpenSOS: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenSOS }) => {
  const { 
    currentRole, 
    currentLanguage, 
    setLanguage, 
    currentCountry, 
    setCountry, 
    darkMode, 
    toggleDarkMode, 
    activeTab, 
    setActiveTab, 
    notifications, 
    clearNotifications, 
    markNotificationRead 
  } = useApp();

  const [showNotifDrawer, setShowNotifDrawer] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [showCountryMenu, setShowCountryMenu] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 shadow-sm transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        
        {/* Left Logo & Brand */}
        <div className="flex items-center gap-6">
          <button 
            onClick={() => setActiveTab('marketplace')}
            className="flex items-center gap-3 text-left group focus:outline-none"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform duration-200">
              <div className="w-4 h-4 bg-white rounded-sm rotate-45"></div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-black text-lg tracking-tight text-slate-900 dark:text-white">
                  NextServe
                </span>
                <span className="bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400 text-[10px] font-bold px-1.5 py-0.5 rounded-md border border-blue-200 dark:border-blue-800 uppercase tracking-wider">
                  PWA
                </span>
              </div>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                0% Commission Market
              </p>
            </div>
          </button>

          {/* Desktop Navigation Tabs */}
          <nav className="hidden lg:flex items-center gap-1">
            <button
              onClick={() => setActiveTab('marketplace')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                activeTab === 'marketplace' || !activeTab
                  ? 'bg-blue-600 text-white shadow-sm font-black'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${activeTab === 'marketplace' || !activeTab ? 'bg-white' : 'bg-blue-500'}`} />
              Explore
            </button>

            {(currentRole === 'PROVIDER' || currentRole === 'SUPER_ADMIN') && (
              <button
                onClick={() => setActiveTab('provider-portal')}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                  activeTab === 'provider-portal'
                    ? 'bg-blue-600 text-white shadow-sm font-black'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${activeTab === 'provider-portal' ? 'bg-white' : 'bg-blue-500'}`} />
                Provider Portal
              </button>
            )}

            {(currentRole === 'SUPER_ADMIN' || currentRole === 'MODERATOR' || currentRole === 'CITY_ADMIN' || currentRole === 'COUNTRY_ADMIN') && (
              <button
                onClick={() => setActiveTab('admin')}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                  activeTab === 'admin'
                    ? 'bg-slate-900 dark:bg-slate-800 text-white shadow-sm font-black'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${activeTab === 'admin' ? 'bg-white' : 'bg-blue-500'}`} />
                Admin Panel
              </button>
            )}

            <button
              onClick={() => setActiveTab('architecture')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                activeTab === 'architecture'
                  ? 'bg-blue-600 text-white shadow-sm font-black'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${activeTab === 'architecture' ? 'bg-white' : 'bg-blue-500'}`} />
              Architecture
            </button>

            <button
              onClick={() => setActiveTab('support')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                activeTab === 'support'
                  ? 'bg-blue-600 text-white shadow-sm font-black'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${activeTab === 'support' ? 'bg-white' : 'bg-blue-500'}`} />
              AI Support
            </button>

            <button
              onClick={() => setActiveTab('legal')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                activeTab === 'legal'
                  ? 'bg-blue-600 text-white shadow-sm font-black'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${activeTab === 'legal' ? 'bg-white' : 'bg-blue-500'}`} />
              Legal Hub
            </button>
          </nav>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          
          {/* Emergency SOS Button */}
          <button
            onClick={onOpenSOS}
            className="flex items-center gap-1.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs px-3 py-1.5 rounded-full shadow-md shadow-rose-500/20 animate-pulse transition-all"
            title="Emergency 24/7 SOS Dispatch"
          >
            <ShieldAlert className="w-4 h-4" />
            <span className="hidden sm:inline">EMERGENCY SOS</span>
          </button>

          {/* Country Selector */}
          <div className="relative">
            <button
              onClick={() => { setShowCountryMenu(!showCountryMenu); setShowLangMenu(false); setShowNotifDrawer(false); }}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800/60 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
              title="Select Country & Currency"
            >
              <span>{currentCountry.flag}</span>
              <span className="hidden md:inline">{currentCountry.code} ({currentCountry.currencySymbol})</span>
            </button>

            {showCountryMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl py-1 z-50">
                <div className="px-3 py-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 dark:border-slate-800">
                  Select Country / Currency
                </div>
                {SUPPORTED_COUNTRIES.map(c => (
                  <button
                    key={c.code}
                    onClick={() => { setCountry(c); setShowCountryMenu(false); }}
                    className={`w-full flex items-center justify-between px-3 py-2 text-xs text-left hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors ${
                      currentCountry.code === c.code ? 'font-bold bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400' : 'text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span>{c.flag}</span>
                      <span>{c.name}</span>
                    </span>
                    <span className="text-slate-400 font-mono text-[10px]">{c.currencySymbol}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Language Selector */}
          <div className="relative">
            <button
              onClick={() => { setShowLangMenu(!showLangMenu); setShowCountryMenu(false); setShowNotifDrawer(false); }}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800/60 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
              title="Select Language"
            >
              <Globe className="w-3.5 h-3.5 text-indigo-500" />
              <span className="hidden sm:inline">{currentLanguage.code.toUpperCase()}</span>
            </button>

            {showLangMenu && (
              <div className="absolute right-0 mt-2 w-44 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl py-1 z-50">
                <div className="px-3 py-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 dark:border-slate-800">
                  Interface Language
                </div>
                {SUPPORTED_LANGUAGES.map(lang => (
                  <button
                    key={lang.code}
                    onClick={() => { setLanguage(lang); setShowLangMenu(false); }}
                    className={`w-full flex items-center justify-between px-3 py-2 text-xs text-left hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors ${
                      currentLanguage.code === lang.code ? 'font-bold bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400' : 'text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span>{lang.flag}</span>
                      <span>{lang.name}</span>
                    </span>
                    <span className="text-slate-400 text-[10px]">{lang.native}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Dark Mode Toggle */}
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800/60 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
          </button>

          {/* Notifications Bell */}
          <div className="relative">
            <button
              onClick={() => { setShowNotifDrawer(!showNotifDrawer); setShowLangMenu(false); setShowCountryMenu(false); }}
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800/60 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors relative"
              title="Notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-white rounded-full text-[9px] font-bold flex items-center justify-center animate-bounce">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Notification Dropdown Drawer */}
            {showNotifDrawer && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden z-50">
                <div className="px-4 py-3 bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Bell className="w-4 h-4 text-indigo-500" />
                    <span className="font-bold text-sm text-slate-800 dark:text-slate-200">System Notifications</span>
                    {unreadCount > 0 && (
                      <span className="bg-indigo-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                        {unreadCount} new
                      </span>
                    )}
                  </div>
                  <button
                    onClick={clearNotifications}
                    className="text-xs text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors font-medium"
                  >
                    Clear All
                  </button>
                </div>

                <div className="max-h-80 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
                  {notifications.length === 0 ? (
                    <div className="p-6 text-center text-slate-400 text-xs">
                      No notifications in queue.
                    </div>
                  ) : (
                    notifications.map(notif => (
                      <div
                        key={notif.id}
                        onClick={() => markNotificationRead(notif.id)}
                        className={`p-3.5 transition-colors cursor-pointer flex gap-3 ${
                          !notif.read
                            ? 'bg-indigo-50/50 dark:bg-indigo-950/30 hover:bg-indigo-50 dark:hover:bg-indigo-950/50'
                            : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                        }`}
                      >
                        <div className="mt-0.5">
                          {notif.type === 'PUSH' ? (
                            <span className="w-2 h-2 rounded-full bg-blue-500 block" />
                          ) : notif.type === 'SMS' ? (
                            <span className="w-2 h-2 rounded-full bg-emerald-500 block" />
                          ) : (
                            <span className="w-2 h-2 rounded-full bg-purple-500 block" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <h4 className={`text-xs font-semibold truncate ${!notif.read ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-700 dark:text-slate-300'}`}>
                              {notif.title}
                            </h4>
                            <span className="text-[10px] text-slate-400 shrink-0">{notif.time}</span>
                          </div>
                          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                            {notif.message}
                          </p>
                          <span className="inline-block mt-1.5 text-[9px] font-bold text-slate-400 bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded uppercase tracking-wider">
                            {notif.type}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800/60 text-slate-600 dark:text-slate-300"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 px-4 py-3 space-y-1.5 shadow-lg">
          <button
            onClick={() => { setActiveTab('marketplace'); setMobileMenuOpen(false); }}
            className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider ${
              activeTab === 'marketplace' || !activeTab ? 'bg-blue-600 text-white shadow-sm font-black' : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${activeTab === 'marketplace' || !activeTab ? 'bg-white' : 'bg-blue-500'}`} />
            Explore Marketplace
          </button>

          {(currentRole === 'PROVIDER' || currentRole === 'SUPER_ADMIN') && (
            <button
              onClick={() => { setActiveTab('provider-portal'); setMobileMenuOpen(false); }}
              className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider ${
                activeTab === 'provider-portal' ? 'bg-blue-600 text-white shadow-sm font-black' : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${activeTab === 'provider-portal' ? 'bg-white' : 'bg-blue-500'}`} />
              Provider Portal (0% Commission)
            </button>
          )}

          {(currentRole === 'SUPER_ADMIN' || currentRole === 'MODERATOR' || currentRole === 'CITY_ADMIN' || currentRole === 'COUNTRY_ADMIN') && (
            <button
              onClick={() => { setActiveTab('admin'); setMobileMenuOpen(false); }}
              className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider ${
                activeTab === 'admin' ? 'bg-slate-900 dark:bg-slate-800 text-white shadow-sm font-black' : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${activeTab === 'admin' ? 'bg-white' : 'bg-blue-500'}`} />
              Admin Panel (14 Modules)
            </button>
          )}

          <button
            onClick={() => { setActiveTab('architecture'); setMobileMenuOpen(false); }}
            className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider ${
              activeTab === 'architecture' ? 'bg-blue-600 text-white shadow-sm font-black' : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${activeTab === 'architecture' ? 'bg-white' : 'bg-blue-500'}`} />
            Architecture & DevOps Hub
          </button>

          <button
            onClick={() => { setActiveTab('support'); setMobileMenuOpen(false); }}
            className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider ${
              activeTab === 'support' ? 'bg-blue-600 text-white shadow-sm font-black' : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${activeTab === 'support' ? 'bg-white' : 'bg-blue-500'}`} />
            AI Support Executive
          </button>

          <button
            onClick={() => { setActiveTab('legal'); setMobileMenuOpen(false); }}
            className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider ${
              activeTab === 'legal' ? 'bg-blue-600 text-white shadow-sm font-black' : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${activeTab === 'legal' ? 'bg-white' : 'bg-blue-500'}`} />
            Legal & Compliance Hub
          </button>
        </div>
      )}
    </header>
  );
};
