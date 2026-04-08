import React, { useRef, useState, useEffect } from 'react';
import { 
  Cpu, Users, Bookmark, History, Globe, PlayCircle, ShoppingBag, 
  Compass, ChevronDown, Info, UserPlus, Gift, Circle, Plus, 
  MoreHorizontal, MessageCircle, Share2, Eye, Heart, X,
  LayoutGrid, Settings, LogOut, Search, Bell, Menu, Sparkles,
  Image as ImageIcon, Check
} from 'lucide-react';
import CreatePostFlow from '../components/CreatePostFlow';
import CommentsPanel from '../components/CommentsPanel';
import { InteractionSheet } from '../components/InteractionSheet';
import CreateStoryFlow from '../components/CreateStoryFlow';
import StoryViewer from '../components/StoryViewer';
import { RelationshipState } from './OtherUserProfile';
import { AppView } from '../App';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface Post {
  id: number;
  user: string;
  handle: string;
  content: string;
  time: string;
  likes: number;
  comments: number;
  shares: number;
  views: number;
  avatar: string;
  type: 'text' | 'image' | 'video';
  mediaUrl?: string;
  aspectRatio?: string;
  hasLiked?: boolean;
  isSaved?: boolean;
}

const SidebarLeft = ({ 
  onOpenProfile, 
  onNavigate 
}: { 
  onOpenProfile?: (user: any, relationship: RelationshipState) => void,
  onNavigate?: (view: AppView) => void
}) => {
  const navItems = [
    { icon: PlayCircle, label: 'Shorts', desc: 'Vertical videos', view: 'shorts' },
    { icon: Users, label: 'Connections', desc: 'Network & friends', view: 'connections' },
    { icon: Bell, label: 'Notifications', desc: 'Activity alerts', view: 'feed' },
    { icon: MessageCircle, label: 'Messages', desc: 'Messaging inbox', view: 'chat' },
  ];

  return (
    <div className="flex flex-col flex-1 justify-center space-y-4 py-4">
      {/* Navigation Hub */}
      <nav className="space-y-2">
        {navItems.map((item, idx) => (
          <button 
            key={idx}
            onClick={() => item.view && onNavigate?.(item.view as any)}
            className="w-full flex flex-row md:flex-col lg:flex-row items-center space-x-4 md:space-x-0 lg:space-x-4 p-4 rounded-[24px] text-gray-400 hover:text-[#1E7EC8] hover:bg-white hover:shadow-sm transition-all group active:scale-95"
          >
            <div className="p-2.5 rounded-2xl bg-gray-50 group-hover:bg-[#1E7EC8]/5 transition-colors group-active:text-[#1E7EC8]">
              <item.icon className="w-6 h-6" />
            </div>
            <div className="text-left md:hidden lg:block">
              <p className="text-[15px] font-bold leading-none mb-1 group-hover:text-gray-900 transition-colors">{item.label}</p>
              <p className="text-[11px] text-gray-400 font-medium">{item.desc}</p>
            </div>
          </button>
        ))}
      </nav>
    </div>
  );
};

