import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import LoginPage from './pages/LoginPage';
import SignUpPage from './pages/SignUpPage';
import FeedPage from './pages/FeedPage';
import ChatPage from './pages/ChatPage';
import ProfilePage from './pages/ProfilePage';
import SettingsPage from './pages/SettingsPage';
import DesignSystemPage from './pages/DesignSystemPage';
import ShortsPage from './pages/ShortsPage';
import ConnectionsPage from './pages/ConnectionsPage';
import AccountPage from './pages/AccountPage';
import OtherUserProfile, { RelationshipState } from './pages/OtherUserProfile';
import PrivacySettingsPage from './pages/PrivacySettingsPage';
import NotificationSettingsPage from './pages/NotificationSettingsPage';
import SecurityPage from './pages/SecurityPage';
import HelpSupportPage from './pages/HelpSupportPage';
import SavedPostsPage from './pages/SavedPostsPage';

import CallPage from './pages/CallPage';
import MainLayout from './components/MainLayout';

export type AppView = 'login' | 'signup' | 'feed' | 'chat' | 'profile' | 'settings' | 'design-system' | 'call' | 'shorts' | 'connections' | 'account' | 'privacy-settings' | 'notification-settings' | 'security-settings' | 'help-support' | 'saved-posts';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>('login');
  const [isPrivateMode, setIsPrivateMode] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [callInfo, setCallInfo] = useState<{ isGroup: boolean; participants: any[] } | null>(null);
  const [selectedUser, setSelectedUser] = useState<{ user: any; relationship: RelationshipState } | null>(null);
  const [initialChatContactId, setInitialChatContactId] = useState<number | null>(null);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') as AppView;
      const validViews: AppView[] = [
        'login', 'signup', 'feed', 'chat', 'profile', 'settings', 
        'design-system', 'call', 'shorts', 'connections', 'account',
        'privacy-settings', 'notification-settings', 'security-settings', 'help-support', 'saved-posts'
      ];
      
      if (validViews.includes(hash)) {
        if (!isAuthenticated && [
          'feed', 'chat', 'profile', 'settings', 'design-system', 
          'call', 'shorts', 'connections', 'account',
          'privacy-settings', 'notification-settings', 'security-settings', 'help-support', 'saved-posts'
        ].includes(hash)) {
          window.location.hash = 'login';
          return;
        }
        setCurrentView(hash);
      } else {
        window.location.hash = isAuthenticated ? 'feed' : 'login';
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [isAuthenticated]);

  const navigateTo = (view: AppView) => {
    window.location.hash = view;
  };

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
    navigateTo('feed');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    navigateTo('login');
  };

  const startCall = (isGroup: boolean, participants: any[]) => {
    setCallInfo({ isGroup, participants });
    navigateTo('call');
  };

  const openUserProfile = (user: any, relationship: RelationshipState = 'PUBLIC') => {
    setSelectedUser({ user, relationship });
  };

  return (
    <div 
      className={`min-h-screen w-full transition-all duration-500 ${isPrivateMode ? 'grayscale-[0.3] saturate-[0.7]' : ''}`}
      style={isPrivateMode ? { filter: 'saturate(0.7) contrast(0.95)' } : {}}
    >
      {!isAuthenticated ? (
        <>
          {currentView === 'signup' ? (
            <SignUpPage onNavigate={() => navigateTo('login')} onAuthSuccess={handleLoginSuccess} />
          ) : (
            <LoginPage onNavigate={() => navigateTo('signup')} onAuthSuccess={handleLoginSuccess} />
          )}
        </>
      ) : (
        <MainLayout currentView={currentView} onNavigate={navigateTo} hideNav={isChatOpen}>
          {currentView === 'feed' && <FeedPage onOpenProfile={openUserProfile} onNavigate={navigateTo} />}
          {currentView === 'connections' && (
            <ConnectionsPage 
              onOpenProfile={openUserProfile} 
              onBack={() => navigateTo('account')} 
            />
          )}
          {currentView === 'account' && <AccountPage onLogout={handleLogout} onNavigate={navigateTo} onOpenProfile={openUserProfile} />}
          {currentView === 'privacy-settings' && <PrivacySettingsPage onBack={() => navigateTo('account')} />}
          {currentView === 'notification-settings' && <NotificationSettingsPage onBack={() => navigateTo('account')} />}
          {currentView === 'security-settings' && <SecurityPage onBack={() => navigateTo('account')} onLogout={handleLogout} />}
          {currentView === 'help-support' && <HelpSupportPage onBack={() => navigateTo('account')} />}
          {currentView === 'saved-posts' && <SavedPostsPage onBack={() => navigateTo('account')} />}
          {currentView === 'shorts' && <ShortsPage onNavigate={navigateTo} />}
          {currentView === 'chat' && (
            <ChatPage 
              onNavigate={navigateTo} 
              onStartCall={startCall} 
              onChatOpen={setIsChatOpen}
              onOpenProfile={openUserProfile}
              initialContactId={initialChatContactId}
            />
          )}
          {currentView === 'call' && (
            <CallPage 
              onBack={() => navigateTo('chat')} 
              isGroup={callInfo?.isGroup || false}
              initialParticipants={callInfo?.participants || []}
            />
          )}
          {currentView === 'profile' && <ProfilePage onLogout={handleLogout} onOpenProfile={openUserProfile} onNavigate={navigateTo} />}
          {currentView === 'design-system' && <DesignSystemPage onBack={() => navigateTo('settings')} />}
          {currentView === 'settings' && (
            <SettingsPage 
              isPrivateMode={isPrivateMode} 
              onTogglePrivateMode={() => setIsPrivateMode(!isPrivateMode)}
              onNavigate={navigateTo}
            />
          )}
        </MainLayout>
      )}

      <AnimatePresence>
        {selectedUser && (
          <OtherUserProfile 
            user={selectedUser.user}
            initialRelationship={selectedUser.relationship}
            onBack={() => setSelectedUser(null)}
            onMessage={(userId) => {
              setSelectedUser(null);
              setInitialChatContactId(Number(userId));
              navigateTo('chat');
            }}
            onOpenProfile={openUserProfile}
            onNavigate={(view) => {
              setSelectedUser(null);
              navigateTo(view);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
