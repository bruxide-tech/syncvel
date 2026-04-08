
import React, { useState } from 'react';
import { AppView } from '../App';
import BottomNav from './BottomNav';
import SearchPanel from './SearchPanel';

interface MainLayoutProps {
  children: React.ReactNode;
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  hideNav?: boolean;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children, currentView, onNavigate, hideNav }) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const getTitle = () => {
    switch (currentView) {
      case 'feed': return 'Syncvel';
      case 'chat': return 'Messages';
      case 'profile': return 'Profile';
      case 'settings': return 'Settings';
      case 'connections': return 'Network';
      case 'account': return 'Account';
      case 'privacy-settings': return 'Privacy Settings';
      case 'notification-settings': return 'Notifications';
      case 'security-settings': return 'Security';
      case 'help-support': return 'Help & Support';
      case 'saved-posts': return 'Saved Posts';
      default: return 'Syncvel';
    }
  };

  const handleScrollToTop = () => {
    const mainElement = document.getElementById('main-scroll-area');
    if (mainElement) {
      mainElement.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="flex flex-col h-screen bg-[#F9FAFB] text-gray-900 overflow-hidden">
      {/* Glassmorphic Header */}
      {!hideNav && (
        <header className="h-16 px-6 flex items-center justify-between bg-white/70 backdrop-blur-md border-b border-gray-100/50 sticky top-0 z-30">
          <div className="flex items-center space-x-4 cursor-pointer" onClick={handleScrollToTop}>
            <h1 className="text-xl font-bold bg-gradient-to-r from-[#1E7EC8] to-[#16BFB3] bg-clip-text text-transparent tracking-tight">
              {getTitle()}
            </h1>
          </div>
          <div className="flex items-center space-x-3">
            <button onClick={() => setIsSearchOpen(true)} className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            </button>
            <div 
              onClick={() => onNavigate('account')}
              className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#1E7EC8] to-[#16BFB3] shadow-sm p-[2px] cursor-pointer active:scale-95 transition-transform"
            >
              <div className="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden">
                <span className="text-[10px] font-bold text-[#1E7EC8]">JD</span>
              </div>
            </div>
          </div>
        </header>
      )}

      {/* Content Area */}
      <main id="main-scroll-area" className={`flex-1 overflow-y-auto ${hideNav ? 'pb-0 pt-0' : 'pb-32 pt-2'}`}>
        <div className={`${hideNav ? 'max-w-none' : (currentView === 'feed' || currentView === 'connections') ? 'max-w-[1400px]' : 'max-w-xl'} mx-auto h-full px-4`}>
          {children}
        </div>
      </main>

      {/* Bottom Nav */}
      {!hideNav && <BottomNav currentView={currentView} onNavigate={onNavigate} />}
      
      <SearchPanel 
        isOpen={isSearchOpen} 
        onClose={() => setIsSearchOpen(false)} 
        onNavigate={onNavigate} 
      />
    </div>
  );
};

export default MainLayout;
