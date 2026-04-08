import React, { useState } from 'react';
import { 
  User, Settings, Shield, Bell, Users, Bookmark, 
  HelpCircle, LogOut, ChevronRight, Edit3, Eye,
  CheckCircle, Camera, Lock
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { AppView } from '../App';

interface AccountPageProps {
  onLogout: () => void;
  onNavigate: (view: AppView) => void;
  onOpenProfile: (user: any, relationship: any) => void;
}

const AccountPage: React.FC<AccountPageProps> = ({ onLogout, onNavigate, onOpenProfile }) => {
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const profileData = {
    id: 'me',
    name: 'John Doe',
    handle: 'johndoe',
    bio: 'Digital architect crafting serene experiences at Syncvel. Minimalist by nature, storyteller by design. 🌊',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
    cover: 'https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&q=80&w=1200',
    isVerified: true,
    stats: { posts: 84, followers: 1240, following: 420 }
  };

  const settingsOptions = [
    { icon: Shield, title: 'Privacy Settings', subtitle: 'Visibility, activity, and permissions', view: 'privacy-settings' as AppView },
    { icon: Bell, title: 'Notifications', subtitle: 'Alerts, sounds, and push preferences', view: 'notification-settings' as AppView },
    { icon: Users, title: 'Connections', subtitle: 'Manage your network and requests', view: 'connections' as AppView },
    { icon: Bookmark, title: 'Saved Posts', subtitle: 'Access your bookmarked content', view: 'saved-posts' as AppView },
    { icon: Lock, title: 'Security', subtitle: 'Password, 2FA, and active sessions', view: 'security-settings' as AppView },
    { icon: HelpCircle, title: 'Help & Support', subtitle: 'FAQ, contact, and reporting', view: 'help-support' as AppView },
    { icon: LogOut, title: 'Logout', subtitle: 'End your current session', action: () => setShowLogoutConfirm(true), variant: 'danger' },
  ];

  return (
    <div className="min-h-screen bg-[#F8F9FD] pb-24">
      <div className="w-full max-w-xl mx-auto px-4 py-6">
        {/* Section 1: Compact Profile Preview Card */}
        <section className="mb-6">
          <motion.button 
            whileHover={{ y: -2, shadow: "0 10px 15px -3px rgb(0 0 0 / 0.05), 0 4px 6px -4px rgb(0 0 0 / 0.05)" }}
            whileTap={{ scale: 0.99 }}
            onClick={() => onNavigate('profile')}
            className="w-full bg-white rounded-[14px] p-4 shadow-sm border border-gray-100 flex items-center gap-4 text-left transition-all group"
          >
            <div className="relative">
              <div className="w-14 h-14 rounded-xl overflow-hidden border border-gray-100 bg-gray-50">
                <img src={profileData.avatar} alt={profileData.name} className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full" />
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5 mb-0.5">
                <h2 className="text-[17px] font-bold text-gray-900 tracking-tight truncate">{profileData.name}</h2>
                {profileData.isVerified && <CheckCircle size={14} className="text-indigo-500 fill-indigo-50 shrink-0" />}
              </div>
              <p className="text-indigo-600 font-bold text-[11px] mb-0.5">@{profileData.handle}</p>
              <p className="text-gray-400 text-[11px] font-medium line-clamp-1">
                {profileData.bio}
              </p>
            </div>

            <div className="p-1.5 rounded-lg bg-gray-50 text-gray-300 group-hover:text-indigo-600 group-hover:bg-indigo-50 transition-colors">
              <ChevronRight size={18} />
            </div>
          </motion.button>
        </section>

        {/* Section 2: Account Options */}
        <section>
          <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 px-2">Account Options</h3>
          <div className="bg-white rounded-[14px] overflow-hidden shadow-sm border border-gray-100 divide-y divide-gray-50">
            {settingsOptions.map((option, idx) => (
              <motion.button
                key={idx}
                whileTap={{ backgroundColor: "rgba(249, 250, 251, 1)" }}
                onClick={() => option.action ? option.action() : option.view && onNavigate(option.view)}
                className="w-full flex items-center justify-between py-3 px-4 hover:bg-gray-50/80 transition-all group text-left"
              >
                <div className="flex items-center gap-3.5">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${option.variant === 'danger' ? 'bg-red-50 text-red-500' : 'bg-gray-50 text-gray-400 group-hover:text-indigo-600 group-hover:bg-indigo-50'} transition-colors`}>
                    <option.icon size={18} />
                  </div>
                  <div className="flex flex-col">
                    <span className={`text-[16px] font-semibold leading-tight ${option.variant === 'danger' ? 'text-red-500' : 'text-gray-800 group-hover:text-gray-900'}`}>
                      {option.title}
                    </span>
                    {option.subtitle && (
                      <span className="text-[13px] text-gray-400 font-medium mt-0.5">
                        {option.subtitle}
                      </span>
                    )}
                  </div>
                </div>
                <ChevronRight size={16} className={`${option.variant === 'danger' ? 'text-red-200' : 'text-gray-300 group-hover:text-indigo-300'} transition-colors`} />
              </motion.button>
            ))}
          </div>
        </section>

        <div className="mt-10 text-center">
          <p className="text-[9px] text-gray-300 font-bold tracking-widest uppercase">Syncvel v1.0.4 • Crafted with care</p>
        </div>

        {/* Bottom Spacer for Scroll Clearance */}
        <div className="h-24" />
      </div>

      {/* Logout Confirmation Modal */}
      <AnimatePresence>
        {showLogoutConfirm && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowLogoutConfirm(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-sm bg-white rounded-[32px] p-8 shadow-2xl overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-2 bg-red-500" />
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center mb-6">
                  <LogOut size={32} />
                </div>
                <h4 className="text-xl font-black text-gray-900 mb-2">Logout?</h4>
                <p className="text-sm text-gray-400 font-medium mb-8">
                  Are you sure you want to end your current session? You'll need to sign back in to access your syncs.
                </p>
                <div className="flex flex-col w-full gap-3">
                  <button 
                    onClick={onLogout}
                    className="w-full py-4 rounded-2xl bg-red-500 text-white font-black text-xs uppercase tracking-widest shadow-lg shadow-red-100 hover:bg-red-600 transition-all active:scale-95"
                  >
                    Yes, Logout
                  </button>
                  <button 
                    onClick={() => setShowLogoutConfirm(false)}
                    className="w-full py-4 rounded-2xl bg-gray-50 text-gray-400 font-black text-xs uppercase tracking-widest hover:bg-gray-100 transition-all active:scale-95"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AccountPage;
