import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Heart, MessageCircle, Share2, Music2, 
  ChevronUp, ChevronDown, Play, Pause,
  Volume2, VolumeX, MoreVertical
} from 'lucide-react';
import { AppView } from '../App';

interface ShortVideo {
  id: number;
  url: string;
  user: string;
  description: string;
  music: string;
  likes: string;
  comments: string;
  avatar: string;
}

const SHORTS_DATA: ShortVideo[] = [
  {
    id: 1,
    url: 'https://assets.mixkit.co/videos/preview/mixkit-minimalist-abstract-flowing-wave-of-particles-31362-large.mp4',
    user: '@creative_mind',
    description: 'Exploring the flow of digital particles. #minimalism #motion',
    music: 'Original Sound - Creative Mind',
    likes: '12.4K',
    comments: '452',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=creative'
  },
  {
    id: 2,
    url: 'https://assets.mixkit.co/videos/preview/mixkit-white-clouds-in-a-blue-sky-2332-large.mp4',
    user: '@sky_watcher',
    description: 'Peaceful moments above the clouds. ☁️ #nature #calm',
    music: 'Ambient Dreams - Sky Watcher',
    likes: '8.2K',
    comments: '128',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sky'
  },
  {
    id: 3,
    url: 'https://assets.mixkit.co/videos/preview/mixkit-abstract-modern-architecture-building-34444-large.mp4',
    user: '@arch_daily',
    description: 'Lines and light. Modern architecture study. #design #architecture',
    music: 'Urban Beats - Arch Daily',
    likes: '15.7K',
    comments: '890',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=arch'
  }
];

const ShortVideoItem = ({ video, isActive }: { video: ShortVideo; isActive: boolean; key?: React.Key }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  useEffect(() => {
    if (videoRef.current) {
      if (isActive) {
        videoRef.current.play().catch(() => {});
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
        setIsPlaying(false);
      }
    }
  }, [isActive]);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) videoRef.current.pause();
      else videoRef.current.play();
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="relative w-full h-full bg-black flex items-center justify-center snap-start">
      <video
        ref={videoRef}
        src={video.url}
        className="w-full h-full object-cover"
        loop
        playsInline
        muted={isMuted}
        onClick={togglePlay}
      />

      {/* Overlay Controls */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60 pointer-events-none" />

      {/* Play/Pause Indicator */}
      <AnimatePresence>
        {!isPlaying && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="absolute inset-0 flex items-center justify-center text-white/50"
          >
            <Play className="w-20 h-20 fill-current" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Right Side Actions */}
      <div className="absolute right-4 bottom-24 flex flex-col items-center space-y-6 pointer-events-auto">
        <div className="flex flex-col items-center group">
          <button 
            onClick={() => setIsLiked(!isLiked)}
            className={`p-3 rounded-full bg-white/10 backdrop-blur-md transition-all active:scale-90 ${isLiked ? 'text-red-500' : 'text-white'}`}
          >
            <Heart className={`w-7 h-7 ${isLiked ? 'fill-current' : ''}`} />
          </button>
          <span className="text-white text-xs font-bold mt-1 shadow-sm">{video.likes}</span>
        </div>

        <div className="flex flex-col items-center">
          <button className="p-3 rounded-full bg-white/10 backdrop-blur-md text-white active:scale-90 transition-all">
            <MessageCircle className="w-7 h-7" />
          </button>
          <span className="text-white text-xs font-bold mt-1 shadow-sm">{video.comments}</span>
        </div>

        <button className="p-3 rounded-full bg-white/10 backdrop-blur-md text-white active:scale-90 transition-all">
          <Share2 className="w-7 h-7" />
        </button>

        <button className="p-3 rounded-full bg-white/10 backdrop-blur-md text-white active:scale-90 transition-all">
          <MoreVertical className="w-7 h-7" />
        </button>

        <div className="w-12 h-12 rounded-full border-2 border-white overflow-hidden animate-spin-slow">
          <img src={video.avatar} alt="music" className="w-full h-full object-cover" />
        </div>
      </div>

      {/* Bottom Info */}
      <div className="absolute bottom-8 left-4 right-16 text-white pointer-events-none">
        <h3 className="font-bold text-lg mb-2">{video.user}</h3>
        <p className="text-sm mb-4 line-clamp-2">{video.description}</p>
        <div className="flex items-center space-x-2">
          <Music2 className="w-4 h-4 animate-bounce" />
          <div className="overflow-hidden w-full">
            <p className="text-xs whitespace-nowrap animate-marquee">{video.music}</p>
          </div>
        </div>
      </div>

      {/* Mute Toggle */}
      <button 
        onClick={(e) => { e.stopPropagation(); setIsMuted(!isMuted); }}
        className="absolute top-4 right-4 p-2 rounded-full bg-black/20 backdrop-blur-md text-white pointer-events-auto"
      >
        {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
      </button>
    </div>
  );
};

const ShortsPage: React.FC<{ onNavigate: (view: AppView) => void }> = ({ onNavigate }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    if (containerRef.current) {
      const index = Math.round(containerRef.current.scrollTop / containerRef.current.clientHeight);
      setActiveIndex(index);
    }
  };

  return (
    <div className="fixed inset-0 bg-black z-40 flex items-center justify-center">
      {/* Mobile-style container */}
      <div className="relative w-full max-w-[450px] h-full lg:h-[90vh] lg:rounded-[40px] overflow-hidden shadow-2xl bg-zinc-900">
        <div 
          ref={containerRef}
          onScroll={handleScroll}
          className="w-full h-full overflow-y-scroll snap-y snap-mandatory no-scrollbar"
        >
          {SHORTS_DATA.map((video, idx) => (
            <ShortVideoItem 
              key={video.id} 
              video={video} 
              isActive={idx === activeIndex} 
            />
          ))}
        </div>

        {/* Top Navigation */}
        <div className="absolute top-6 left-6 flex items-center space-x-4 z-50">
          <button 
            onClick={() => onNavigate('feed')}
            className="p-2 rounded-full bg-black/20 backdrop-blur-md text-white hover:bg-black/40 transition-all"
          >
            <ChevronUp className="w-6 h-6 -rotate-90" />
          </button>
          <h2 className="text-white font-black text-xl tracking-tighter uppercase">Shorts</h2>
        </div>
      </div>

      {/* Navigation Hints (Desktop) */}
      <div className="hidden lg:flex flex-col space-y-4 ml-8">
        <button 
          onClick={() => {
            if (containerRef.current) containerRef.current.scrollBy({ top: -containerRef.current.clientHeight, behavior: 'smooth' });
          }}
          className="p-4 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all"
        >
          <ChevronUp className="w-8 h-8" />
        </button>
        <button 
          onClick={() => {
            if (containerRef.current) containerRef.current.scrollBy({ top: containerRef.current.clientHeight, behavior: 'smooth' });
          }}
          className="p-4 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all"
        >
          <ChevronDown className="w-8 h-8" />
        </button>
      </div>
    </div>
  );
};

export default ShortsPage;
