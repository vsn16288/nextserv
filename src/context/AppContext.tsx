import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  UserRole, 
  ServiceCategory, 
  ProviderProfile, 
  JobRequest, 
  Review, 
  AuditLog, 
  FraudAlert, 
  LanguageOption, 
  CountryOption, 
  SubscriptionPlanType 
} from '../types';
import { 
  ALL_CATEGORIES, 
  INITIAL_PROVIDERS, 
  INITIAL_REQUESTS, 
  INITIAL_REVIEWS, 
  INITIAL_AUDIT_LOGS, 
  INITIAL_FRAUD_ALERTS, 
  SUPPORTED_LANGUAGES, 
  SUPPORTED_COUNTRIES 
} from '../data/mockData';

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: 'PUSH' | 'SMS' | 'EMAIL' | 'IN_APP';
  time: string;
  read: boolean;
}

interface AppContextType {
  currentRole: UserRole;
  setRole: (role: UserRole) => void;
  currentLanguage: LanguageOption;
  setLanguage: (lang: LanguageOption) => void;
  currentCountry: CountryOption;
  setCountry: (country: CountryOption) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  
  // Data lists
  categories: ServiceCategory[];
  providers: ProviderProfile[];
  myProviderProfile: ProviderProfile;
  updateMyProfile: (updates: Partial<ProviderProfile>) => void;
  requests: JobRequest[];
  createRequest: (req: Partial<JobRequest>) => void;
  acceptRequest: (reqId: string, providerId?: string, providerName?: string) => { success: boolean; message: string };
  cancelRequest: (reqId: string) => void;
  reviews: Review[];
  addReview: (rev: Omit<Review, 'id' | 'date'>) => void;
  auditLogs: AuditLog[];
  addAuditLog: (action: string, target: string, status?: 'SUCCESS' | 'WARNING' | 'BLOCKED') => void;
  fraudAlerts: FraudAlert[];
  updateFraudAlertStatus: (id: string, status: FraudAlert['status']) => void;
  
  // Notifications
  notifications: AppNotification[];
  triggerNotification: (title: string, message: string, type?: 'PUSH' | 'SMS' | 'EMAIL' | 'IN_APP') => void;
  clearNotifications: () => void;
  markNotificationRead: (id: string) => void;

