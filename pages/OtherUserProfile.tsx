import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import { 
  ArrowLeft, CheckCircle, MessageSquare, MoreHorizontal, 
  Lock, Grid, Image as ImageIcon, Users,
  UserPlus, UserCheck, MapPin, Link as LinkIcon, Briefcase,
  Heart, Share2, X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut,
  Flag, Slash, Copy, ExternalLink
} from 'lucide-react';
import CommentsPanel from '../components/CommentsPanel';
import { InteractionSheet } from '../components/InteractionSheet';

export type RelationshipState = 'PUBLIC' | 'FRIEND' | 'PRIVATE' | 'BLOCKED';

interface OtherUserProfileProps {
  user: {
    id: string;
    name: string;
    username: string;
    bio: string;
    avatar: string;
    cover: string;
    isVerified: boolean;
    profession?: string;
    location?: string;
    website?: string;
    stats: {
      posts: number;
      connections: number;
    };
  };
  initialRelationship: RelationshipState;
  onBack: () => void;
  onMessage?: (userId: string) => void;
  onOpenProfile?: (user: any, relationship: any) => void;
  onNavigate?: (view: any) => void;
}

type ProfileTab = 'Posts' | 'Media';

const OtherUserProfile: React.FC<OtherUserProfileProps> = ({ 
  user, 
  initialRelationship, 
  onBack,
  onMessage,
  onOpenProfile,
  onNavigate
}) => {
  const [relationship, setRelationship] = useState<RelationshipState>(initialRelationship);
  const [activeTab, setActiveTab] = useState<ProfileTab>('Posts');
  const [isFollowing, setIsFollowing] = useState(relationship === 'FRIEND');
  const [isLoading, setIsLoading] = useState(true);
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const [showToast, setShowToast] = useState<string | null>(null);
  const [fullscreenMedia, setFullscreenMedia] = useState<{ index: number; items: any[] } | null>(null);
  const [activeSheet, setActiveSheet] = useState<{ type: 'comments' | 'share', postId: number } | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  const triggerToast = (msg: string) => {
    setShowToast(msg);
    setTimeout(() => setShowToast(null), 3000);
  };

  const handleFollow = () => {
    if (relationship === 'PRIVATE') {
      triggerToast('Follow request sent');
    } else {
      setIsFollowing(!isFollowing);
      setRelationship(isFollowing ? 'PUBLIC' : 'FRIEND');
      triggerToast(isFollowing ? 'Unfollowed' : 'Following');
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(`https://syncvel.app/u/${user.username}`);
    triggerToast('Profile link copied');
    setShowMoreMenu(false);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: user.name,
        text: `Check out ${user.name}'s profile on Syncvel`,
        url: window.location.href,
      }).catch(() => triggerToast('Share failed'));
    } else {
      handleCopyLink();
    }
  };

  const mockMedia = Array.from({ length: 12 }).map((_, i) => ({
    id: i,
    url: `https://picsum.photos/seed/user${user.id}media${i}/1200/1200`,
    type: 'image',
    likes: Math.floor(Math.random() * 500),
    comments: Math.floor(Math.random() * 50)
  }));

  const StatCard = ({ label, value, icon: Icon }: { label: string, value: number | string, icon: React.ElementType }) => (
    <div className="flex-1 p-2.5 rounded-2xl bg-gray-50/50 border border-gray-100/50 flex items-center gap-2.5 hover:bg-white hover:shadow-sm transition-all group">
      <div className="w-8 h-8 rounded-xl bg-white text-indigo-600 flex items-center justify-center shrink-0 shadow-sm group-hover:bg-indigo-600 group-hover:text-white transition-all">
        <Icon size={14} />
      </div>
      <div>
        <p className="text-base font-black text-gray-900 leading-none">{value}</p>
        <p className="text-[8px] font-black text-gray-400 uppercase tracking-[0.15em] mt-1">{label}</p>
      </div>
    </div>
  );

  const FullscreenViewer = ({ items, initialIndex, onClose }: { items: any[], initialIndex: number, onClose: () => void }) => {
    const [currentIndex, setCurrentIndex] = useState(initialIndex);
    const [zoom, setZoom] = useState(1);
    
    const handleNext = (e?: React.MouseEvent) => {
      e?.stopPropagation();
      if (currentIndex < items.length - 1) {
        setCurrentIndex(currentIndex + 1);
        setZoom(1);
      }
    };

    const handlePrev = (e?: React.MouseEvent) => {
      e?.stopPropagation();
      if (currentIndex > 0) {
        setCurrentIndex(currentIndex - 1);
        setZoom(1);
      }
    };

    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-xl flex flex-col"
        onClick={onClose}
      >
        {/* Header */}
        <div className="absolute top-0 inset-x-0 p-6 flex items-center justify-between z-10 bg-gradient-to-b from-black/50 to-transparent">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden border border-white/20">
              <img src={user.avatar} alt="" className="w-full h-full object-cover" />
            </div>
            <div>
              <p className="text-white font-bold text-sm">{user.name}</p>
              <p className="text-white/60 text-[10px] uppercase tracking-widest">{currentIndex + 1} / {items.length}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all">
            <X size={20} />
          </button>
        </div>

        {/* Media Container */}
        <div className="flex-1 relative flex items-center justify-center overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="relative w-full h-full flex items-center justify-center p-4"
              onClick={(e) => e.stopPropagation()}
            >
              <motion.img 
                src={items[currentIndex].url} 
                alt="" 
                className="max-w-full max-h-full object-contain shadow-2xl rounded-lg"
                style={{ scale: zoom }}
                drag={zoom > 1}
                dragConstraints={{ left: -500, right: 500, top: -500, bottom: 500 }}
              />
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          {currentIndex > 0 && (
            <button 
              onClick={handlePrev}
              className="absolute left-6 p-4 rounded-full bg-white/5 text-white hover:bg-white/20 transition-all backdrop-blur-md border border-white/10 hidden sm:flex"
            >
              <ChevronLeft size={24} />
            </button>
          )}
          {currentIndex < items.length - 1 && (
            <button 
              onClick={handleNext}
              className="absolute right-6 p-4 rounded-full bg-white/5 text-white hover:bg-white/20 transition-all backdrop-blur-md border border-white/10 hidden sm:flex"
            >
              <ChevronRight size={24} />
            </button>
          )}
        </div>

        {/* Footer Controls */}
        <div className="p-8 flex items-center justify-center gap-6 bg-gradient-to-t from-black/50 to-transparent">
          <button 
            onClick={(e) => { e.stopPropagation(); setZoom(prev => Math.max(prev - 0.5, 1)); }}
            className="p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all"
          >
            <ZoomOut size={20} />
          </button>
          <button 
            onClick={(e) => { e.stopPropagation(); setZoom(prev => Math.min(prev + 0.5, 3)); }}
            className="p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all"
          >
            <ZoomIn size={20} />
          </button>
        </div>
      </motion.div>
    );
  };

  return (
    <motion.div 
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', damping: 30, stiffness: 300 }}
      className="fixed inset-0 bg-[#F8F9FD] z-50 overflow-y-auto no-scrollbar"
    >
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl px-4 sm:px-6 h-16 flex items-center justify-between border-b border-gray-100 shadow-sm">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="p-2 -ml-2 hover:bg-gray-100 rounded-full transition-colors active:scale-90">
            <ArrowLeft size={22} className="text-gray-900" />
          </button>
          <div className="flex flex-col">
            <h2 className="font-black text-gray-900 text-sm tracking-tight truncate max-w-[150px] sm:max-w-none">
              {user.name}
            </h2>
            <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest">@{user.username}</p>
          </div>
        </div>
        <div className="flex items-center gap-1 relative">
          <button onClick={handleShare} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <Share2 size={20} className="text-gray-400" />
          </button>
          <button onClick={() => setShowMoreMenu(!showMoreMenu)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <MoreHorizontal size={20} className="text-gray-400" />
          </button>

          <AnimatePresence>
            {showMoreMenu && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowMoreMenu(false)} />
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 10 }}
                  className="absolute top-full right-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-gray-100 p-2 z-50 overflow-hidden"
                >
                  <button onClick={handleCopyLink} className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 text-gray-600 text-xs font-bold transition-all">
                    <Copy size={16} />
                    Copy Profile Link
                  </button>
                  <button onClick={() => { triggerToast('User reported'); setShowMoreMenu(false); }} className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-red-50 text-red-500 text-xs font-bold transition-all">
                    <Flag size={16} />
                    Report User
                  </button>
                  <button onClick={() => { triggerToast('User blocked'); setShowMoreMenu(false); }} className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-red-50 text-red-500 text-xs font-bold transition-all">
                    <Slash size={16} />
                    Block User
                  </button>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="w-full max-w-4xl mx-auto">
        {/* Hero Section */}
        <div className="relative h-40 sm:h-48 w-full overflow-hidden lg:rounded-b-[40px] shadow-sm group">
          <img 
            src={user.cover} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            alt="Cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40" />
        </div>

        {/* Profile Identity Section */}
        <div className="relative px-4 sm:px-6 -mt-10 z-10">
          <div className="bg-white rounded-[28px] p-4 sm:p-5 shadow-xl shadow-indigo-100/20 border border-gray-50/50">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="relative">
                <div 
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-full p-1 bg-white shadow-md relative overflow-hidden cursor-pointer"
                  onClick={() => setFullscreenMedia({ index: 0, items: [{ url: user.avatar }] })}
                >
                  <div className="w-full h-full rounded-full bg-gray-50 overflow-hidden">
                    <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                  </div>
                </div>
                {user.isVerified && (
                  <div className="absolute bottom-0 right-0 bg-white rounded-full p-1 shadow-sm">
                    <CheckCircle size={16} className="text-indigo-500 fill-indigo-50" />
                  </div>
                )}
              </div>

              <div className="flex gap-2 mb-1">
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleFollow}
                  className={`px-6 py-2 rounded-full font-bold text-[11px] uppercase tracking-widest transition-all shadow-sm ${
                    isFollowing 
                    ? 'bg-gray-50 text-gray-400 border border-gray-100' 
                    : 'bg-indigo-600 text-white shadow-indigo-100 hover:bg-indigo-700'
                  }`}
                >
                  {isFollowing ? 'Following' : 'Follow'}
                </motion.button>
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onMessage?.(user.id)}
                  className="px-6 py-2 rounded-full bg-white border border-gray-100 text-indigo-600 font-bold text-[11px] uppercase tracking-widest shadow-sm hover:bg-indigo-50 transition-all flex items-center gap-2"
                >
                  <MessageSquare size={14} />
                  Message
                </motion.button>
              </div>
            </div>

            <div className="mt-4 flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-1.5 mb-0.5">
                  <h2 className="text-xl font-black text-gray-900 tracking-tight">{user.name}</h2>
                </div>
                <p className="text-indigo-600 font-bold text-xs mb-3">@{user.username}</p>
                
                <div className="flex flex-wrap items-center gap-y-1 gap-x-3 mb-3 text-gray-400 font-bold text-[11px] uppercase tracking-wider">
                  {user.profession && (
                    <div className="flex items-center gap-1.5">
                      <Briefcase size={12} />
                      <span>{user.profession}</span>
                    </div>
                  )}
                  {user.location && (
                    <div className="flex items-center gap-1.5">
                      <MapPin size={12} />
                      <span>{user.location}</span>
                    </div>
                  )}
                  {user.website && (
                    <div className="flex items-center gap-1.5">
                      <LinkIcon size={12} />
                      <a href={`https://${user.website}`} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline flex items-center gap-1">
                        {user.website}
                        <ExternalLink size={10} />
                      </a>
                    </div>
                  )}
                </div>

                <p className="text-gray-600 text-[13px] leading-relaxed max-w-2xl font-medium">
                  {user.bio}
                </p>
              </div>
            </div>

            {/* Stats Row */}
            <div className="flex gap-2 mt-6 pt-5 border-t border-gray-50/50">
              <StatCard label="Posts" value={user.stats.posts} icon={Grid} />
              <StatCard label="Connections" value={user.stats.connections} icon={Users} />
            </div>
          </div>
        </div>

        {/* Tabs Navigation */}
        <div className="mt-6 px-4 sm:px-6">
          <div className="bg-white/40 backdrop-blur-xl rounded-2xl p-1 border border-white/50 flex items-center shadow-sm sticky top-20 z-20">
            {(['Posts', 'Media'] as ProfileTab[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-2 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all relative z-10 ${
                  activeTab === tab ? 'text-indigo-600' : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <motion.div 
                    layoutId="activeTabOther"
                    className="absolute inset-0 bg-white shadow-sm border border-indigo-50/50 rounded-xl -z-10"
                    transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="mt-6 px-4 sm:px-6 pb-20">
          <AnimatePresence mode="wait">
            {isLoading ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="aspect-square bg-white rounded-2xl animate-pulse border border-gray-50" />
                ))}
              </div>
            ) : activeTab === 'Media' ? (
              <motion.div 
                key="media"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-2 sm:grid-cols-3 gap-3"
              >
                {mockMedia.map((item, index) => (
                  <motion.div 
                    key={item.id}
                    whileHover={{ scale: 1.02, y: -4 }}
                    onClick={() => setFullscreenMedia({ index, items: mockMedia })}
                    className="aspect-square rounded-2xl overflow-hidden cursor-pointer relative group border border-gray-100 shadow-sm"
                  >
                    <img src={item.url} className="w-full h-full object-cover" alt="Media" loading="lazy" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3 text-white">
                      <div className="flex items-center gap-1">
                        <Heart size={16} fill="white" />
                        <span className="font-bold text-xs">{item.likes}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div 
                key="posts"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                {mockMedia.map((post) => (
                  <article 
                    key={post.id} 
                    className="bg-white rounded-[24px] p-5 shadow-sm border border-gray-50 hover:shadow-md transition-all cursor-pointer group"
                    onClick={() => setFullscreenMedia({ index: post.id, items: mockMedia })}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full overflow-hidden">
                          <img src={user.avatar} alt="" className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <h3 className="text-xs font-bold text-gray-900">{user.name}</h3>
                          <p className="text-[10px] text-gray-400 font-medium tracking-tight">@{user.username}</p>
                        </div>
                      </div>
                    </div>
                    <p className="text-gray-700 text-[13px] leading-relaxed font-medium mb-4 line-clamp-3">
                      Exploring new creative horizons. Minimalist design is not just about less, it's about better.
                    </p>
                    <div className="rounded-2xl overflow-hidden border border-gray-50 aspect-video mb-4 relative">
                      <img src={post.url} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" alt="Content" />
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-gray-50 text-gray-400">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1.5 hover:text-red-500 transition-colors cursor-pointer">
                          <Heart size={14} />
                          <span className="text-[10px] font-bold">{post.likes}</span>
                        </div>
                        <div 
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveSheet({ type: 'comments', postId: post.id });
                          }}
                          className="flex items-center gap-1.5 hover:text-indigo-600 transition-colors cursor-pointer"
                        >
                          <MessageSquare size={14} />
                          <span className="text-[10px] font-bold">{post.comments}</span>
                        </div>
                      </div>
                      <span className="text-[9px] font-bold text-gray-300 uppercase tracking-widest">2h ago</span>
                    </div>
                  </article>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Fullscreen Media Viewer */}
      <AnimatePresence>
        {fullscreenMedia && (
          <FullscreenViewer 
            items={fullscreenMedia.items} 
            initialIndex={fullscreenMedia.index} 
            onClose={() => setFullscreenMedia(null)} 
          />
        )}
      </AnimatePresence>

      <InteractionSheet 
        isOpen={activeSheet?.type === 'comments'} 
        onClose={() => setActiveSheet(null)}
        title="Engagement"
      >
        {activeSheet?.type === 'comments' && (
          <CommentsPanel 
            postId={activeSheet.postId} 
            onOpenProfile={(u, r) => {
              onOpenProfile?.(u, r);
              setActiveSheet(null);
            }} 
            onNavigate={(v) => {
              onNavigate?.(v);
              setActiveSheet(null);
            }} 
          />
        )}
      </InteractionSheet>

      {/* Toast Notification */}
      <AnimatePresence>
        {showToast && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[250] bg-gray-900 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 border border-white/10"
          >
            <div className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
            <span className="text-sm font-bold">{showToast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default OtherUserProfile;
