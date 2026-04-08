import React, { useState } from 'react';
import { ArrowLeft, Bell, MessageSquare, UserPlus, Zap, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Toggle from '../components/Toggle';

interface NotificationSettingsPageProps {
  onBack: () => void;
}

const NotificationSettingsPage: React.FC<NotificationSettingsPageProps> = ({ onBack }) => {
  const [notifications, setNotifications] = useState({
    push: true,
    messages: true,
    requests: true,
    activity: true
  });
  const [showToast, setShowToast] = useState(false);

  const handleToggle = (key: keyof typeof notifications) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  const sections = [
    { 
      id: 'push' as const, 
      title: 'Push Notifications', 
      desc: 'Master switch for all mobile alerts.', 
      icon: Bell,
      color: 'bg-indigo-50 text-indigo-600'
    },
    { 
      id: 'messages' as const, 
      title: 'Message Notifications', 
      desc: 'Alerts for new direct messages.', 
      icon: MessageSquare,
      color: 'bg-emerald-50 text-emerald-600'
    },
    { 
      id: 'requests' as const, 
      title: 'Connection Requests', 
      desc: 'When someone wants to connect.', 
      icon: UserPlus,
      color: 'bg-amber-50 text-amber-600'
    },
    { 
      id: 'activity' as const, 
      title: 'Post Activity', 
      desc: 'Likes, comments, and replies on your posts.', 
      icon: Zap,
      color: 'bg-rose-50 text-rose-600'
    }
  ];

  return (
    <div className="min-h-screen bg-[#F8F9FD]">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-gray-100 px-4 py-4 flex items-center gap-4">
        <button onClick={onBack} className="p-2 rounded-xl hover:bg-gray-50 text-gray-400 transition-colors">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-lg font-black text-gray-900 tracking-tight">Notifications</h1>
      </header>

      <main className="max-w-2xl mx-auto p-4 space-y-6">
        <section>
          <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4 px-2">Alert Preferences</h3>
          <div className="bg-white rounded-[32px] overflow-hidden shadow-sm border border-gray-100 divide-y divide-gray-50">
            {sections.map((section) => (
              <div key={section.id} className="flex items-center justify-between p-5">
                <div className="flex items-center gap-4">
                  <div className={`p-2.5 rounded-xl ${section.color}`}>
                    <section.icon size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">{section.title}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{section.desc}</p>
                  </div>
                </div>
                <Toggle 
                  enabled={notifications[section.id]} 
                  onToggle={() => handleToggle(section.id)} 
                />
              </div>
            ))}
          </div>
        </section>

        <div className="bg-indigo-600 rounded-[32px] p-8 text-white relative overflow-hidden shadow-xl shadow-indigo-200">
          <div className="relative z-10">
            <h4 className="text-xl font-black mb-2">Stay in the loop</h4>
            <p className="text-indigo-100 text-sm leading-relaxed max-w-xs">
              Configure your alerts to never miss a beat while maintaining your focus.
            </p>
          </div>
          <div className="absolute -right-4 -bottom-4 opacity-10">
            <Bell size={120} />
          </div>
        </div>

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
            <span className="text-sm font-bold">Notification settings saved</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default NotificationSettingsPage;
