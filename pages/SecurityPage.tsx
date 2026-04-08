import React, { useState } from 'react';
import { ArrowLeft, Lock, Shield, Smartphone, LogOut, Check, AlertCircle, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Toggle from '../components/Toggle';

interface SecurityPageProps {
  onBack: () => void;
  onLogout: () => void;
}

const SecurityPage: React.FC<SecurityPageProps> = ({ onBack, onLogout }) => {
  const [showToast, setShowToast] = useState<string | null>(null);
  const [is2FAEnabled, setIs2FAEnabled] = useState(false);
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const triggerToast = (msg: string) => {
    setShowToast(msg);
    setTimeout(() => setShowToast(null), 2000);
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    triggerToast('Password changed successfully');
    setShowPasswordForm(false);
  };

  const sessions = [
    { id: 1, device: 'iPhone 15 Pro', location: 'San Francisco, CA', current: true, icon: Smartphone },
    { id: 2, device: 'MacBook Pro 16"', location: 'London, UK', current: false, icon: Smartphone },
  ];

  return (
    <div className="min-h-screen bg-[#F8F9FD]">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-gray-100 px-4 py-4 flex items-center gap-4">
        <button onClick={onBack} className="p-2 rounded-xl hover:bg-gray-50 text-gray-400 transition-colors">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-lg font-black text-gray-900 tracking-tight">Security</h1>
      </header>

      <main className="max-w-2xl mx-auto p-4 space-y-6">
        {/* Password Section */}
        <section>
          <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4 px-2">Account Access</h3>
          <div className="bg-white rounded-[32px] overflow-hidden shadow-sm border border-gray-100">
            {!showPasswordForm ? (
              <button 
                onClick={() => setShowPasswordForm(true)}
                className="w-full flex items-center justify-between p-6 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600">
                    <Lock size={20} />
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-bold text-gray-900">Change Password</p>
                    <p className="text-xs text-gray-400 mt-0.5">Last changed 3 months ago.</p>
                  </div>
                </div>
                <ChevronRight size={20} className="text-gray-300" />
              </button>
            ) : (
              <form onSubmit={handlePasswordSubmit} className="p-6 space-y-4">
                <div className="space-y-4">
                  <input 
                    type="password" 
                    placeholder="Current Password" 
                    required
                    className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
                  />
                  <input 
                    type="password" 
                    placeholder="New Password" 
                    required
                    className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
                  />
                  <input 
                    type="password" 
                    placeholder="Confirm New Password" 
                    required
                    className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
                  />
                </div>
                <div className="flex gap-3 pt-2">
                  <button 
                    type="submit"
                    className="flex-1 py-4 bg-indigo-600 text-white rounded-2xl font-bold text-sm shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all"
                  >
                    Save Changes
                  </button>
                  <button 
                    type="button"
                    onClick={() => setShowPasswordForm(false)}
                    className="px-6 py-4 bg-gray-100 text-gray-600 rounded-2xl font-bold text-sm hover:bg-gray-200 transition-all"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        </section>

        {/* 2FA Section */}
        <section>
          <div className="bg-white rounded-[32px] p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`p-2.5 rounded-xl ${is2FAEnabled ? 'bg-emerald-50 text-emerald-600' : 'bg-gray-50 text-gray-400'}`}>
                  <Shield size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">Two-Step Verification</p>
                  <p className="text-xs text-gray-400 mt-0.5">Add an extra layer of security.</p>
                </div>
              </div>
              <Toggle enabled={is2FAEnabled} onToggle={() => {
                setIs2FAEnabled(!is2FAEnabled);
                triggerToast(is2FAEnabled ? '2FA disabled' : '2FA enabled successfully');
              }} />
            </div>
          </div>
        </section>

        {/* Active Sessions */}
        <section>
          <div className="flex items-center justify-between mb-4 px-2">
            <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Active Sessions</h3>
            <button 
              onClick={() => setShowLogoutConfirm(true)}
              className="text-[10px] font-black text-red-500 uppercase tracking-widest hover:underline"
            >
              Logout All Others
            </button>
          </div>
          <div className="bg-white rounded-[32px] overflow-hidden shadow-sm border border-gray-100 divide-y divide-gray-50">
            {sessions.map((session) => (
              <div key={session.id} className="flex items-center justify-between p-5">
                <div className="flex items-center gap-4">
                  <div className="p-2.5 rounded-xl bg-gray-50 text-gray-400">
                    <session.icon size={20} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-bold text-gray-900">{session.device}</p>
                      {session.current && (
                        <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-600 text-[9px] font-black uppercase tracking-tighter">Current</span>
                      )}
                    </div>
                    <p className="text-xs text-gray-400 mt-0.5">{session.location}</p>
                  </div>
                </div>
                {!session.current && (
                  <button className="p-2 rounded-lg hover:bg-red-50 text-red-400 transition-colors">
                    <LogOut size={16} />
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Bottom Spacer for Scroll Clearance */}
        <div className="h-24" />
      </main>

      {/* Logout Modal */}
      <AnimatePresence>
        {showLogoutConfirm && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowLogoutConfirm(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-sm bg-white rounded-[40px] p-8 shadow-2xl overflow-hidden"
            >
              <div className="w-16 h-16 bg-red-50 rounded-3xl flex items-center justify-center text-red-500 mb-6 mx-auto">
                <AlertCircle size={32} />
              </div>
              <h3 className="text-xl font-black text-gray-900 text-center mb-2">Logout other sessions?</h3>
              <p className="text-gray-400 text-center text-sm leading-relaxed mb-8">
                This will sign you out of all devices except this one.
              </p>
              <div className="flex flex-col gap-3">
                <button 
                  onClick={() => {
                    setShowLogoutConfirm(false);
                    triggerToast('Logged out of other sessions');
                  }}
                  className="w-full py-4 bg-red-500 text-white rounded-2xl font-bold text-sm shadow-lg shadow-red-100 hover:bg-red-600 transition-all"
                >
                  Confirm Logout
                </button>
                <button 
                  onClick={() => setShowLogoutConfirm(false)}
                  className="w-full py-4 bg-gray-100 text-gray-600 rounded-2xl font-bold text-sm hover:bg-gray-200 transition-all"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Toast */}
      <AnimatePresence>
        {showToast && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 bg-gray-900 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 border border-white/10"
          >
            <div className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
            <span className="text-sm font-bold">{showToast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SecurityPage;
