import React, { useState } from 'react';
import { ArrowLeft, Globe, Lock, Users, Eye, MessageSquare, Shield, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Toggle from '../components/Toggle';

interface PrivacySettingsPageProps {
  onBack: () => void;
}

const PrivacySettingsPage: React.FC<PrivacySettingsPageProps> = ({ onBack }) => {
  const [isPrivate, setIsPrivate] = useState(false);
  const [messagePermission, setMessagePermission] = useState<'everyone' | 'connections'>('everyone');
  const [showOnlineStatus, setShowOnlineStatus] = useState(true);
  const [showReadReceipts, setShowReadReceipts] = useState(true);
  const [showToast, setShowToast] = useState(false);

  const handleSave = () => {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FD]">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-gray-100 px-4 py-4 flex items-center gap-4">
        <button onClick={onBack} className="p-2 rounded-xl hover:bg-gray-50 text-gray-400 transition-colors">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-lg font-black text-gray-900 tracking-tight">Privacy Settings</h1>
      </header>

      <main className="max-w-2xl mx-auto p-4 space-y-6">
        {/* Profile Visibility */}
        <section>
          <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4 px-2">Profile Visibility</h3>
          <div className="bg-white rounded-[32px] p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className={`p-2.5 rounded-xl ${isPrivate ? 'bg-indigo-50 text-indigo-600' : 'bg-gray-50 text-gray-400'}`}>
                  {isPrivate ? <Lock size={20} /> : <Globe size={20} />}
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">{isPrivate ? 'Private Account' : 'Public Account'}</p>
                  <p className="text-xs text-gray-400 mt-0.5">Control who can see your posts and profile info.</p>
                </div>
              </div>
              <Toggle enabled={isPrivate} onToggle={() => { setIsPrivate(!isPrivate); handleSave(); }} />
            </div>
            <p className="text-[11px] text-gray-400 leading-relaxed bg-gray-50 p-4 rounded-2xl">
              {isPrivate 
                ? "Only your connections can see your posts and full profile. New followers must be approved." 
                : "Anyone can see your posts and profile. You're visible in search results."}
            </p>
          </div>
        </section>

        {/* Message Permissions */}
        <section>
          <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4 px-2">Message Permissions</h3>
          <div className="bg-white rounded-[32px] overflow-hidden shadow-sm border border-gray-100 divide-y divide-gray-50">
            <button 
              onClick={() => { setMessagePermission('everyone'); handleSave(); }}
              className="w-full flex items-center justify-between p-5 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className={`p-2.5 rounded-xl ${messagePermission === 'everyone' ? 'bg-indigo-50 text-indigo-600' : 'bg-gray-50 text-gray-400'}`}>
                  <Globe size={20} />
                </div>
                <div className="text-left">
                  <p className="text-sm font-bold text-gray-900">Everyone</p>
                  <p className="text-xs text-gray-400">Anyone can start a chat with you.</p>
                </div>
              </div>
              {messagePermission === 'everyone' && <Check size={20} className="text-indigo-600" />}
            </button>
            <button 
              onClick={() => { setMessagePermission('connections'); handleSave(); }}
              className="w-full flex items-center justify-between p-5 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className={`p-2.5 rounded-xl ${messagePermission === 'connections' ? 'bg-indigo-50 text-indigo-600' : 'bg-gray-50 text-gray-400'}`}>
                  <Users size={20} />
                </div>
                <div className="text-left">
                  <p className="text-sm font-bold text-gray-900">Connections Only</p>
                  <p className="text-xs text-gray-400">Only people you're connected with can message you.</p>
                </div>
              </div>
              {messagePermission === 'connections' && <Check size={20} className="text-indigo-600" />}
            </button>
          </div>
        </section>

        {/* Activity & Status */}
        <section>
          <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4 px-2">Activity & Status</h3>
          <div className="bg-white rounded-[32px] overflow-hidden shadow-sm border border-gray-100 divide-y divide-gray-50">
            <div className="flex items-center justify-between p-5">
              <div className="flex items-center gap-4">
                <div className={`p-2.5 rounded-xl ${showOnlineStatus ? 'bg-indigo-50 text-indigo-600' : 'bg-gray-50 text-gray-400'}`}>
                  <Eye size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">Show Online Status</p>
                  <p className="text-xs text-gray-400">Let others see when you're active.</p>
                </div>
              </div>
              <Toggle enabled={showOnlineStatus} onToggle={() => { setShowOnlineStatus(!showOnlineStatus); handleSave(); }} />
            </div>
            <div className="flex items-center justify-between p-5">
              <div className="flex items-center gap-4">
                <div className={`p-2.5 rounded-xl ${showReadReceipts ? 'bg-indigo-50 text-indigo-600' : 'bg-gray-50 text-gray-400'}`}>
                  <MessageSquare size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">Read Receipts</p>
                  <p className="text-xs text-gray-400">Show when you've seen messages.</p>
                </div>
              </div>
              <Toggle enabled={showReadReceipts} onToggle={() => { setShowReadReceipts(!showReadReceipts); handleSave(); }} />
            </div>
          </div>
        </section>

        {/* Bottom Spacer for Scroll Clearance */}
        <div className="h-24" />
      </main>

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
            <span className="text-sm font-bold">Privacy settings updated</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PrivacySettingsPage;