const SidebarRight = () => {
  const connectionRequests = [
    { name: 'Elena Gilbert', mutuals: 12, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Elena' },
    { name: 'Marcus Wright', mutuals: 5, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus' },
  ];

  const onlineUsers = [
    { name: 'Sarah Mitchell', handle: 'sarahm' },
    { name: 'David Chen', handle: 'dchen' },
    { name: 'Alex Rivera', handle: 'arivera' },
    { name: 'Syncvel Team', handle: 'syncvel' },
    { name: 'Emma Watson', handle: 'ewatson' },
  ];

  return (
    <div className="flex flex-col h-full space-y-8 py-2">
      {/* Sponsored Section */}
      <div className="bg-white rounded-[32px] p-5 shadow-sm border border-gray-100/50 space-y-4">
        <div className="flex items-center justify-between">
          <h5 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Sponsored</h5>
          <Info className="w-3 h-3 text-gray-300" />
        </div>
        <div className="space-y-4">
          <div className="group cursor-pointer">
            <div className="relative overflow-hidden rounded-2xl aspect-video mb-3">
              <img src="https://picsum.photos/seed/ads1/400/225" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="Ad" />
              <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md px-2 py-0.5 rounded text-[8px] font-bold text-white uppercase tracking-widest">Ad</div>
            </div>
            <h6 className="text-sm font-bold text-gray-900 mb-1">Creative Cloud 2026</h6>
            <p className="text-[11px] text-gray-500 leading-relaxed mb-2">Unlock your full creative potential with our latest AI-powered tools.</p>
            <a href="#" className="text-[10px] font-bold text-[#1E7EC8] hover:underline flex items-center">
              adobe.com/creative <Compass className="w-3 h-3 ml-1" />
            </a>
          </div>
        </div>
      </div>

      {/* Connection Requests */}
      <div className="space-y-4 px-2">
        <h5 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Connection Requests</h5>
        <div className="space-y-4">
          {connectionRequests.map((req, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100/50">
              <div className="flex items-center space-x-3 mb-4">
                <img src={req.avatar} className="w-10 h-10 rounded-xl bg-gray-50" alt={req.name} />
                <div>
                  <h6 className="text-sm font-bold text-gray-900 leading-tight">{req.name}</h6>
                  <p className="text-[10px] text-gray-400 font-medium">{req.mutuals} mutual connections</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button className="py-2 bg-[#1E7EC8] text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-[#1FA4B8] transition-colors shadow-sm">Accept</button>
                <button className="py-2 bg-gray-50 text-gray-400 text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-gray-100 transition-colors">Ignore</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Today's Highlights */}
      <div className="bg-white rounded-[32px] p-5 shadow-sm border border-gray-100/50 space-y-4">
        <h5 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Today's Highlights</h5>
        <div className="space-y-4">
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 rounded-xl bg-pink-50 flex items-center justify-center text-pink-500">
              <Gift className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-gray-900">Sarah's Birthday</p>
              <p className="text-[10px] text-gray-500">Wish her a great day!</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 rounded-xl bg-blue-50 flex items-center justify-center text-blue-500">
              <Compass className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-gray-900">Design Meetup</p>
              <p className="text-[10px] text-gray-500">Starts in 2 hours • Virtual</p>
            </div>
          </div>
        </div>
      </div>

      {/* Online Now */}
      <div className="space-y-4 px-2">
        <h5 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Online Now</h5>
        <div className="space-y-3">
          {onlineUsers.map((user, idx) => (
            <button key={idx} className="w-full flex items-center justify-between p-2 rounded-xl hover:bg-white transition-all group">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.handle}`} className="w-8 h-8 rounded-lg bg-gray-50" alt={user.name} />
                  <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 border-2 border-white rounded-full" />
                </div>
                <span className="text-sm font-medium text-gray-600 group-hover:text-gray-900">{user.name}</span>
              </div>
              <MessageCircle className="w-4 h-4 text-gray-300 group-hover:text-[#1E7EC8] opacity-0 group-hover:opacity-100 transition-all" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

const Toast: React.FC<{ message: string; isVisible: boolean }> = ({ message, isVisible }) => {
  return (
    <div className={`fixed top-12 left-1/2 -translate-x-1/2 z-[100] transition-all duration-300 pointer-events-none ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
      <div className="bg-gray-900/90 backdrop-blur-md text-white px-6 py-3 rounded-2xl shadow-2xl text-sm font-bold flex items-center space-x-2">
        <svg className="w-4 h-4 text-[#16BFB3]" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
        <span>{message}</span>
      </div>
    </div>
  );
};

const VideoPlayer: React.FC<{ src: string }> = ({ src }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [volume, setVolume] = useState(0.5);
  const [showControls, setShowControls] = useState(false);
  const [progress, setProgress] = useState(0);
  const controlsTimeout = useRef<number | null>(null);

  const togglePlay = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (videoRef.current) {
      if (isPlaying) videoRef.current.pause();
      else videoRef.current.play();
      setIsPlaying(!isPlaying);
      triggerControls();
    }
  };

  const triggerControls = () => {
    setShowControls(true);
    if (controlsTimeout.current) window.clearTimeout(controlsTimeout.current);
    controlsTimeout.current = window.setTimeout(() => setShowControls(false), 3000);
  };

  const skip = (seconds: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.currentTime += seconds;
      triggerControls();
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (videoRef.current) {
      videoRef.current.volume = val;
      videoRef.current.muted = val === 0;
      setIsMuted(val === 0);
    }
  };

  const lastTap = useRef(0);
  const handleVideoClick = (e: React.MouseEvent) => {
    const now = Date.now();
    const delay = 300;
    if (now - lastTap.current < delay) {
      const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
      const x = e.clientX - rect.left;
      if (x < rect.width / 2) skip(-10, e);
      else skip(10, e);
    } else {
      togglePlay();
    }
    lastTap.current = now;
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const updateProgress = () => setProgress((video.currentTime / video.duration) * 100);
    video.addEventListener('timeupdate', updateProgress);
    return () => video.removeEventListener('timeupdate', updateProgress);
  }, []);

  return (
    <div 
      className="relative group/video overflow-hidden rounded-[28px] bg-gray-50 mt-4 border border-gray-100 shadow-sm"
      onMouseMove={triggerControls}
    >
      <video
        ref={videoRef}
        src={src}
        className="w-full aspect-video object-cover cursor-pointer"
        loop
        muted={isMuted}
        playsInline
        onClick={handleVideoClick}
      />
      
      <div className={`absolute inset-0 flex items-center justify-center space-x-8 pointer-events-none transition-all duration-300 ${showControls ? 'opacity-100' : 'opacity-0 scale-95'}`}>
        <button onClick={(e) => skip(-10, e)} className="p-4 rounded-full bg-white/40 backdrop-blur-md text-gray-800 pointer-events-auto active:scale-90 transition-transform">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M11 18V6l-8.5 6 8.5 6zm.5-6l8.5 6V6l-8.5 6z"/></svg>
        </button>
        <button onClick={togglePlay} className="w-16 h-16 rounded-full bg-white/60 backdrop-blur-xl flex items-center justify-center text-[#1E7EC8] pointer-events-auto shadow-lg active:scale-90 transition-transform">
          {isPlaying ? (
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
          ) : (
            <svg className="w-8 h-8 ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
          )}
        </button>
        <button onClick={(e) => skip(10, e)} className="p-4 rounded-full bg-white/40 backdrop-blur-md text-gray-800 pointer-events-auto active:scale-90 transition-transform">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M4 18l8.5-6L4 6v12zm9-12v12l8.5-6L13 6z"/></svg>
        </button>
      </div>

      <div className={`absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-white/80 to-transparent flex flex-col space-y-3 transition-opacity duration-300 ${showControls ? 'opacity-100' : 'opacity-0'}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3 group/vol">
            <button onClick={(e) => { e.stopPropagation(); setIsMuted(!isMuted); }} className="text-gray-600 hover:text-[#1E7EC8] transition-colors pointer-events-auto">
              {isMuted || volume === 0 ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5.586 15H4a1 1 0 01-1-1V10a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" /></svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1V10a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" /></svg>
              )}
            </button>
            <input 
              type="range" min="0" max="1" step="0.01" value={isMuted ? 0 : volume} 
              onChange={handleVolumeChange}
              className="w-0 group-hover/vol:w-20 transition-all duration-300 h-1.5 accent-[#1FA4B8] bg-gray-200 rounded-full appearance-none pointer-events-auto cursor-pointer"
            />
          </div>
          <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">
            {videoRef.current ? Math.floor(videoRef.current.currentTime) : 0}s / {videoRef.current ? Math.floor(videoRef.current.duration) : 0}s
          </div>
        </div>
        <div className="h-1 w-full bg-gray-200/50 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-[#1E7EC8] to-[#16BFB3] transition-all duration-300" 
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
};

interface FeedPageProps {
  onOpenProfile?: (user: any, relationship: RelationshipState) => void;
  onNavigate?: (view: AppView) => void;
}

const FeedPage: React.FC<FeedPageProps> = ({ onOpenProfile, onNavigate }) => {
  const [isCreating, setIsCreating] = useState(false);
  const [createMedia, setCreateMedia] = useState<{ type: 'image' | 'video' | 'text', url: string | null }>({ type: 'text', url: null });
  const [activeSheet, setActiveSheet] = useState<{ type: 'comments' | 'share' | 'reach', postId: number } | null>(null);
  const [toastMessage, setToastMessage] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const [isCreatingStory, setIsCreatingStory] = useState(false);
  const [viewingStoryIndex, setViewingStoryIndex] = useState<number | null>(null);
  const [viewedStories, setViewedStories] = useState<Set<string>>(new Set());
  
  const [userStories, setUserStories] = useState([
    {
      userId: 'me',
      name: 'Your Story',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=JD',
      stories: []
    },
    {
      userId: '1',
      name: 'Sarah',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
      stories: [
        { id: 's1', type: 'image', url: 'https://images.unsplash.com/photo-1518005020650-555e3c469cf5?auto=format&fit=crop&q=80&w=1000' }
      ]
    },
    {
      userId: '2',
      name: 'David',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
      stories: [
        { id: 's2', type: 'image', url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=1000' }
      ]
    }
  ]);

  const handleStoryCreated = (storyData: { type: 'image' | 'video' | 'text'; url: string; caption?: string }) => {
    setUserStories(prev => {
      const newStories = [...prev];
      const myStoryIndex = newStories.findIndex(s => s.userId === 'me');
      if (myStoryIndex !== -1) {
        newStories[myStoryIndex] = {
          ...newStories[myStoryIndex],
          stories: [
            ...newStories[myStoryIndex].stories,
            {
              id: `my-story-${Date.now()}`,
              type: storyData.type as 'image' | 'video',
              url: storyData.url
            }
          ]
        };
      }
      return newStories;
    });
    setToastMessage('Story added successfully!');
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleStoryViewed = (userId: string, storyId: string) => {
    setViewedStories(prev => new Set(prev).add(storyId));
  };

  const imageInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  const handleMediaSelect = (e: React.ChangeEvent<HTMLInputElement>, type: 'image' | 'video') => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setCreateMedia({ type, url });
      setIsCreating(true);
    }
    // Reset input
    if (e.target) e.target.value = '';
  };
  
  // Share Sheet State
  const [shareView, setShareView] = useState<'options' | 'direct'>('options');
  const [shareSearch, setShareSearch] = useState('');
  const [selectedRecipients, setSelectedRecipients] = useState<string[]>([]);
  const [shareMessage, setShareMessage] = useState('');

  useEffect(() => {
    if (activeSheet?.type !== 'share') {
      setTimeout(() => {
        setShareView('options');
        setShareSearch('');
        setSelectedRecipients([]);
        setShareMessage('');
      }, 300);
    }
  }, [activeSheet]);
  
  const [posts, setPosts] = useState<Post[]>([
    {
      id: 1,
      user: 'Sarah Mitchell',
      handle: 'sarahm',
      content: 'Morning light in the studio today. There is something so restorative about simple, clean spaces.',
      time: '1h',
      likes: 89,
      comments: 12,
      shares: 4,
      views: 1240,
      avatar: 'SM',
      type: 'image',
      mediaUrl: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&q=80&w=1000'
    },
    {
      id: 2,
      user: 'David Chen',
      handle: 'dchen',
      content: 'Quick motion study for the new design tokens. Focusing on that organic ease-in-out curve. 🌊',
      time: '3h',
      likes: 42,
      comments: 4,
      shares: 1,
      views: 856,
      avatar: 'DC',
      type: 'video',
      mediaUrl: 'https://assets.mixkit.co/videos/preview/mixkit-minimalist-abstract-flowing-wave-of-particles-31362-large.mp4'
    },
    {
      id: 3,
      user: 'Syncvel Team',
      handle: 'syncvel',
      content: 'Architecture as art. This is what inspires our layout engine — structure, light, and balance.',
      time: '5h',
      likes: 231,
      comments: 18,
      shares: 12,
      views: 4200,
      avatar: 'SV',
      type: 'image',
      mediaUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1000'
    },
    {
      id: 4,
      user: 'Alex Rivera',
      handle: 'arivera',
      content: 'Minimalism is not a lack of something. It is simply the perfect amount of something. Truly staying in sync with the essentials today.',
      time: '8h',
      likes: 15,
      comments: 1,
      shares: 0,
      views: 212,
      avatar: 'AR',
      type: 'text'
    }
  ]);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handlePostCreated = (newPostData: Partial<Post>) => {
    const post: Post = {
      id: Date.now(),
      user: 'John Doe',
      handle: 'johndoe',
      content: newPostData.content || '',
      time: 'Just now',
      likes: 0,
      comments: 0,
      shares: 0,
      views: 0,
      avatar: 'JD',
      type: newPostData.type || 'text',
      mediaUrl: newPostData.mediaUrl,
    };
    setPosts([post, ...posts]);
    setIsCreating(false);
    triggerToast("Shared to Syncvel");
  };

  const toggleLike = (postId: number) => {
    setPosts(posts.map(p => {
      if (p.id === postId) {
        return {
          ...p,
          likes: p.hasLiked ? p.likes - 1 : p.likes + 1,
          hasLiked: !p.hasLiked
        };
      }
      return p;
    }));
  };

  const handleCopyLink = (postId: number) => {
    navigator.clipboard.writeText(`https://syncvel.app/post/${postId}`);
    triggerToast("Link copied");
    setActiveSheet(null);
  };

  const handleSavePost = (postId: number) => {
    setPosts(posts.map(p => {
      if (p.id === postId) {
        const newSavedState = !p.isSaved;
        triggerToast(newSavedState ? "Saved to your collection" : "Removed from saved");
        return { ...p, isSaved: newSavedState };
      }
      return p;
    }));
    setActiveSheet(null);
  };

  const handleMoreOptions = async (postId: number) => {
    const post = posts.find(p => p.id === postId);
    if (!post) return;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Post by ${post.user}`,
          text: post.content,
          url: `https://syncvel.app/post/${postId}`,
        });
      } catch (err) {
        console.log('Share cancelled or failed', err);
      }
    } else {
      handleCopyLink(postId);
    }
  };

  const handleSendDirect = () => {
    if (selectedRecipients.length === 0) return;
    triggerToast("Shared in chat");
    setActiveSheet(null);
  };

  const mockConnections = [
    { id: '1', name: 'Sarah Mitchell', handle: 'sarahm', avatar: 'SM' },
    { id: '2', name: 'David Chen', handle: 'dchen', avatar: 'DC' },
    { id: '3', name: 'Alex Rivera', handle: 'arivera', avatar: 'AR' },
    { id: '4', name: 'Emma Watson', handle: 'ewatson', avatar: 'EW' },
    { id: '5', name: 'Lucas Scott', handle: 'lscott', avatar: 'LS' },
  ];

  return (
    <div className="relative min-h-full">
      <Toast message={toastMessage} isVisible={showToast} />

      {/* Mobile Menu Trigger (Floating) */}
      <button 
        onClick={() => setIsMenuOpen(true)}
        className="lg:hidden fixed bottom-24 left-6 w-14 h-14 bg-white rounded-full shadow-xl border border-gray-100 flex items-center justify-center text-gray-500 active:scale-90 transition-all z-40"
      >
        <Menu className="w-6 h-6" />
      </button>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[60] lg:hidden"
            />
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 w-[280px] bg-[#F9FAFB] z-[70] lg:hidden p-4 shadow-2xl overflow-y-auto flex flex-col"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold bg-gradient-to-r from-[#1E7EC8] to-[#16BFB3] bg-clip-text text-transparent">Syncvel</h2>
                <button onClick={() => setIsMenuOpen(false)} className="p-2 text-gray-400"><X className="w-5 h-5" /></button>
              </div>
              <SidebarLeft 
                onOpenProfile={(u, r) => { onOpenProfile?.(u, r); setIsMenuOpen(false); }} 
                onNavigate={(v) => { onNavigate?.(v); setIsMenuOpen(false); }}
              />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 md:grid-cols-[80px_1fr] lg:grid-cols-[280px_1fr_320px] gap-8">
        {/* Left Sidebar - Desktop & Tablet */}
        <aside className="hidden md:block sticky top-2 h-[calc(100vh-120px)] overflow-y-auto no-scrollbar flex flex-col">
          <SidebarLeft onOpenProfile={onOpenProfile} onNavigate={onNavigate} />
        </aside>

        {/* Main Feed */}
        <main className="space-y-6">
          <div className="px-2">
            <input type="file" accept="image/*" className="hidden" ref={imageInputRef} onChange={(e) => handleMediaSelect(e, 'image')} />
            <input type="file" accept="video/*" className="hidden" ref={videoInputRef} onChange={(e) => handleMediaSelect(e, 'video')} />
            <div 
              onClick={() => { setCreateMedia({ type: 'text', url: null }); setIsCreating(true); }}
              className="bg-white rounded-[32px] p-2 pr-4 shadow-sm border border-gray-100/50 flex items-center space-x-3 transition-all hover:shadow-md cursor-pointer"
            >
              <div className="w-10 h-10 rounded-full bg-gray-50 flex-shrink-0 flex items-center justify-center">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#1E7EC8]/20 to-[#16BFB3]/20 text-[#1E7EC8] flex items-center justify-center font-bold text-xs">
                  JD
                </div>
              </div>
              <div className="flex-1 text-gray-400 text-sm font-medium py-3">
                Share a moment...
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <button onClick={(e) => { e.stopPropagation(); imageInputRef.current?.click(); }} className="p-1 hover:bg-gray-50 rounded-full transition-colors">
                  <ImageIcon className="w-5 h-5 hover:text-[#16BFB3] transition-colors" />
                </button>
                <button onClick={(e) => { e.stopPropagation(); videoInputRef.current?.click(); }} className="p-1 hover:bg-gray-50 rounded-full transition-colors">
                  <PlayCircle className="w-5 h-5 hover:text-[#1FA4B8] transition-colors" />
                </button>
              </div>
            </div>
          </div>

          {/* Stories Row */}
          <div className="flex space-x-4 overflow-x-auto pb-2 no-scrollbar px-2">
            {userStories.map((userStory, index) => {
              const hasStories = userStory.stories.length > 0;
              const allViewed = hasStories && userStory.stories.every(s => viewedStories.has(s.id));
              
              if (userStory.userId === 'me') {
                return (
                  <button 
                    key={userStory.userId} 
                    onClick={() => hasStories ? setViewingStoryIndex(index) : setIsCreatingStory(true)}
                    className="flex-shrink-0 w-16 flex flex-col items-center space-y-2 group relative"
                  >
                    <div className={cn(
                      "w-16 h-16 rounded-2xl p-[2px] transition-transform group-active:scale-95",
                      hasStories && !allViewed ? "bg-gradient-to-tr from-[#1E7EC8] to-[#16BFB3]" : 
                      hasStories && allViewed ? "bg-gray-200" : "border-2 border-dashed border-gray-200 group-hover:border-[#1E7EC8]/30"
                    )}>
                      <div className="w-full h-full rounded-2xl bg-white p-[2px] relative">
                        {hasStories ? (
                          <img 
                            src={userStory.avatar} 
                            className="w-full h-full rounded-2xl object-cover bg-gray-50" 
                            alt={userStory.name} 
                          />
                        ) : (
                          <div className="w-full h-full rounded-2xl flex items-center justify-center text-gray-300 group-hover:text-[#1E7EC8] transition-colors">
                            <Plus className="w-6 h-6" />
                          </div>
                        )}
                        {hasStories && (
                          <div 
                            onClick={(e) => { e.stopPropagation(); setIsCreatingStory(true); }}
                            className="absolute -bottom-1 -right-1 w-6 h-6 bg-[#1E7EC8] rounded-full border-2 border-white flex items-center justify-center text-white"
                          >
                            <Plus className="w-4 h-4" />
                          </div>
                        )}
                      </div>
                    </div>
                    <span className="text-[10px] font-bold text-gray-500 truncate w-full text-center">
                      {hasStories ? 'Your Story' : 'Add'}
                    </span>
                  </button>
                );
              }

              if (!hasStories) return null;

              return (
                <button 
                  key={userStory.userId} 
                  onClick={() => setViewingStoryIndex(index)}
                  className="flex-shrink-0 w-16 flex flex-col items-center space-y-2 group"
                >
                  <div className={cn(
                    "w-16 h-16 rounded-2xl p-[2px] transition-transform group-active:scale-95",
                    !allViewed ? "bg-gradient-to-tr from-[#1E7EC8] to-[#16BFB3]" : "bg-gray-200"
                  )}>
                    <div className="w-full h-full rounded-2xl bg-white p-[2px]">
                      <img 
                        src={userStory.avatar} 
                        className="w-full h-full rounded-2xl object-cover bg-gray-50" 
                        alt={userStory.name} 
                      />
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-gray-500 truncate w-full text-center">{userStory.name}</span>
                </button>
              );
            })}
          </div>

          <div className="space-y-6">
            {posts.map((post) => (
              <article key={post.id} className="bg-white rounded-[32px] p-6 shadow-sm border border-gray-100/50 transition-all hover:shadow-md active:scale-[0.995] group">
                <div className="flex items-center justify-between mb-4">
                  <div 
                    className="flex items-center space-x-3 cursor-pointer"
                    onClick={() => onOpenProfile?.({
                      id: post.id.toString(),
                      name: post.user,
                      username: post.handle,
                      bio: 'Passionate about minimal design and clean code. Building the future of social sync.',
                      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${post.handle}`,
                      cover: `https://picsum.photos/seed/${post.handle}cover/800/400`,
                      isVerified: post.handle === 'syncvel',
                      profession: 'Creative Director',
                      location: 'New York, USA',
                      website: 'syncvel.app',
                      stats: { posts: 124, connections: 842 }
                    }, post.handle === 'arivera' ? 'PRIVATE' : 'PUBLIC')}
                  >
                    <div className="w-11 h-11 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center text-[#1E7EC8] font-bold shadow-sm overflow-hidden">
                      <img 
                        src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${post.handle}`} 
                        alt={post.avatar} 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div>
                      <h3 className="text-[15px] font-bold text-gray-900 leading-tight flex items-center">
                        {post.user}
                        {post.handle === 'syncvel' && (
                          <Sparkles className="w-4 h-4 ml-1 text-[#1FA4B8]" />
                        )}
                      </h3>
                      <p className="text-[12px] text-gray-400 font-medium tracking-tight">@{post.handle}</p>
                    </div>
                  </div>
                  <span className="text-[11px] font-bold text-gray-300 uppercase tracking-widest">{post.time}</span>
                </div>
                
                <p className="text-gray-700 text-[16px] leading-relaxed font-medium mb-1">
                  {post.content}
                </p>

                {post.type === 'image' && post.mediaUrl && (
                  <div className="mt-4 overflow-hidden rounded-[28px] border border-gray-100 shadow-sm bg-gray-50">
                    <img 
                      src={post.mediaUrl} 
                      alt="Post content" 
                      className="w-full h-auto object-cover max-h-[400px] hover:scale-105 transition-transform duration-700 ease-out"
                    />
                  </div>
                )}

                {post.type === 'video' && post.mediaUrl && (
                  <VideoPlayer src={post.mediaUrl} />
                )}

                <div className="flex items-center justify-between pt-5 mt-4 border-t border-gray-50/50">
                  <div className="flex items-center space-x-2 sm:space-x-6">
                    <button 
                      onClick={() => toggleLike(post.id)}
                      className={`flex items-center space-x-2 transition-all active:scale-[0.85] group/btn ${post.hasLiked ? 'text-[#1E7EC8]' : 'text-gray-400 hover:text-[#1E7EC8]'}`}
                    >
                      <div className={`p-2 rounded-xl transition-all duration-300 ${post.hasLiked ? 'bg-[#1E7EC8]/5 scale-110' : 'group-hover/btn:bg-[#1E7EC8]/5'}`}>
                        {post.hasLiked ? (
                          <Heart className="w-5 h-5 fill-current animate-in zoom-in-75 duration-300" />
                        ) : (
                          <Heart className="w-5 h-5" />
                        )}
                      </div>
                      <span className="text-sm font-bold w-4 text-left">{post.likes}</span>
                    </button>

                    <button 
                      onClick={() => setActiveSheet({ type: 'comments', postId: post.id })}
                      className="flex items-center space-x-2 text-gray-400 hover:text-[#1FA4B8] transition-all group/btn active:scale-[0.85]"
                    >
                      <div className="p-2 rounded-xl group-hover/btn:bg-[#1FA4B8]/5 transition-colors">
                        <MessageCircle className="w-5 h-5" />
                      </div>
                      <span className="text-sm font-bold w-4 text-left">{post.comments}</span>
                    </button>

                    <button 
                      onClick={() => setActiveSheet({ type: 'share', postId: post.id })}
                      className="flex items-center space-x-2 text-gray-400 hover:text-[#16BFB3] transition-all group/btn active:scale-[0.85]"
                    >
                      <div className="p-2 rounded-xl group-hover/btn:bg-[#16BFB3]/5 transition-colors">
                        <Share2 className="w-5 h-5" />
                      </div>
                      <span className="text-sm font-bold w-4 text-left">{post.shares}</span>
                    </button>
                  </div>

                  <button 
                    onClick={() => setActiveSheet({ type: 'reach', postId: post.id })}
                    className="flex items-center space-x-1.5 text-gray-300 hover:text-[#1FA4B8] transition-all py-1.5 px-3 rounded-xl hover:bg-[#1FA4B8]/5 active:scale-95"
                  >
                    <Eye className="w-4 h-4" />
                    <span className="text-[11px] font-bold tracking-tight">{(post.views / 1000).toFixed(1)}k</span>
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Bottom Spacer for Scroll Clearance */}
          <div className="h-24" />
        </main>

        {/* Right Sidebar - Desktop Only */}
        <aside className="hidden lg:block sticky top-2 h-[calc(100vh-120px)] overflow-y-auto no-scrollbar">
          <SidebarRight />
        </aside>
      </div>

      <button 
        onClick={() => setIsCreating(true)}
        className="fixed bottom-24 right-6 w-16 h-16 bg-gradient-to-r from-[#1E7EC8] to-[#16BFB3] rounded-full shadow-2xl flex items-center justify-center text-white active:scale-90 hover:scale-105 transition-all z-40"
      >
        <Plus className="w-7 h-7" />
      </button>

      {isCreating && (
        <CreatePostFlow 
          onClose={() => setIsCreating(false)} 
          onPost={handlePostCreated}
          initialMediaType={createMedia.type}
          initialMediaUrl={createMedia.url}
        />
      )}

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

      <InteractionSheet 
        isOpen={activeSheet?.type === 'share'} 
        onClose={() => setActiveSheet(null)}
        title={shareView === 'options' ? "Share Moment" : "Send to Chat"}
      >
        <AnimatePresence mode="wait">
          {shareView === 'options' ? (
            <motion.div 
              key="options"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="grid grid-cols-4 gap-4 sm:gap-6 text-center"
            >
              <motion.button 
                whileTap={{ scale: 0.9 }}
                onClick={() => setShareView('direct')}
                className="flex flex-col items-center space-y-3 group"
              >
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-[24px] bg-[#1E7EC8]/10 flex items-center justify-center text-[#1E7EC8] transition-all border border-[#1E7EC8]/5 group-hover:bg-[#1E7EC8]/20">
                   <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 10h.01M16 12h.01M21 16c0 1.1-.9 2-2 2H5l-4 4V4c0-1.1.9-2 2-2h14c1.1 0 2 .9 2 2v12z"></path></svg>
                </div>
                <span className="text-[10px] sm:text-[11px] font-black text-gray-500 uppercase tracking-widest">Direct</span>
              </motion.button>
              <motion.button 
                whileTap={{ scale: 0.9 }}
                onClick={() => activeSheet && handleCopyLink(activeSheet.postId)} 
                className="flex flex-col items-center space-y-3 group"
              >
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-[24px] bg-[#16BFB3]/10 flex items-center justify-center text-[#16BFB3] transition-all border border-[#16BFB3]/5 group-hover:bg-[#16BFB3]/20">
                   <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"></path></svg>
                </div>
                <span className="text-[10px] sm:text-[11px] font-black text-gray-500 uppercase tracking-widest">Copy</span>
              </motion.button>
              <motion.button 
                whileTap={{ scale: 0.9 }}
                onClick={() => activeSheet && handleSavePost(activeSheet.postId)}
                className="flex flex-col items-center space-y-3 group"
              >
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-[24px] bg-[#1FA4B8]/10 flex items-center justify-center text-[#1FA4B8] transition-all border border-[#1FA4B8]/5 group-hover:bg-[#1FA4B8]/20">
                   {activeSheet && posts.find(p => p.id === activeSheet.postId)?.isSaved ? (
                     <Bookmark className="w-6 h-6 sm:w-7 sm:h-7 fill-current" />
                   ) : (
                     <Bookmark className="w-6 h-6 sm:w-7 sm:h-7" />
                   )}
                </div>
                <span className="text-[10px] sm:text-[11px] font-black text-gray-500 uppercase tracking-widest">
                  {activeSheet && posts.find(p => p.id === activeSheet.postId)?.isSaved ? 'Saved' : 'Save'}
                </span>
              </motion.button>
              <motion.button 
                whileTap={{ scale: 0.9 }}
                onClick={() => activeSheet && handleMoreOptions(activeSheet.postId)}
                className="flex flex-col items-center space-y-3 group"
              >
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-[24px] bg-gray-100 flex items-center justify-center text-gray-500 transition-all border border-gray-100 group-hover:bg-gray-200">
                   <MoreHorizontal className="w-6 h-6 sm:w-7 sm:h-7" />
                </div>
                <span className="text-[10px] sm:text-[11px] font-black text-gray-500 uppercase tracking-widest">More</span>
              </motion.button>
            </motion.div>
          ) : (
            <motion.div 
              key="direct"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="flex flex-col h-[400px]"
            >
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Search connections..." 
                  value={shareSearch}
                  onChange={(e) => setShareSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1E7EC8]/20 transition-all"
                />
              </div>
              
              <div className="flex-1 overflow-y-auto no-scrollbar space-y-2 mb-4">
                {mockConnections.filter(c => c.name.toLowerCase().includes(shareSearch.toLowerCase())).map(conn => (
                  <div 
                    key={conn.id}
                    onClick={() => {
                      if (selectedRecipients.includes(conn.id)) {
                        setSelectedRecipients(selectedRecipients.filter(id => id !== conn.id));
                      } else {
                        setSelectedRecipients([...selectedRecipients, conn.id]);
                      }
                    }}
                    className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 cursor-pointer transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#1E7EC8]/20 to-[#16BFB3]/20 text-[#1E7EC8] flex items-center justify-center font-bold text-xs">
                        {conn.avatar}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-900">{conn.name}</p>
                        <p className="text-[10px] font-medium text-gray-400">@{conn.handle}</p>
                      </div>
                    </div>
                    <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${selectedRecipients.includes(conn.id) ? 'bg-[#1E7EC8] border-[#1E7EC8] text-white' : 'border-gray-300'}`}>
                      {selectedRecipients.includes(conn.id) && <Check className="w-3 h-3" />}
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-gray-100 space-y-3">
                <input 
                  type="text" 
                  placeholder="Write a message (optional)..." 
                  value={shareMessage}
                  onChange={(e) => setShareMessage(e.target.value)}
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1E7EC8]/20 transition-all"
                />
                <div className="flex gap-2">
                  <button 
                    onClick={() => setShareView('options')}
                    className="flex-1 py-3 bg-gray-50 text-gray-500 rounded-xl font-bold text-sm hover:bg-gray-100 transition-colors"
                  >
                    Back
                  </button>
                  <button 
                    onClick={handleSendDirect}
                    disabled={selectedRecipients.length === 0}
                    className={`flex-[2] py-3 rounded-xl font-bold text-sm transition-all shadow-sm ${selectedRecipients.length > 0 ? 'bg-[#1E7EC8] text-white hover:bg-[#1FA4B8]' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}
                  >
                    Send to {selectedRecipients.length > 0 ? `${selectedRecipients.length} ${selectedRecipients.length === 1 ? 'person' : 'people'}` : 'chat'}
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </InteractionSheet>

      <InteractionSheet 
        isOpen={activeSheet?.type === 'reach'} 
        onClose={() => setActiveSheet(null)}
        title="Post Analytics"
      >
        <div className="space-y-8 animate-in slide-in-from-bottom-6 duration-500">
           <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 p-6 rounded-[32px] border border-gray-100/50 flex flex-col justify-center">
                 <span className="block text-4xl font-black text-gray-900 mb-1 tracking-tight">
                   {posts.find(p => p.id === activeSheet?.postId)?.views.toLocaleString()}
                 </span>
                 <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Impressions</span>
              </div>
              <div className="bg-gray-50 p-6 rounded-[32px] border border-gray-100/50 flex flex-col justify-center">
                 <span className="block text-4xl font-black text-[#1FA4B8] mb-1 tracking-tight">
                   {((posts.find(p => p.id === activeSheet?.postId)?.likes || 0) * 0.42).toFixed(1)}%
                 </span>
                 <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Rate</span>
              </div>
           </div>

           <div className="bg-white rounded-[32px] border border-gray-100 p-6 space-y-6">
              <div className="space-y-2">
                 <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest">
                    <span className="text-gray-400">Profile Visits</span>
                    <span className="text-gray-900">142</span>
                 </div>
                 <div className="h-2 w-full bg-gray-50 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#1E7EC8] to-[#1FA4B8] w-2/3 rounded-full" />
                 </div>
              </div>

              <div className="space-y-2">
                 <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest">
                    <span className="text-gray-400">Sync Saving</span>
                    <span className="text-gray-900">24</span>
                 </div>
                 <div className="h-2 w-full bg-gray-50 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#1FA4B8] to-[#16BFB3] w-1/4 rounded-full" />
                 </div>
              </div>
           </div>
           
           <div className="px-4 text-center">
              <p className="text-[11px] text-gray-400 font-medium leading-relaxed italic">
                "Analytics are calculated based on unique user interactions within the Syncvel cloud."
              </p>
           </div>
        </div>
      </InteractionSheet>

      {isCreatingStory && (
        <CreateStoryFlow 
          onClose={() => setIsCreatingStory(false)}
          onPost={handleStoryCreated}
        />
      )}

      {viewingStoryIndex !== null && (
        <StoryViewer 
          userStories={userStories}
          initialUserIndex={viewingStoryIndex}
          onClose={() => setViewingStoryIndex(null)}
          onStoryViewed={handleStoryViewed}
        />
      )}
    </div>
  );
};

export default FeedPage;