import React, { useState, useEffect } from 'react';
import { 
  Users, Search, MoreHorizontal, MessageSquare, 
  UserPlus, UserCheck, X, Check, Filter,
  Clock, Globe, Shield, UserMinus, UserX, Eye, ArrowLeft
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { RelationshipState } from './OtherUserProfile';

interface Connection {
  id: string;
  name: string;
  username: string;
  profession: string;
  avatar: string;
  isOnline: boolean;
  mutualFriends: number;
  addedAt: Date;
}

interface FriendRequest {
  id: string;
  name: string;
  username: string;
  avatar: string;
  mutualFriends: number;
}

const ConnectionsPage: React.FC<{ 
  onOpenProfile: (user: any, relationship: RelationshipState) => void;
  onBack?: () => void;
}> = ({ onOpenProfile, onBack }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<'All' | 'Online' | 'Recently Added'>('All');
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showToast, setShowToast] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setShowToast(msg);
    setTimeout(() => setShowToast(null), 2000);
  };

  // Mock Data
  const [requests, setRequests] = useState<FriendRequest[]>([
    { id: 'r1', name: 'Elena Gilbert', username: 'elenag', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Elena', mutualFriends: 12 },
    { id: 'r2', name: 'Marcus Wright', username: 'mwright', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus', mutualFriends: 5 },
    { id: 'r3', name: 'Sophia Loren', username: 'sloren', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sophia', mutualFriends: 8 },
  ]);

  const [connections, setConnections] = useState<Connection[]>([
    { id: 'c1', name: 'Sarah Mitchell', username: 'sarahm', profession: 'Visual Artist', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah', isOnline: true, mutualFriends: 24, addedAt: new Date(Date.now() - 86400000 * 2) },
    { id: 'c2', name: 'David Chen', username: 'dchen', profession: 'Motion Designer', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David', isOnline: false, mutualFriends: 15, addedAt: new Date(Date.now() - 86400000 * 10) },
    { id: 'c3', name: 'Alex Rivera', username: 'arivera', profession: 'UX Architect', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex', isOnline: true, mutualFriends: 31, addedAt: new Date(Date.now() - 3600000 * 5) },
    { id: 'c4', name: 'Emma Watson', username: 'ewatson', profession: 'Product Lead', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma', isOnline: true, mutualFriends: 42, addedAt: new Date(Date.now() - 86400000 * 30) },
    { id: 'c5', name: 'Lucas Scott', username: 'lscott', profession: 'Frontend Engineer', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lucas', isOnline: false, mutualFriends: 9, addedAt: new Date(Date.now() - 86400000 * 1) },
    { id: 'c6', name: 'Peyton Sawyer', username: 'psawyer', profession: 'Music Producer', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Peyton', isOnline: true, mutualFriends: 18, addedAt: new Date(Date.now() - 86400000 * 5) },
  ]);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const handleAcceptRequest = (id: string) => {
    const request = requests.find(r => r.id === id);
    if (request) {
      setRequests(requests.filter(r => r.id !== id));
      setConnections([{
        id: request.id,
        name: request.name,
        username: request.username,
        profession: 'New Connection',
        avatar: request.avatar,
        isOnline: false,
        mutualFriends: request.mutualFriends,
        addedAt: new Date()
      }, ...connections]);
    }
  };

  const handleIgnoreRequest = (id: string) => {
    setRequests(requests.filter(r => r.id !== id));
  };

  const handleRemoveConnection = (id: string) => {
    setConnections(connections.filter(c => c.id !== id));
    setActiveMenuId(null);
  };

  const filteredConnections = connections.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          c.username.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (activeFilter === 'Online') return matchesSearch && c.isOnline;
    if (activeFilter === 'Recently Added') {
      const oneWeekAgo = new Date(Date.now() - 86400000 * 7);
      return matchesSearch && c.addedAt > oneWeekAgo;
    }
    return matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#F8F9FD] pb-20">
      {/* Header */}
      {onBack && (
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-gray-100 px-4 py-4 flex items-center gap-4">
          <button onClick={onBack} className="p-2 rounded-xl hover:bg-gray-50 text-gray-400 transition-colors">
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-lg font-black text-gray-900 tracking-tight">Connections</h1>
        </header>
      )}

      <div className="w-full max-w-5xl mx-auto px-4 sm:px-8 py-8">
        {/* Search & Stats */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10">
          {!onBack && (
            <div>
              <h1 className="text-3xl font-black text-gray-900 tracking-tight">Network</h1>
              <p className="text-gray-400 font-medium text-sm">Manage your professional and personal connections</p>
            </div>
          )}
          
          <div className={`relative group w-full ${!onBack ? 'sm:w-72' : ''}`}>
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-600 transition-colors" size={18} />
            <input 
              type="text"
              placeholder="Search connections..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white border border-gray-100 rounded-2xl shadow-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all font-medium text-sm"
            />
          </div>
        </div>

        {/* Friend Requests Section */}
        {requests.length > 0 && (
          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Pending Requests ({requests.length})</h2>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <AnimatePresence>
                {requests.map((req) => (
                  <motion.div 
                    key={req.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="bg-white rounded-[24px] p-5 border border-gray-100 shadow-sm hover:shadow-md transition-all group"
                  >
                    <div className="flex items-center gap-4 mb-5">
                      <div className="w-14 h-14 rounded-2xl overflow-hidden bg-gray-50 border border-gray-100">
                        <img src={req.avatar} alt={req.name} className="w-full h-full object-cover" loading="lazy" />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900 leading-tight">{req.name}</h3>
                        <p className="text-[11px] text-gray-400 font-medium">@{req.username}</p>
                        <p className="text-[10px] text-indigo-600 font-bold mt-1">{req.mutualFriends} mutual friends</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => handleAcceptRequest(req.id)}
                        className="flex-1 py-2.5 rounded-xl bg-indigo-600 text-white text-[11px] font-black uppercase tracking-widest hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 active:scale-95"
                      >
                        <Check size={14} />
                        Confirm
                      </button>
                      <button 
                        onClick={() => handleIgnoreRequest(req.id)}
                        className="px-4 py-2.5 rounded-xl bg-gray-50 text-gray-400 text-[11px] font-black uppercase tracking-widest hover:bg-gray-100 transition-all active:scale-95"
                      >
                        Ignore
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </section>
        )}

        {/* My Connections Section */}
        <section>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <h2 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">My Connections ({connections.length})</h2>
            
            <div className="flex bg-white p-1 rounded-xl border border-gray-100 shadow-sm">
              {(['All', 'Online', 'Recently Added'] as const).map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${
                    activeFilter === filter 
                    ? 'bg-indigo-50 text-indigo-600' 
                    : 'text-gray-400 hover:text-gray-600'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-[32px] border border-gray-100 shadow-sm overflow-hidden">
            <div className="divide-y divide-gray-50">
              <AnimatePresence mode="popLayout">
                {filteredConnections.length > 0 ? (
                  filteredConnections.map((conn) => (
                    <motion.div 
                      key={conn.id}
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="group flex items-center justify-between p-4 sm:p-6 hover:bg-gray-50/50 transition-all"
                    >
                      <div className="flex items-center gap-4">
                        <div className="relative">
                          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl overflow-hidden bg-gray-50 border border-gray-100">
                            <img src={conn.avatar} alt={conn.name} className="w-full h-full object-cover" loading="lazy" />
                          </div>
                          {conn.isOnline && (
                            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-4 border-white rounded-full" />
                          )}
                        </div>
                        <div>
                          <h3 className="font-bold text-gray-900 leading-tight group-hover:text-indigo-600 transition-colors">{conn.name}</h3>
                          <p className="text-[11px] text-gray-400 font-medium">@{conn.username} • {conn.profession}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 sm:gap-3">
                        <button className="hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-50 text-indigo-600 text-[11px] font-black uppercase tracking-widest hover:bg-indigo-100 transition-all active:scale-95">
                          <MessageSquare size={14} />
                          Message
                        </button>
                        <button className="sm:hidden p-2.5 rounded-xl bg-indigo-50 text-indigo-600 active:scale-95">
                          <MessageSquare size={18} />
                        </button>
                        
                        <div className="relative">
                          <button 
                            onClick={() => setActiveMenuId(activeMenuId === conn.id ? null : conn.id)}
                            className={`p-2.5 rounded-xl transition-all active:scale-95 ${activeMenuId === conn.id ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-400 hover:bg-gray-100'}`}
                          >
                            <MoreHorizontal size={18} />
                          </button>
                          
                          <AnimatePresence>
                            {activeMenuId === conn.id && (
                              <>
                                <div className="fixed inset-0 z-30" onClick={() => setActiveMenuId(null)} />
                                <motion.div 
                                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                                  animate={{ opacity: 1, scale: 1, y: 0 }}
                                  exit={{ opacity: 0, scale: 0.95, y: 10 }}
                                  className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-2xl border border-gray-100 z-40 overflow-hidden py-1.5"
                                >
                                  <button 
                                    onClick={() => {
                                      onOpenProfile({
                                        id: conn.id,
                                        name: conn.name,
                                        username: conn.username,
                                        bio: `Professional ${conn.profession} focused on building meaningful solutions.`,
                                        avatar: conn.avatar,
                                        cover: `https://picsum.photos/seed/${conn.username}cover/800/400`,
                                        isVerified: true,
                                        profession: conn.profession,
                                        location: 'San Francisco, CA',
                                        website: 'portfolio.me',
                                        stats: { posts: 42, connections: 320 }
                                      }, 'FRIEND');
                                      setActiveMenuId(null);
                                    }}
                                    className="w-full flex items-center gap-3 px-4 py-2.5 text-xs font-bold text-gray-700 hover:bg-gray-50 transition-all"
                                  >
                                    <Eye size={16} className="text-gray-400" />
                                    View Profile
                                  </button>
                                  <button className="w-full flex items-center gap-3 px-4 py-2.5 text-xs font-bold text-gray-700 hover:bg-gray-50 transition-all">
                                    <MessageSquare size={16} className="text-gray-400" />
                                    Send Message
                                  </button>
                                  <div className="h-px bg-gray-50 my-1" />
                                  <button 
                                    onClick={() => handleRemoveConnection(conn.id)}
                                    className="w-full flex items-center gap-3 px-4 py-2.5 text-xs font-bold text-red-500 hover:bg-red-50 transition-all"
                                  >
                                    <UserMinus size={16} />
                                    Remove Connection
                                  </button>
                                  <button className="w-full flex items-center gap-3 px-4 py-2.5 text-xs font-bold text-red-600 hover:bg-red-50 transition-all">
                                    <UserX size={16} />
                                    Block User
                                  </button>
                                </motion.div>
                              </>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
                    <div className="w-20 h-20 bg-indigo-50 rounded-[32px] flex items-center justify-center text-indigo-200 mb-6">
                      <Users size={32} />
                    </div>
                    <h4 className="text-lg font-bold text-gray-900 mb-1">No connections found</h4>
                    <p className="text-sm text-gray-400 font-medium max-w-xs leading-relaxed">
                      {searchQuery ? `We couldn't find any connections matching "${searchQuery}"` : "Start growing your network by connecting with people you know."}
                    </p>
                  </div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* Bottom Spacer for Scroll Clearance */}
        <div className="h-24" />
      </div>
    </div>
  );
};

export default ConnectionsPage;
