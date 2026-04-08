import React, { useState } from 'react';
import { ArrowLeft, HelpCircle, MessageSquare, AlertTriangle, ChevronRight, Send, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface HelpSupportPageProps {
  onBack: () => void;
}

const HelpSupportPage: React.FC<HelpSupportPageProps> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<'faq' | 'contact' | 'report'>('faq');
  const [showSuccess, setShowSuccess] = useState(false);

  const faqs = [
    { q: "How do I change my username?", a: "You can change your username once every 30 days in the profile editor." },
    { q: "What is Private Mode?", a: "Private Mode hides your profile from search results and requires approval for new connections." },
    { q: "How to recover my account?", a: "Use the 'Forgot Password' link on the login page to reset via email." },
    { q: "Can I delete my account?", a: "Yes, account deletion is available in the Security settings under 'Danger Zone'." },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      setActiveTab('faq');
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FD]">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-gray-100 px-4 py-4 flex items-center gap-4">
        <button onClick={onBack} className="p-2 rounded-xl hover:bg-gray-50 text-gray-400 transition-colors">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-lg font-black text-gray-900 tracking-tight">Help & Support</h1>
      </header>

      <main className="max-w-2xl mx-auto p-4 space-y-6">
        {/* Tab Switcher */}
        <div className="flex bg-white p-1.5 rounded-[24px] border border-gray-100 shadow-sm">
          {(['faq', 'contact', 'report'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-3 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all ${
                activeTab === tab ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              {tab === 'faq' ? 'Help Center' : tab === 'contact' ? 'Contact' : 'Report'}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {showSuccess ? (
            <motion.div 
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-[40px] p-12 flex flex-col items-center text-center shadow-sm border border-gray-100"
            >
              <div className="w-20 h-20 bg-emerald-50 rounded-[32px] flex items-center justify-center text-emerald-500 mb-6">
                <CheckCircle2 size={40} />
              </div>
              <h3 className="text-xl font-black text-gray-900 mb-2">Message Sent!</h3>
              <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                Our support team has received your request and will get back to you within 24 hours.
              </p>
            </motion.div>
          ) : activeTab === 'faq' ? (
            <motion.div 
              key="faq"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              {faqs.map((faq, i) => (
                <div key={i} className="bg-white rounded-[32px] p-6 shadow-sm border border-gray-100">
                  <h4 className="text-sm font-bold text-gray-900 mb-2">{faq.q}</h4>
                  <p className="text-xs text-gray-400 leading-relaxed font-medium">{faq.a}</p>
                </div>
              ))}
              <div className="bg-indigo-50 rounded-[32px] p-8 text-center border border-indigo-100">
                <p className="text-xs text-indigo-600 font-bold mb-4 uppercase tracking-widest">Still need help?</p>
                <button 
                  onClick={() => setActiveTab('contact')}
                  className="px-8 py-3 bg-indigo-600 text-white rounded-full font-bold text-sm shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all"
                >
                  Chat with Support
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="form"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-white rounded-[40px] p-8 shadow-sm border border-gray-100"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className={`p-3 rounded-2xl ${activeTab === 'contact' ? 'bg-indigo-50 text-indigo-600' : 'bg-rose-50 text-rose-600'}`}>
                  {activeTab === 'contact' ? <MessageSquare size={24} /> : <AlertTriangle size={24} />}
                </div>
                <div>
                  <h3 className="text-lg font-black text-gray-900">
                    {activeTab === 'contact' ? 'Contact Support' : 'Report a Problem'}
                  </h3>
                  <p className="text-xs text-gray-400 font-medium">We usually respond within 24 hours.</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 block px-2">
                    {activeTab === 'contact' ? 'Subject' : 'Category'}
                  </label>
                  <select className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all appearance-none">
                    {activeTab === 'contact' ? (
                      <>
                        <option>General Inquiry</option>
                        <option>Billing Issue</option>
                        <option>Technical Bug</option>
                        <option>Feature Request</option>
                      </>
                    ) : (
                      <>
                        <option>Spam or Abuse</option>
                        <option>Technical Glitch</option>
                        <option>Inappropriate Content</option>
                        <option>Other</option>
                      </>
                    )}
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 block px-2">Message Details</label>
                  <textarea 
                    rows={5}
                    placeholder="Describe your issue in detail..."
                    required
                    className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all resize-none"
                  />
                </div>
                <button 
                  type="submit"
                  className="w-full py-5 bg-indigo-600 text-white rounded-[24px] font-black text-sm shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all flex items-center justify-center gap-2"
                >
                  <Send size={18} />
                  Submit Request
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Spacer for Scroll Clearance */}
        <div className="h-24" />
      </main>
    </div>
  );
};

export default HelpSupportPage;
