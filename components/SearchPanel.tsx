import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ArrowLeft, X, Clock, TrendingUp, User } from 'lucide-react';

interface SearchPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (view: any) => void;
  onOpenProfile?: (user: any) => void;
}

const SearchPanel: React.FC<SearchPanelProps> = ({ isOpen, onClose, onNavigate, onOpenProfile }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  const recentSearches = ['UI Design', 'React Native', 'Alex Rivera', '#design'];
  const trending = ['#tech', '#design', '#webdev', 'AI Tools'];
  const suggestedUsers = [
    { id: '1', name: 'Alex Rivera', role: 'Product Designer' },
    { id: '2', name: 'Sarah Chen', role: 'Frontend Dev' },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] bg-white flex flex-col"
        >
          <div className="h-16 px-4 flex items-center space-x-3 border-b border-gray-100">
            <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600">
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div className="flex-1 bg-gray-50 rounded-full flex items-center px-4 h-10 border border-gray-100 focus-within:ring-2 focus-within:ring-[#1E7EC8]/20 transition-all">
              <Search className="w-4 h-4 text-gray-400 mr-2" />
              <input 
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search users, posts, hashtags..."
                className="flex-1 bg-transparent border-none focus:ring-0 text-sm"
              />
              {query && (
                <button onClick={() => setQuery('')} className="p-1 text-gray-400 hover:text-gray-600">
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            {!query ? (
              <>
                {/* Recent Searches */}
                <div className="space-y-3">
                  <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Recent</h3>
                  <div className="space-y-1">
                    {recentSearches.map((item, i) => (
                      <button key={i} className="w-full flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-xl transition-colors text-left">
                        <Clock className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-700 font-medium">{item}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Trending */}
                <div className="space-y-3">
                  <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Trending</h3>
                  <div className="flex flex-wrap gap-2">
                    {trending.map((item, i) => (
                      <button key={i} className="flex items-center space-x-1 px-3 py-1.5 bg-gray-50 text-gray-600 rounded-full text-sm font-medium hover:bg-gray-100 transition-colors">
                        <TrendingUp className="w-3 h-3 text-[#1E7EC8]" />
                        <span>{item}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Suggested People */}
                <div className="space-y-3">
                  <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Suggested People</h3>
                  <div className="space-y-2">
                    {suggestedUsers.map((user) => (
                      <button 
                        key={user.id} 
                        onClick={() => {
                          onOpenProfile?.({ name: user.name, role: user.role, avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}` });
                          onClose();
                        }}
                        className="w-full flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-xl transition-colors text-left"
                      >
                        <div className="w-10 h-10 rounded-full bg-gray-100 overflow-hidden">
                          <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`} alt={user.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-bold text-gray-900">{user.name}</p>
                          <p className="text-xs text-gray-500">{user.role}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Results for "{query}"</h3>
                <div className="space-y-2">
                  <button className="w-full flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-xl transition-colors text-left border border-gray-100">
                    <div className="w-10 h-10 rounded-full bg-[#1E7EC8]/10 flex items-center justify-center text-[#1E7EC8]">
                      <Search className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-bold text-gray-900">Search posts about "{query}"</p>
                    </div>
                  </button>
                  <button className="w-full flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-xl transition-colors text-left border border-gray-100">
                    <div className="w-10 h-10 rounded-full bg-[#16BFB3]/10 flex items-center justify-center text-[#16BFB3]">
                      <User className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-bold text-gray-900">Search users named "{query}"</p>
                    </div>
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SearchPanel;