  // Search & Filter state
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedCategoryFilter: string;
  setSelectedCategoryFilter: (cat: string) => void;
  emergencyOnlyFilter: boolean;
  setEmergencyOnlyFilter: (val: boolean) => void;
  maxDistanceFilter: number;
  setMaxDistanceFilter: (val: number) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentRole, setCurrentRole] = useState<UserRole>('CUSTOMER');
  const [currentLanguage, setCurrentLanguage] = useState<LanguageOption>(SUPPORTED_LANGUAGES[0]);
  const [currentCountry, setCurrentCountry] = useState<CountryOption>(SUPPORTED_COUNTRIES[0]);
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<string>('marketplace');

  // Lists state
  const [categories] = useState<ServiceCategory[]>(ALL_CATEGORIES);
  const [providers, setProviders] = useState<ProviderProfile[]>(INITIAL_PROVIDERS);
  const [requests, setRequests] = useState<JobRequest[]>(INITIAL_REQUESTS);
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(INITIAL_AUDIT_LOGS);
  const [fraudAlerts, setFraudAlerts] = useState<FraudAlert[]>(INITIAL_FRAUD_ALERTS);

  // My Provider Profile (for testing provider portal)
  const [myProviderProfile, setMyProviderProfile] = useState<ProviderProfile>(INITIAL_PROVIDERS[0]);

  // Notifications
  const [notifications, setNotifications] = useState<AppNotification[]>([
    {
      id: 'notif_1',
      title: '🌟 Welcome to NextServe PWA!',
      message: 'Zero commission local service marketplace. Switch roles at the top right to explore Customer, Provider, or Admin views!',
      type: 'IN_APP',
      time: 'Just now',
      read: false
    },
    {
      id: 'notif_2',
      title: '⚡ 0% Commission Forever',
      message: 'Providers retain 100% of earnings. Payments are handled directly outside the app.',
      type: 'PUSH',
      time: '2 mins ago',
      read: false
    }
  ]);

  // Filters
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('All');
  const [emergencyOnlyFilter, setEmergencyOnlyFilter] = useState<boolean>(false);
  const [maxDistanceFilter, setMaxDistanceFilter] = useState<number>(30);

  // Sync role change with default tab view if needed
  const handleSetRole = (role: UserRole) => {
    setCurrentRole(role);
    if (role === 'PROVIDER') {
      setActiveTab('provider-portal');
    } else if (role === 'SUPER_ADMIN' || role === 'MODERATOR' || role === 'CITY_ADMIN' || role === 'COUNTRY_ADMIN') {
      setActiveTab('admin');
    } else if (role === 'SUPPORT_EXECUTIVE') {
      setActiveTab('support');
    } else {
      if (activeTab === 'provider-portal' || activeTab === 'admin') {
        setActiveTab('marketplace');
      }
    }
    triggerNotification('User Role Changed', `Switched active portal view to: ${role}`, 'IN_APP');
    addAuditLog('ROLE_SWITCH', `Switched to role ${role}`);
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const updateMyProfile = (updates: Partial<ProviderProfile>) => {
    setMyProviderProfile(prev => {
      const updated = { ...prev, ...updates };
      // Also update in main providers array
      setProviders(all => all.map(p => p.id === updated.id ? updated : p));
      return updated;
    });
    triggerNotification('Profile Updated', 'Your service provider settings have been saved.', 'IN_APP');
  };

  const createRequest = (reqData: Partial<JobRequest>) => {
    const newReq: JobRequest = {
      id: `req_${Math.floor(1000 + Math.random() * 9000)}`,
      category: reqData.category || 'Electrician',
      title: reqData.title || 'Immediate Assistance Required',
      description: reqData.description || 'Customer requested urgent local service.',
      customerName: reqData.customerName || 'Verified Guest Customer',
      customerPhone: reqData.customerPhone || currentCountry.phonePrefix + ' (555) 019-3382',
      address: reqData.address || '742 Evergreen Terrace, Downtown',
      status: 'PENDING',
      createdAt: new Date().toISOString(),
      timeoutSeconds: 300,
      acceptedProviderId: null,
      budgetEstimate: reqData.budgetEstimate || '$50 - $120',
      lat: 37.7749 + (Math.random() - 0.5) * 0.05,
      lng: -122.4194 + (Math.random() - 0.5) * 0.05
    };

    setRequests(prev => [newReq, ...prev]);
    triggerNotification('📢 New Job Broadcasted!', `${newReq.category}: ${newReq.title} sent to nearby providers in radius.`, 'PUSH');
    addAuditLog('JOB_BROADCAST', `Request #${newReq.id} (${newReq.category}) created by customer`);

    // Attempt API sync if backend is running
    fetch('/api/v1/requests', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newReq)
    }).catch(() => {/* fallback silent */});
  };

  const acceptRequest = (reqId: string, providerId?: string, providerName?: string) => {
    let result = { success: false, message: 'Request not found' };
    setRequests(prev => {
      return prev.map(req => {
        if (req.id === reqId) {
          if (req.status !== 'PENDING') {
            result = { 
              success: false, 
              message: 'JOB CLOSED: Another nearby provider accepted this request first (First Accept Wins engine).' 
            };
            return req;
          }
          const pId = providerId || myProviderProfile.id;
          const pName = providerName || myProviderProfile.name + ` (${myProviderProfile.businessName})`;
          
          result = { 
            success: true, 
            message: `🎉 Job Accepted! First Accept Wins locked to ${pName}. You can now contact the customer directly.` 
          };

          triggerNotification('⚡ Job Locked to You!', `You accepted Request #${req.id} first. Contact customer at ${req.customerPhone}`, 'PUSH');
          addAuditLog('JOB_ACCEPTED', `Provider ${pName} locked job #${req.id}`);

          return {
            ...req,
            status: 'ACCEPTED',
            acceptedProviderId: pId,
            acceptedProviderName: pName
          };
        }
        return req;
      });
    });

    // Try server sync
    fetch(`/api/v1/requests/${reqId}/accept`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ providerId: providerId || myProviderProfile.id, providerName: providerName || myProviderProfile.name })
    }).catch(() => {/* silent */});

    return result;
  };

  const cancelRequest = (reqId: string) => {
    setRequests(prev => prev.map(r => r.id === reqId ? { ...r, status: 'CANCELLED' } : r));
    triggerNotification('Request Cancelled', `Job request #${reqId} was cancelled before acceptance.`, 'IN_APP');
    addAuditLog('JOB_CANCELLED', `Request #${reqId} cancelled`);
  };

  const addReview = (revData: Omit<Review, 'id' | 'date'>) => {
    const newRev: Review = {
      ...revData,
      id: `rev_${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toISOString().split('T')[0]
    };
    setReviews(prev => [newRev, ...prev]);
    
    // Also update provider average rating
    setProviders(prev => prev.map(p => {
      if (p.id === revData.providerId) {
        const newCount = p.reviewCount + 1;
        const newAvg = Number(((p.rating * p.reviewCount + revData.rating) / newCount).toFixed(2));
        return { ...p, rating: newAvg, reviewCount: newCount };
      }
      return p;
    }));

    triggerNotification('⭐ Review Submitted', `Thank you for rating ${revData.providerName}!`, 'IN_APP');
  };

  const addAuditLog = (action: string, target: string, status: 'SUCCESS' | 'WARNING' | 'BLOCKED' = 'SUCCESS') => {
    const log: AuditLog = {
      id: `log_${Math.floor(100000 + Math.random() * 900000)}`,
      timestamp: new Date().toISOString(),
      actor: currentRole === 'PROVIDER' ? myProviderProfile.email : `${currentRole.toLowerCase()}@nextforge.tech`,
      role: currentRole,
      action,
      target,
      ipAddress: `192.168.${Math.floor(1 + Math.random() * 10)}.${Math.floor(10 + Math.random() * 200)}`,
      status
    };
    setAuditLogs(prev => [log, ...prev]);
  };

  const updateFraudAlertStatus = (id: string, status: FraudAlert['status']) => {
    setFraudAlerts(prev => prev.map(f => f.id === id ? { ...f, status } : f));
    addAuditLog('FRAUD_ALERT_UPDATE', `Alert #${id} status changed to ${status}`);
  };

  const triggerNotification = (title: string, message: string, type: 'PUSH' | 'SMS' | 'EMAIL' | 'IN_APP' = 'IN_APP') => {
    const notif: AppNotification = {
      id: `notif_${Date.now()}`,
      title,
      message,
      type,
      time: 'Just now',
      read: false
    };
    setNotifications(prev => [notif, ...prev.slice(0, 19)]);
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  return (
    <AppContext.Provider
      value={{
        currentRole,
        setRole: handleSetRole,
        currentLanguage,
        setLanguage: setCurrentLanguage,
        currentCountry,
        setCountry: setCurrentCountry,
        darkMode,
        toggleDarkMode,
        activeTab,
        setActiveTab,
        categories,
        providers,
        myProviderProfile,
        updateMyProfile,
        requests,
        createRequest,
        acceptRequest,
        cancelRequest,
        reviews,
        addReview,
        auditLogs,
        addAuditLog,
        fraudAlerts,
        updateFraudAlertStatus,
        notifications,
        triggerNotification,
        clearNotifications,
        markNotificationRead,
        searchQuery,
        setSearchQuery,
        selectedCategoryFilter,
        setSelectedCategoryFilter,
        emergencyOnlyFilter,
        setEmergencyOnlyFilter,
        maxDistanceFilter,
        setMaxDistanceFilter
      }}
    >
      <div className={darkMode ? 'dark bg-slate-950 text-slate-100 min-h-screen' : 'bg-slate-50 text-slate-900 min-h-screen'}>
        {children}
      </div>
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
