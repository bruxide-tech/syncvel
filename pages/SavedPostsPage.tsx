import React, { useState } from 'react';
import { ArrowLeft, Bookmark, Heart, MessageSquare, MoreHorizontal, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface SavedPostsPageProps {
  onBack: () => void;
}

const SavedPostsPage: React.FC<SavedPostsPageProps> = ({ onBack }) => {
  const [savedPosts, setSavedPosts] = useState([
    {
      id: 1,
      user: 'Sarah Jenkins',
      handle: 'sjenkins',
      avatar: 'https://picsum.photos/seed/sarah/100/100',
      content: 'Just finished the new design system for Syncvel. The minimal aesthetic is really coming together! 🎨 #design #minimalism',
      mediaUrl: 'https://picsum.photos/seed/design/800/600',
      likes: 124,
      comments: 18,
      time: '2h ago'
    },
    {
      id: 2,
      user: 'Marcus Chen',
      handle: 'mchen_dev',
      avatar: 'https://picsum.photos/seed/marcus/100/100',
      content: 'Exploring the future of decentralized social networks. Privacy by design is no longer optional, it\'s a requirement. 🔐',
      likes: 89,
      comments: 12,
      time: '5h ago'
    }
  ]);

  const handleUnsave = (id: number) => {
    setSavedPosts(prev => prev.filter(post => post.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#F8F9FD]">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-gray-100 px-4 py-4 flex items-center gap-4">
        <button onClick={onBack} className="p-2 rounded-xl hover:bg-gray-50 text-gray-400 transition-colors">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-lg font-black text-gray-900 tracking-tight">Saved Posts</h1>
      </header>

      <main className="max-w-2xl mx-auto p-4">
        <AnimatePresence mode="popLayout">
          {savedPosts.length > 0 ? (
            <div className="space-y-6">
              {savedPosts.map((post) => (
                <motion.article 
                  key={post.id} 
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-white rounded-[32px] p-6 shadow-sm border border-gray-100 relative group"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full overflow-hidden border border-gray-100">
                        <img src={post.avatar} alt={post.user} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-gray-900">{post.user}</h3>
                        <p className="text-[11px] text-gray-400 font-medium tracking-tight">@{post.handle}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">{post.time}</span>
                      <button 
                        onClick={() => handleUnsave(post.id)}
                        className="p-2 rounded-full text-gray-300 hover:text-red-500 hover:bg-red-50 transition-all opacity-0 group-hover:opacity-100"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                  <p className="text-gray-700 text-[15px] leading-relaxed font-medium mb-4">
                    {post.content}
                  </p>
                  {post.mediaUrl && (
                    <div className="rounded-[24px] overflow-hidden border border-gray-100 aspect-video mb-4">
                      <img src={post.mediaUrl} className="w-full h-full object-cover" alt="Content" loading="lazy" />
                    </div>
                  )}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-50 text-gray-400">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center space-x-1.5">
                        <Heart size={18} />
                        <span className="text-xs font-bold">{post.likes}</span>
                      </div>
                      <div className="flex items-center space-x-1.5">
                        <MessageSquare size={18} />
                        <span className="text-xs font-bold">{post.comments}</span>
                      </div>
                    </div>
                    <button className="text-indigo-600">
                      <Bookmark size={18} fill="currentColor" />
                    </button>
                  </div>
                </motion.article>
              ))}
            </div>
          ) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-32 px-6 text-center"
            >
              <div className="w-24 h-24 bg-gray-50 rounded-[40px] flex items-center justify-center text-gray-200 mb-6">
                <Bookmark size={40} />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">No saved posts yet</h4>
              <p className="text-sm text-gray-400 font-medium max-w-xs leading-relaxed">
                Posts you save will appear here for quick access later.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Spacer for Scroll Clearance */}
        <div className="h-24" />
      </main>
    </div>
  );
};

export default SavedPostsPage;
