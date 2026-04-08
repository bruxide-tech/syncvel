import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  ArrowLeft, 
  MoreVertical, 
  Phone, 
  Video, 
  Send, 
  Smile, 
  Paperclip, 
  Image as ImageIcon,
  Mic,
  Check,
  CheckCheck,
  Plus,
  User,
  Users,
  Shield,
  BellOff,
  Trash2,
  Camera,
  FileText,
  X,
  Play,
  Pause,
  Volume2,
  Maximize2,
  MoreHorizontal,
  Reply,
  Copy,
  Forward,
  Edit2,
  Heart,
  ThumbsUp,
  MessageSquare,
  AlertCircle,
  Download,
  File,
  RefreshCw,
  Eye
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

import { RelationshipState } from './OtherUserProfile';

// Utility for tailwind classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Types ---

type MessageStatus = 'sending' | 'sent' | 'delivered' | 'seen';
type MessageType = 'text' | 'image' | 'video' | 'voice' | 'emoji' | 'file' | 'audio';
type UploadStatus = 'uploading' | 'processing' | 'sent' | 'error';

interface Message {
  id: string;
  text?: string;
  mediaUrl?: string;
  fileName?: string;
  fileSize?: string;
  duration?: string; // For voice notes
  type: MessageType;
  sender: 'me' | 'other';
  time: string;
  status: MessageStatus;
  uploadStatus?: UploadStatus;
  uploadProgress?: number;
  reactions?: string[];
  replyTo?: string; // ID of message being replied to
}

interface Contact {
  id: number;
  name: string;
  lastMsg: string;
  time: string;
  unread: boolean;
  avatar: string;
  online: boolean;
  lastSeen?: string;
  messages: Message[];
  isMuted?: boolean;
  isBlocked?: boolean;
}

interface ChatPageProps {
  onNavigate: (view: 'login' | 'signup' | 'feed' | 'chat' | 'profile' | 'settings' | 'design-system' | 'call') => void;
  onStartCall: (isGroup: boolean, participants: any[]) => void;
  onChatOpen?: (isOpen: boolean) => void;
  onOpenProfile?: (user: any, relationship: RelationshipState) => void;
}

// --- Components ---

const EmojiPicker = ({ onSelect }: { onSelect: (emoji: string) => void }) => {
  const emojis = ['❤️', '👍', '😂', '😮', '😢', '🔥', '👏', '🙌', '✨', '🎉', '💡', '💯'];
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      className="absolute bottom-20 left-4 bg-white rounded-2xl shadow-2xl border border-gray-100 p-3 grid grid-cols-4 gap-2 z-50"
    >
      {emojis.map(emoji => (
        <button 
          key={emoji} 
          onClick={() => onSelect(emoji)}
          className="text-2xl hover:scale-125 transition-transform p-2"
        >
          {emoji}
        </button>
      ))}
    </motion.div>
  );
};

const AttachmentMenu = ({ onSelect, onClose }: { onSelect: (type: 'camera' | 'gallery' | 'file' | 'audio') => void, onClose: () => void }) => {
  const options = [
    { id: 'camera', icon: Camera, label: 'Camera', gradient: 'from-[#1E7EC8] to-[#1E7EC8]/80' },
    { id: 'gallery', icon: ImageIcon, label: 'Gallery', gradient: 'from-[#7C3AED] to-[#7C3AED]/80' },
    { id: 'file', icon: FileText, label: 'Files', gradient: 'from-[#F97316] to-[#F97316]/80' },
    { id: 'audio', icon: Mic, label: 'Audio', gradient: 'from-[#10B981] to-[#10B981]/80' },
  ];

  return (
    <div className="fixed inset-0 z-[150] flex flex-col justify-end">
      {/* Backdrop */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/10 backdrop-blur-[2px]"
      />
      
      {/* Bottom Sheet */}
      <motion.div 
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        drag="y"
        dragConstraints={{ top: 0 }}
        dragElastic={0.2}
        onDragEnd={(_, info) => {
          if (info.offset.y > 100) onClose();
        }}
        className="relative bg-white rounded-t-[32px] shadow-[0_-8px_30px_rgba(0,0,0,0.08)] p-8 pb-12 flex flex-col items-center"
      >
        {/* Handle */}
        <div className="w-12 h-1.5 bg-gray-100 rounded-full mb-8" />
        
        <div className="text-center space-y-1 mb-10">
          <h3 className="text-lg font-bold text-gray-900">Attachment</h3>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Select from your device</p>
        </div>

        <div className="grid grid-cols-2 gap-x-12 gap-y-10 w-full max-w-[300px] justify-items-center">
          {options.map((opt, index) => (
            <motion.button 
              key={opt.id}
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.05 + index * 0.05, type: 'spring', damping: 15 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onSelect(opt.id as any)}
              className="flex flex-col items-center space-y-3 group w-full"
            >
              <div className={cn(
                "w-16 h-16 rounded-[22px] flex items-center justify-center text-white shadow-lg shadow-gray-100 transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-1 bg-gradient-to-br",
                opt.gradient
              )}>
                <opt.icon className="w-7 h-7" />
              </div>
              <span className="text-[11px] font-bold text-gray-500 tracking-wide">{opt.label}</span>
            </motion.button>
          ))}
        </div>

        <button 
          onClick={onClose}
          className="mt-10 w-full max-w-[300px] py-4 text-xs font-bold text-gray-400 hover:text-gray-600 transition-colors uppercase tracking-[0.2em] border-t border-gray-50"
        >
          Cancel
        </button>
      </motion.div>
    </div>
  );
};

const PermissionDialog = ({ 
  type, 
  isDenied,
  onGrant, 
  onClose,
  onOpenSettings
}: { 
  type: 'camera' | 'gallery' | 'file' | 'audio', 
  isDenied?: boolean,
  onGrant: () => void, 
  onClose: () => void,
  onOpenSettings?: () => void
}) => {
  const config = {
    camera: {
      icon: Camera,
      title: 'Camera Access',
      desc: isDenied 
        ? 'Camera access was denied. Please enable it in your device settings to take photos.'
        : 'We need access to your camera to capture photos and videos for your messages.',
      color: 'bg-blue-500'
    },
    gallery: {
      icon: ImageIcon,
      title: 'Gallery Access',
      desc: isDenied
        ? 'Gallery access was denied. Please enable it in your device settings to share photos.'
        : 'Allow Syncvel to access your photos and videos so you can share them with friends.',
      color: 'bg-purple-500'
    },
    file: {
      icon: FileText,
      title: 'Files Access',
      desc: isDenied
        ? 'Files access was denied. Please enable it in your device settings to send documents.'
        : 'We need permission to access your device storage to send documents and other files.',
      color: 'bg-orange-500'
    },
    audio: {
      icon: Mic,
      title: 'Audio Access',
      desc: isDenied
        ? 'Microphone access was denied. Please enable it in your device settings to send voice notes.'
        : 'Allow access to your microphone and audio files to send voice notes and music.',
      color: 'bg-emerald-500'
    }
  }[type];

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative bg-white rounded-[32px] p-8 w-full max-w-sm shadow-2xl text-center"
      >
        <div className={cn("w-20 h-20 rounded-3xl flex items-center justify-center text-white mx-auto mb-6 shadow-xl", config.color)}>
          <config.icon className="w-10 h-10" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">{config.title}</h3>
        <p className="text-sm text-gray-500 leading-relaxed mb-8">{config.desc}</p>
        
        <div className="space-y-3">
          {isDenied ? (
            <button 
              onClick={onOpenSettings}
              className="w-full py-4 bg-gray-900 text-white font-bold rounded-2xl active:scale-[0.98] transition-all"
            >
              Open Settings
            </button>
          ) : (
            <button 
              onClick={onGrant}
              className="w-full py-4 bg-gray-900 text-white font-bold rounded-2xl active:scale-[0.98] transition-all"
            >
              Allow Access
            </button>
          )}
          <button 
            onClick={onClose}
            className="w-full py-4 text-sm font-bold text-gray-400 hover:text-gray-600 transition-colors"
          >
            Not Now
          </button>
        </div>
      </motion.div>
    </div>
  );
};

const MediaPreview = ({ 
  file, 
  onSend, 
  onCancel 
}: { 
  file: { type: string, url: string, name: string, size: string }, 
  onSend: (caption: string) => void, 
  onCancel: () => void 
}) => {
  const [caption, setCaption] = useState('');

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="fixed inset-0 z-[100] bg-white flex flex-col"
    >
      <header className="h-16 px-4 flex items-center justify-between border-b border-gray-100">
        <button onClick={onCancel} className="p-2 text-gray-400 hover:text-gray-600"><X className="w-6 h-6" /></button>
        <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest">Preview</h3>
        <div className="w-10" />
      </header>

      <div className="flex-1 flex flex-col items-center justify-center p-6 space-y-6 overflow-y-auto">
        <div className="w-full max-w-md aspect-square rounded-3xl overflow-hidden bg-gray-50 shadow-xl flex items-center justify-center">
          {file.type === 'image' && (
            <img src={file.url} className="w-full h-full object-contain" alt="Preview" referrerPolicy="no-referrer" />
          )}
          {file.type === 'video' && (
            <VideoPlayer url={file.url} />
          )}
          {(file.type === 'file' || file.type === 'audio') && (
            <div className="flex flex-col items-center space-y-4">
              <div className={cn(
                "w-20 h-20 rounded-2xl flex items-center justify-center",
                file.type === 'file' ? "bg-orange-100 text-orange-500" : "bg-emerald-100 text-emerald-500"
              )}>
                {file.type === 'file' ? <FileText className="w-10 h-10" /> : <Mic className="w-10 h-10" />}
              </div>
              <div className="text-center px-4">
                <p className="text-sm font-bold text-gray-900 truncate max-w-[250px]">{file.name}</p>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{file.size} • {file.type.toUpperCase()}</p>
              </div>
            </div>
          )}
        </div>

        <div className="w-full max-w-md space-y-4">
          <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100 focus-within:ring-2 focus-within:ring-[#1E7EC8]/20 transition-all">
            <textarea 
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Add a caption..."
              className="w-full bg-transparent border-none focus:ring-0 text-sm font-medium resize-none h-20"
            />
          </div>
        </div>
      </div>

      <footer className="p-6 border-t border-gray-100">
        <button 
          onClick={() => onSend(caption)}
          className="w-full py-4 bg-gradient-to-r from-[#1E7EC8] to-[#16BFB3] text-white font-bold rounded-2xl shadow-lg shadow-blue-100 flex items-center justify-center space-x-2 active:scale-[0.98] transition-all"
        >
          <Send className="w-5 h-5" />
          <span>Send</span>
        </button>
      </footer>
    </motion.div>
  );
};

const FullscreenViewer = ({ url, onClose }: { url: string, onClose: () => void }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] bg-white/95 backdrop-blur-xl flex items-center justify-center overflow-hidden"
    >
      <motion.div
        drag
        dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
        dragElastic={0.5}
        onDragEnd={(_, info) => {
          if (Math.abs(info.offset.y) > 150) onClose();
        }}
        className="relative w-full h-full flex items-center justify-center"
      >
        <button 
          onClick={onClose} 
          className="absolute top-10 right-6 p-2 text-gray-400 hover:text-gray-900 z-10 bg-gray-100 rounded-full backdrop-blur-md"
        >
          <X className="w-6 h-6" />
        </button>
        
        <motion.img 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          src={url} 
          className="max-w-[90%] max-h-[80%] object-contain cursor-grab active:cursor-grabbing shadow-2xl rounded-2xl" 
          alt="Fullscreen" 
          style={{ touchAction: 'none' }}
          whileTap={{ scale: 1.05 }}
          referrerPolicy="no-referrer"
        />
        
        <div className="absolute bottom-10 left-0 right-0 flex justify-center">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Swipe up or down to close</p>
        </div>
      </motion.div>
    </motion.div>
  );
};

const RecentMediaPicker = ({ 
  onSelect, 
  onOpenGallery, 
  onOpenCamera,
  onClose 
}: { 
  onSelect: (media: { type: 'image' | 'video', url: string, name: string, size: string, duration?: string }) => void,
  onOpenGallery: () => void,
  onOpenCamera: () => void,
  onClose: () => void
}) => {
  const recentMedia = [
    { id: 1, type: 'image', url: 'https://picsum.photos/seed/media1/400/400', name: 'IMG_20240310_1.jpg', size: '2.4 MB' },
    { id: 2, type: 'video', url: 'https://picsum.photos/seed/media2/400/400', name: 'VID_20240310_2.mp4', size: '15.2 MB', duration: '0:15' },
    { id: 3, type: 'image', url: 'https://picsum.photos/seed/media3/400/400', name: 'IMG_20240310_3.jpg', size: '1.8 MB' },
    { id: 4, type: 'image', url: 'https://picsum.photos/seed/media4/400/400', name: 'IMG_20240310_4.jpg', size: '3.1 MB' },
    { id: 5, type: 'video', url: 'https://picsum.photos/seed/media5/400/400', name: 'VID_20240310_5.mp4', size: '8.4 MB', duration: '0:42' },
    { id: 6, type: 'image', url: 'https://picsum.photos/seed/media6/400/400', name: 'IMG_20240310_6.jpg', size: '2.1 MB' },
    { id: 7, type: 'image', url: 'https://picsum.photos/seed/media7/400/400', name: 'IMG_20240310_7.jpg', size: '4.5 MB' },
    { id: 8, type: 'video', url: 'https://picsum.photos/seed/media8/400/400', name: 'VID_20240310_8.mp4', size: '12.0 MB', duration: '1:05' },
  ];

  return (
    <motion.div 
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: 'auto', opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="bg-white border-t border-gray-100 overflow-hidden"
    >
      <div className="p-4 space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Recent Media</h4>
          <div className="flex items-center space-x-4">
            <button 
              onClick={onOpenCamera}
              className="flex items-center space-x-1.5 text-[#1E7EC8] hover:text-[#1FA4B8] transition-colors"
            >
              <Camera className="w-4 h-4" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Camera</span>
            </button>
            <button 
              onClick={onOpenGallery}
              className="flex items-center space-x-1.5 text-[#1E7EC8] hover:text-[#1FA4B8] transition-colors"
            >
              <ImageIcon className="w-4 h-4" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Gallery</span>
            </button>
          </div>
        </div>

        <div className="flex space-x-3 overflow-x-auto pb-2 no-scrollbar">
          {recentMedia.map((media, index) => (
            <motion.button
              key={media.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onSelect(media as any)}
              className="relative flex-shrink-0 w-24 h-24 rounded-2xl overflow-hidden bg-gray-100 shadow-sm group"
            >
              <img 
                src={media.url} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                alt={media.name}
                referrerPolicy="no-referrer"
              />
              {media.type === 'video' && (
                <>
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <Play className="w-6 h-6 text-white fill-white/20 backdrop-blur-sm rounded-full p-1" />
                  </div>
                  <div className="absolute bottom-1.5 right-1.5 bg-black/60 backdrop-blur-md px-1.5 py-0.5 rounded-md">
                    <span className="text-[8px] font-bold text-white">{media.duration}</span>
                  </div>
                </>
              )}
            </motion.button>
          ))}
          <button 
            onClick={onOpenGallery}
            className="flex-shrink-0 w-24 h-24 rounded-2xl border-2 border-dashed border-gray-100 flex flex-col items-center justify-center space-y-2 text-gray-300 hover:border-[#1E7EC8]/30 hover:text-[#1E7EC8] transition-all group"
          >
            <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-[#1E7EC8]/5">
              <Plus className="w-4 h-4" />
            </div>
            <span className="text-[8px] font-bold uppercase tracking-widest">View All</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const FileCard = ({ name, size, sender }: { name: string, size: string, sender: 'me' | 'other' }) => {
  return (
    <div className={cn(
      "flex items-center space-x-3 p-3 rounded-2xl border",
      sender === 'me' ? "bg-white/10 border-white/20 text-white" : "bg-gray-50 border-gray-100 text-gray-900"
    )}>
      <div className={cn(
        "w-12 h-12 rounded-xl flex items-center justify-center",
        sender === 'me' ? "bg-white/20" : "bg-orange-100 text-orange-500"
      )}>
        <FileText className="w-6 h-6" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-bold truncate">{name}</p>
        <p className={cn("text-[10px] font-bold uppercase tracking-widest", sender === 'me' ? "text-white/60" : "text-gray-400")}>{size}</p>
      </div>
      <button className={cn(
        "p-2 rounded-lg transition-colors",
        sender === 'me' ? "hover:bg-white/10" : "hover:bg-gray-100"
      )}>
        <Download className="w-4 h-4" />
      </button>
    </div>
  );
};

const UploadProgress = ({ progress, status }: { progress: number, status: UploadStatus }) => {
  return (
    <div className="absolute inset-0 bg-black/20 backdrop-blur-[2px] flex flex-col items-center justify-center space-y-2 rounded-[inherit] overflow-hidden">
      {status === 'uploading' && (
        <div className="absolute inset-0 pointer-events-none">
          <motion.div 
            animate={{ x: ['-100%', '200%'] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12"
          />
        </div>
      )}
      
      {status === 'uploading' && (
        <>
          <div className="relative w-14 h-14">
            <svg className="w-full h-full -rotate-90">
              <circle cx="28" cy="28" r="24" fill="none" stroke="currentColor" strokeWidth="4" className="text-white/20" />
              <motion.circle 
                cx="28" 
                cy="28" 
                r="24" 
                fill="none" 
                stroke="url(#progress-gradient)" 
                strokeWidth="4" 
                strokeDasharray={150.8} 
                strokeDashoffset={150.8 - (150.8 * progress) / 100}
                strokeLinecap="round"
                className="transition-all duration-300"
              />
              <defs>
                <linearGradient id="progress-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#1E7EC8" />
                  <stop offset="100%" stopColor="#16BFB3" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-white">
              {progress}%
            </div>
          </div>
          <span className="text-[10px] font-bold text-white uppercase tracking-widest animate-pulse">Uploading</span>
        </>
      )}
      {status === 'processing' && (
        <>
          <div className="relative flex items-center justify-center">
            <RefreshCw className="w-8 h-8 text-white animate-spin" />
            <motion.div 
              animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.5, 0.2] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute inset-0 bg-white blur-xl rounded-full"
            />
          </div>
          <span className="text-[10px] font-bold text-white uppercase tracking-widest">Processing</span>
        </>
      )}
      {status === 'error' && (
        <div className="flex flex-col items-center space-y-3 z-10">
          <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center shadow-lg">
            <AlertCircle className="w-6 h-6 text-white" />
          </div>
          <div className="flex flex-col space-y-2">
            <button className="px-4 py-1.5 bg-white text-gray-900 text-[10px] font-bold rounded-full shadow-md active:scale-95 transition-transform">Retry</button>
            <button className="px-4 py-1.5 bg-white/20 text-white text-[10px] font-bold rounded-full backdrop-blur-sm active:scale-95 transition-transform">Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
};

const VideoPlayer = ({ url }: { url: string }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(1);
  const [showControls, setShowControls] = useState(true);
  const [duration, setDuration] = useState('0:00');
  const [currentTime, setCurrentTime] = useState('0:00');
  const videoRef = useRef<HTMLVideoElement>(null);
  const controlsTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const formatTime = (time: number) => {
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) videoRef.current.pause();
      else videoRef.current.play();
      setIsPlaying(!isPlaying);
      resetControlsTimeout();
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const p = (videoRef.current.currentTime / videoRef.current.duration) * 100;
      setProgress(p);
      setCurrentTime(formatTime(videoRef.current.currentTime));
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(formatTime(videoRef.current.duration));
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = parseFloat(e.target.value);
    setVolume(v);
    if (videoRef.current) videoRef.current.volume = v;
  };

  const handleDoubleTap = (side: 'left' | 'right') => {
    if (videoRef.current) {
      videoRef.current.currentTime += side === 'left' ? -10 : 10;
      resetControlsTimeout();
    }
  };

  const resetControlsTimeout = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    controlsTimeoutRef.current = setTimeout(() => {
      if (isPlaying) setShowControls(false);
    }, 3000);
  };

  useEffect(() => {
    resetControlsTimeout();
    return () => {
      if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    };
  }, [isPlaying]);

  return (
    <div 
      className="relative rounded-2xl overflow-hidden bg-gray-100 group aspect-video shadow-inner"
      onMouseMove={resetControlsTimeout}
      onTouchStart={resetControlsTimeout}
    >
      <video 
        ref={videoRef}
        src={url}
        className="w-full h-full object-contain"
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onClick={togglePlay}
      />
      
      {/* Gestures */}
      <div className="absolute inset-0 flex">
        <div className="flex-1" onDoubleClick={() => handleDoubleTap('left')} />
        <div className="flex-1" onDoubleClick={() => handleDoubleTap('right')} />
      </div>

      {/* Controls Overlay */}
      <AnimatePresence>
        {showControls && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-white/20 backdrop-blur-[2px] flex flex-col justify-between p-4"
          >
            <div className="flex justify-end">
              <button className="p-2 text-gray-900/60 hover:text-gray-900"><Maximize2 className="w-5 h-5" /></button>
            </div>
            
            <div className="flex items-center justify-center">
              <button 
                onClick={togglePlay}
                className="w-14 h-14 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center text-gray-900 hover:scale-110 transition-transform shadow-xl border border-white"
              >
                {isPlaying ? <Pause className="w-7 h-7" /> : <Play className="w-7 h-7 ml-1" />}
              </button>
            </div>

            <div className="space-y-3">
              <div className="relative h-1.5 bg-gray-200 rounded-full overflow-hidden cursor-pointer">
                <div 
                  className="absolute top-0 left-0 h-full bg-gradient-to-r from-[#1E7EC8] to-[#16BFB3] transition-all duration-100" 
                  style={{ width: `${progress}%` }} 
                />
              </div>
              <div className="flex items-center justify-between text-[10px] text-gray-900 font-bold uppercase tracking-widest">
                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-2 group/volume">
                    <Volume2 className="w-4 h-4" />
                    <input 
                      type="range" 
                      min="0" 
                      max="1" 
                      step="0.1" 
                      value={volume} 
                      onChange={handleVolumeChange}
                      className="w-16 h-1 bg-gray-200 rounded-full appearance-none cursor-pointer accent-[#1E7EC8]"
                    />
                  </div>
                  <span>{currentTime} / {duration}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="bg-gray-900/10 px-2 py-0.5 rounded text-[8px]">HD</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const VoiceNote = ({ duration }: { duration: string }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  return (
    <div className="flex items-center space-x-3 py-1 min-w-[200px]">
      <button 
        onClick={() => setIsPlaying(!isPlaying)}
        className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white"
      >
        {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-1" />}
      </button>
      <div className="flex-1 flex items-center space-x-1 h-8">
        {[...Array(20)].map((_, i) => (
          <motion.div 
            key={i}
            animate={{ height: isPlaying ? [4, 16, 8, 20, 4][i % 5] : 4 }}
            transition={{ repeat: Infinity, duration: 0.5, delay: i * 0.05 }}
            className="w-1 bg-white/40 rounded-full"
          />
        ))}
      </div>
      <span className="text-[10px] text-white/80 font-bold">{duration}</span>
    </div>
  );
};

const CallInterface = ({ type, onEnd, contactName }: { type: 'voice' | 'video', onEnd: () => void, contactName: string }) => {
  return (
    <motion.div 
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      className="fixed inset-0 z-[100] bg-gradient-to-b from-[#1E7EC8] to-[#16BFB3] flex flex-col items-center justify-between py-20 text-white"
    >
      <div className="text-center space-y-4">
        <div className="w-32 h-32 rounded-full bg-white/20 p-1 mx-auto">
          <div className="w-full h-full rounded-full bg-white flex items-center justify-center text-[#1E7EC8] text-4xl font-bold">
            {contactName.substring(0, 2).toUpperCase()}
          </div>
        </div>
        <h2 className="text-2xl font-bold">{contactName}</h2>
        <p className="text-white/60 font-medium tracking-widest uppercase text-xs">Calling...</p>
      </div>

      {type === 'video' && (
        <div className="absolute inset-0 -z-10 bg-gray-800">
          <img 
            src="https://picsum.photos/seed/call/1080/1920" 
            className="w-full h-full object-cover opacity-50"
            alt="Video Preview"
          />
        </div>
      )}

      <div className="flex items-center space-x-8">
        <button className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center hover:bg-white/20 transition-colors">
          <Mic className="w-6 h-6" />
        </button>
        <button 
          onClick={onEnd}
          className="w-20 h-20 rounded-full bg-red-500 flex items-center justify-center shadow-2xl hover:scale-110 transition-transform"
        >
          <Phone className="w-8 h-8 rotate-[135deg]" />
        </button>
        <button className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center hover:bg-white/20 transition-colors">
          <Volume2 className="w-6 h-6" />
        </button>
      </div>
    </motion.div>
  );
};

const ChatPage: React.FC<ChatPageProps> = ({ onNavigate, onStartCall, onChatOpen, onOpenProfile }) => {
  const [selectedContactId, setSelectedContactId] = useState<number | null>(null);
  const [inputText, setInputText] = useState('');
  const [showMenu, setShowMenu] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showAttachmentMenu, setShowAttachmentMenu] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [activeCall, setActiveCall] = useState<'voice' | 'video' | null>(null);
  const [longPressedMessageId, setLongPressedMessageId] = useState<string | null>(null);
  const [replyingTo, setReplyingTo] = useState<Message | null>(null);
  const [selectedFile, setSelectedFile] = useState<{ type: string, url: string, name: string, size: string } | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const [showRecentMedia, setShowRecentMedia] = useState(false);
  const [fullscreenImage, setFullscreenImage] = useState<string | null>(null);
  const [showPermissionDialog, setShowPermissionDialog] = useState<'camera' | 'gallery' | 'file' | 'audio' | null>(null);
  const [permissions, setPermissions] = useState<Record<string, boolean>>({
    camera: false,
    gallery: false,
    file: false,
    audio: false
  });
  const [deniedPermissions, setDeniedPermissions] = useState<Record<string, boolean>>({
    camera: false,
    gallery: false,
    file: false,
    audio: false
  });

  const fileInputRefs = {
    camera: useRef<HTMLInputElement>(null),
    gallery: useRef<HTMLInputElement>(null),
    file: useRef<HTMLInputElement>(null),
    audio: useRef<HTMLInputElement>(null)
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>, type: string) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validation
    const maxSize = 100 * 1024 * 1024; // 100MB
    if (file.size > maxSize) {
      alert('File is too large. Max size is 100MB.');
      return;
    }

    const allowedTypes: Record<string, string[]> = {
      gallery: ['image/jpeg', 'image/png', 'image/heic', 'video/mp4', 'video/quicktime'],
      camera: ['image/jpeg', 'image/png', 'video/mp4'],
      file: ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/vnd.ms-powerpoint', 'application/vnd.openxmlformats-officedocument.presentationml.presentation', 'application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'text/plain', 'application/zip'],
      audio: ['audio/mpeg', 'audio/wav', 'audio/ogg', 'audio/aac', 'audio/mp4']
    };

    if (!allowedTypes[type]?.includes(file.type) && type !== 'file') {
      alert('Unsupported file format.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const url = event.target?.result as string;
      const fileType = file.type.startsWith('image') ? 'image' : file.type.startsWith('video') ? 'video' : file.type.startsWith('audio') ? 'audio' : 'file';
      
      setSelectedFile({
        type: fileType,
        url,
        name: file.name,
        size: (file.size / (1024 * 1024)).toFixed(1) + ' MB'
      });
      setShowPreview(true);
    };
    reader.readAsDataURL(file);
    
    // Reset input
    e.target.value = '';
  };

  const triggerAttachment = (type: 'camera' | 'gallery' | 'file' | 'audio') => {
    if (!permissions[type]) {
      setShowPermissionDialog(type);
      return;
    }
    fileInputRefs[type].current?.click();
  };

  const grantPermission = (type: 'camera' | 'gallery' | 'file' | 'audio') => {
    setPermissions(prev => ({ ...prev, [type]: true }));
    setDeniedPermissions(prev => ({ ...prev, [type]: false }));
    setShowPermissionDialog(null);
    setTimeout(() => {
      fileInputRefs[type].current?.click();
    }, 100);
  };

  const denyPermission = (type: 'camera' | 'gallery' | 'file' | 'audio') => {
    setDeniedPermissions(prev => ({ ...prev, [type]: true }));
    setShowPermissionDialog(null);
  };

  // Search States
  const [isSearchMode, setIsSearchMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<number[]>([]);
  const [currentSearchIndex, setCurrentSearchIndex] = useState(0);

  // Modal States
  const [showMuteModal, setShowMuteModal] = useState(false);
  const [showBlockModal, setShowBlockModal] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [showClearModal, setShowClearModal] = useState(false);
  const [reportStep, setReportStep] = useState(1);
  const [reportReason, setReportReason] = useState('');

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const messageRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  const [contacts, setContacts] = useState<Contact[]>([
    { 
      id: 1, 
      name: 'Alex Rivera', 
      lastMsg: 'See you there tomorrow!', 
      time: '12m', 
      unread: true, 
      avatar: 'AR',
      online: true,
      lastSeen: 'Online',
      messages: [
        { id: '1', text: "Hey! Are we still meeting tomorrow?", sender: 'other', time: '10:00 AM', status: 'seen', type: 'text' },
        { id: '2', text: "Yes, definitely. 10 AM at the studio?", sender: 'me', time: '10:05 AM', status: 'seen', type: 'text' },
        { id: '3', text: "Perfect. See you there tomorrow!", sender: 'other', time: '10:10 AM', status: 'seen', type: 'text' },
      ]
    },
    { 
      id: 2, 
      name: 'Janice Wong', 
      lastMsg: 'The presentation looks great.', 
      time: '1h', 
      unread: false, 
      avatar: 'JW',
      online: false,
      lastSeen: 'Last seen 2h ago',
      messages: [
        { id: '1', text: "Did you check the latest slides?", sender: 'me', time: 'Yesterday', status: 'seen', type: 'text' },
        { id: '2', text: "The presentation looks great.", sender: 'other', time: 'Yesterday', status: 'seen', type: 'text' },
      ]
    },
    { 
      id: 3, 
      name: 'Jordan Smith', 
      lastMsg: 'Thanks for the feedback.', 
      time: '3h', 
      unread: false, 
      avatar: 'JS',
      online: true,
      lastSeen: 'Online',
      messages: [
        { id: '1', text: "I've updated the icons based on your notes.", sender: 'other', time: '9:00 AM', status: 'seen', type: 'text' },
        { id: '2', text: "Thanks for the feedback.", sender: 'other', time: '9:01 AM', status: 'seen', type: 'text' },
      ]
    },
  ]);

  const scrollToBottom = useCallback((behavior: ScrollBehavior = 'smooth') => {
    messagesEndRef.current?.scrollIntoView({ behavior });
  }, []);

  useEffect(() => {
    if (selectedContactId) {
      scrollToBottom('auto');
    }
  }, [selectedContactId, scrollToBottom]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSendMessage = (type: MessageType = 'text', mediaUrl?: string, fileData?: { name: string, size: string }, caption?: string) => {
    if (type === 'text' && !inputText.trim()) return;
    if (selectedContactId === null) return;

    const messageId = Date.now().toString();
    const newMessage: Message = {
      id: messageId,
      text: type === 'text' ? inputText : caption,
      mediaUrl,
      fileName: fileData?.name,
      fileSize: fileData?.size,
      type,
      sender: 'me',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'sending',
      uploadStatus: type !== 'text' && type !== 'emoji' ? 'uploading' : undefined,
      uploadProgress: type !== 'text' && type !== 'emoji' ? 0 : undefined,
      replyTo: replyingTo?.id
    };

    setContacts(prev => prev.map(c => {
      if (c.id === selectedContactId) {
        return {
          ...c,
          messages: [...c.messages, newMessage],
          lastMsg: type === 'text' ? inputText : `Sent a ${type}`,
          time: 'Just now'
        };
      }
      return c;
    }));

    setInputText('');
    setReplyingTo(null);
    setShowEmojiPicker(false);
    setShowAttachmentMenu(false);
    setShowPreview(false);
    setSelectedFile(null);

    // Simulate Upload Progress if it's a file/media
    if (type !== 'text') {
      let progress = 0;
      const interval = setInterval(() => {
        progress += Math.floor(Math.random() * 15) + 5;
        if (progress >= 100) {
          progress = 100;
          clearInterval(interval);
          
          // Transition to Processing
          setContacts(prev => prev.map(c => ({
            ...c,
            messages: c.messages.map(m => m.id === messageId ? { ...m, uploadStatus: 'processing' } : m)
          })));

          // Transition to Sent after processing
          setTimeout(() => {
            setContacts(prev => prev.map(c => ({
              ...c,
              messages: c.messages.map(m => m.id === messageId ? { ...m, uploadStatus: 'sent', status: 'sent' } : m)
            })));

            // Simulate delivery
            setTimeout(() => {
              setContacts(prev => prev.map(c => ({
                ...c,
                messages: c.messages.map(m => m.id === messageId ? { ...m, status: 'delivered' } : m)
              })));
            }, 1000);

            // Simulate seen
            setTimeout(() => {
              setContacts(prev => prev.map(c => ({
                ...c,
                messages: c.messages.map(m => m.id === messageId ? { ...m, status: 'seen' } : m)
              })));
            }, 2000);
          }, 1500);
        }

        setContacts(prev => prev.map(c => ({
          ...c,
          messages: c.messages.map(m => m.id === messageId ? { ...m, uploadProgress: progress } : m)
        })));
      }, 300);
    } else {
      // Normal text message flow
      setTimeout(() => {
        setContacts(prev => prev.map(c => ({
          ...c,
          messages: c.messages.map(m => m.id === messageId ? { ...m, status: 'delivered' } : m)
        })));
      }, 1000);

      setTimeout(() => {
        setContacts(prev => prev.map(c => ({
          ...c,
          messages: c.messages.map(m => m.id === messageId ? { ...m, status: 'seen' } : m)
        })));
      }, 2000);
    }

    // Simulate reply (only for text or after upload finished)
    if (type === 'text') {
      setTimeout(() => {
        setIsTyping(true);
        scrollToBottom();
        setTimeout(() => {
          setIsTyping(false);
          const reply: Message = {
            id: (Date.now() + 1).toString(),
            text: "That sounds great! Let's do it.",
            type: 'text',
            sender: 'other',
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            status: 'seen'
          };
          setContacts(prev => prev.map(c => {
            if (c.id === selectedContactId) {
              return {
                ...c,
                messages: [...c.messages, reply],
                lastMsg: reply.text!,
                time: 'Just now'
              };
            }
            return c;
          }));
          scrollToBottom();
        }, 2000);
      }, 3000);
    }
  };

  const selectedContact = contacts.find(c => c.id === selectedContactId);

  // --- Search Logic ---
  useEffect(() => {
    if (isSearchMode && searchQuery.trim() && selectedContact) {
      const results = selectedContact.messages
        .map((m, i) => (m.text?.toLowerCase().includes(searchQuery.toLowerCase()) ? i : -1))
        .filter(i => i !== -1);
      setSearchResults(results);
      setCurrentSearchIndex(0);
      if (results.length > 0) {
        const msgId = selectedContact.messages[results[0]].id;
        messageRefs.current[msgId]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    } else {
      setSearchResults([]);
    }
  }, [searchQuery, isSearchMode, selectedContact]);

  const navigateSearch = (dir: 'up' | 'down') => {
    if (searchResults.length === 0 || !selectedContact) return;
    let nextIndex = dir === 'up' ? currentSearchIndex - 1 : currentSearchIndex + 1;
    if (nextIndex < 0) nextIndex = searchResults.length - 1;
    if (nextIndex >= searchResults.length) nextIndex = 0;
    setCurrentSearchIndex(nextIndex);
    const msgId = selectedContact.messages[searchResults[nextIndex]].id;
    messageRefs.current[msgId]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleLongPress = (id: string) => {
    setLongPressedMessageId(id);
  };

  const handleReaction = (emoji: string) => {
    if (!longPressedMessageId) return;
    setContacts(prev => prev.map(c => {
      if (c.id === selectedContactId) {
        return {
          ...c,
          messages: c.messages.map(m => {
            if (m.id === longPressedMessageId) {
              const reactions = m.reactions || [];
              return { ...m, reactions: [...reactions, emoji] };
            }
            return m;
          })
        };
      }
      return c;
    }));
    setLongPressedMessageId(null);
  };

  // --- Modal Actions ---
  const handleMute = (duration: string) => {
    setContacts(prev => prev.map(c => c.id === selectedContactId ? { ...c, isMuted: true } : c));
    setShowMuteModal(false);
  };

  const handleBlock = () => {
    setContacts(prev => prev.map(c => c.id === selectedContactId ? { ...c, isBlocked: true } : c));
    setShowBlockModal(false);
  };

  const handleUnblock = () => {
    setContacts(prev => prev.map(c => c.id === selectedContactId ? { ...c, isBlocked: false } : c));
  };

  const handleClearChat = () => {
    setContacts(prev => prev.map(c => c.id === selectedContactId ? { ...c, messages: [] } : c));
    setShowClearModal(false);
  };

  const handleReport = () => {
    if (reportStep === 1) setReportStep(2);
    else {
      // Submit report logic
      setReportStep(3);
      setTimeout(() => {
        setShowReportModal(false);
        setReportStep(1);
      }, 2000);
    }
  };

  if (selectedContactId && selectedContact) {
    return (
      <div className="flex flex-col h-full bg-[#F9FAFB] relative overflow-hidden">
        {/* Hidden File Inputs */}
        <input type="file" ref={fileInputRefs.camera} accept="image/*,video/*" capture="environment" className="hidden" onChange={(e) => handleFileSelect(e, 'camera')} />
        <input type="file" ref={fileInputRefs.gallery} accept="image/*,video/*" className="hidden" onChange={(e) => handleFileSelect(e, 'gallery')} />
        <input type="file" ref={fileInputRefs.file} accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.txt,.zip" className="hidden" onChange={(e) => handleFileSelect(e, 'file')} />
        <input type="file" ref={fileInputRefs.audio} accept="audio/*" className="hidden" onChange={(e) => handleFileSelect(e, 'audio')} />

        <AnimatePresence>
          {/* Old CallInterface removed */}
        </AnimatePresence>

        {/* Chat Header */}
        <header className="h-16 px-4 flex items-center justify-between bg-white border-b border-gray-100 sticky top-0 z-40 shadow-sm">
          <AnimatePresence mode="wait">
            {isSearchMode ? (
              <motion.div 
                key="search-bar"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="flex-1 flex items-center space-x-2"
              >
                <button onClick={() => setIsSearchMode(false)} className="p-2 text-gray-400"><X className="w-5 h-5" /></button>
                <div className="flex-1 relative">
                  <input 
                    autoFocus
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search in chat..."
                    className="w-full bg-gray-50 border-none rounded-full px-4 py-2 text-sm focus:ring-2 focus:ring-[#1E7EC8]/20"
                  />
                  {searchResults.length > 0 && (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center space-x-2 text-[10px] font-bold text-gray-400">
                      <span>{currentSearchIndex + 1}/{searchResults.length}</span>
                      <div className="flex flex-col -space-y-1">
                        <button onClick={() => navigateSearch('up')} className="hover:text-[#1E7EC8]"><Plus className="w-3 h-3 rotate-180" /></button>
                        <button onClick={() => navigateSearch('down')} className="hover:text-[#1E7EC8]"><Plus className="w-3 h-3" /></button>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key="header-content"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex items-center space-x-3 flex-1"
              >
                <button 
                  onClick={() => setSelectedContactId(null)}
                  className="p-2 -ml-2 text-gray-400 hover:text-gray-600 active:scale-90 transition-all"
                >
                  <ArrowLeft className="w-6 h-6" />
                </button>
                <div 
                  className="flex items-center space-x-3 cursor-pointer"
                  onClick={() => onOpenProfile?.({
                    id: selectedContact.id.toString(),
                    name: selectedContact.name,
                    username: selectedContact.name.toLowerCase().replace(' ', ''),
                    bio: 'Digital artist and minimalist explorer. Always in sync with the latest trends.',
                    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${selectedContact.name}`,
                    cover: `https://picsum.photos/seed/${selectedContact.name}cover/800/400`,
                    isVerified: true,
                    stats: { posts: 84, followers: 920, following: 310 }
                  }, selectedContact.name === 'Alex Rivera' ? 'FRIEND' : 'PUBLIC')}
                >
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#1E7EC8] to-[#16BFB3] p-[2px]">
                      <div className="w-full h-full rounded-full bg-white flex items-center justify-center font-bold text-[#1E7EC8] text-sm">
                        {selectedContact.avatar}
                      </div>
                    </div>
                    {selectedContact.online && (
                      <motion.div 
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"
                      />
                    )}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-900 leading-none flex items-center space-x-2">
                      <span>{selectedContact.name}</span>
                      {selectedContact.isMuted && <BellOff className="w-3 h-3 text-gray-400" />}
                    </h3>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">
                      {isTyping ? (
                        <span className="text-[#16BFB3] animate-pulse">Typing...</span>
                      ) : (
                        selectedContact.lastSeen
                      )}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {!isSearchMode && (
            <div className="flex items-center space-x-1 relative">
              <button 
                onClick={() => onStartCall(false, [{
                  id: selectedContact.id.toString(),
                  name: selectedContact.name,
                  username: '@' + selectedContact.name.toLowerCase().replace(' ', ''),
                  avatar: selectedContact.avatar,
                  isMuted: false,
                  isSpeaking: false
                }])}
                className="p-2 text-gray-400 hover:text-[#1E7EC8] active:scale-90 transition-all"
              >
                <Phone className="w-5 h-5" />
              </button>
              <button 
                onClick={() => onStartCall(false, [{
                  id: selectedContact.id.toString(),
                  name: selectedContact.name,
                  username: '@' + selectedContact.name.toLowerCase().replace(' ', ''),
                  avatar: selectedContact.avatar,
                  isMuted: false,
                  isSpeaking: false
                }])}
                className="p-2 text-gray-400 hover:text-[#1E7EC8] active:scale-90 transition-all"
              >
                <Video className="w-5 h-5" />
              </button>
              <button 
                onClick={() => setShowMenu(!showMenu)}
                className="p-2 text-gray-400 hover:text-[#1E7EC8] active:scale-90 transition-all"
              >
                <MoreVertical className="w-5 h-5" />
              </button>

              <AnimatePresence>
                {showMenu && (
                  <>
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onClick={() => setShowMenu(false)}
                      className="fixed inset-0 bg-black/5 backdrop-blur-[2px] z-40"
                    />
                    <motion.div 
                      ref={menuRef}
                      drag="y"
                      dragConstraints={{ top: 0, bottom: 0 }}
                      onDragEnd={(_, info) => {
                        if (info.offset.y > 50) setShowMenu(false);
                      }}
                      initial={{ opacity: 0, y: -10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.95 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className="absolute right-0 top-12 w-64 bg-white rounded-2xl shadow-2xl border border-gray-100 py-2 z-50 overflow-hidden"
                    >
                      {[
                        { icon: User, label: 'View Profile', action: () => onOpenProfile?.({
                          id: selectedContact.id.toString(),
                          name: selectedContact.name,
                          username: selectedContact.name.toLowerCase().replace(' ', ''),
                          bio: 'Digital artist and minimalist explorer. Always in sync with the latest trends.',
                          avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${selectedContact.name}`,
                          cover: `https://picsum.photos/seed/${selectedContact.name}cover/800/400`,
                          isVerified: true,
                          stats: { posts: 84, followers: 920, following: 310 }
                        }, selectedContact.name === 'Alex Rivera' ? 'FRIEND' : 'PUBLIC') },
                        { icon: Users, label: 'Start Group Call', action: () => onStartCall(true, [
                          {
                            id: selectedContact.id.toString(),
                            name: selectedContact.name,
                            username: '@' + selectedContact.name.toLowerCase().replace(' ', ''),
                            avatar: selectedContact.avatar,
                            isMuted: false,
                            isSpeaking: false
                          },
                          {
                            id: '99',
                            name: 'Syncvel Assistant',
                            username: '@syncvel',
                            avatar: 'https://picsum.photos/seed/syncvel/200',
                            isMuted: false,
                            isSpeaking: true
                          }
                        ]) },
                        { icon: Search, label: 'Search in Chat', action: () => setIsSearchMode(true) },
                        { icon: BellOff, label: selectedContact.isMuted ? 'Unmute Notifications' : 'Mute Notifications', action: () => setShowMuteModal(true) },
                        { icon: Shield, label: selectedContact.isBlocked ? 'Unblock User' : 'Block User', action: () => setShowBlockModal(true) },
                        { icon: AlertCircle, label: 'Report User', action: () => setShowReportModal(true) },
                        { icon: Trash2, label: 'Clear Chat', color: 'text-red-500', action: () => setShowClearModal(true) },
                      ].map((item, i) => (
                        <button 
                          key={i}
                          onClick={() => { item.action?.(); setShowMenu(false); }}
                          className={cn(
                            "w-full px-4 py-3.5 text-left text-sm font-bold flex items-center space-x-3 hover:bg-gray-50 active:bg-gray-100 transition-colors group",
                            item.color || "text-gray-700"
                          )}
                        >
                          <item.icon className="w-4 h-4 group-hover:scale-110 transition-transform" />
                          <span>{item.label}</span>
                        </button>
                      ))}
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          )}
        </header>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6 scroll-smooth">
          {selectedContact.messages.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-4">
              <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center">
                <MessageSquare className="w-10 h-10 text-gray-200" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-gray-900">No messages yet</h4>
                <p className="text-sm text-gray-400">Start a conversation with {selectedContact.name}</p>
              </div>
            </div>
          )}
          {selectedContact.messages.map((msg, i) => (
            <motion.div 
              key={msg.id} 
              ref={el => messageRefs.current[msg.id] = el}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className={cn(
                "flex flex-col",
                msg.sender === 'me' ? 'items-end' : 'items-start'
              )}
              onContextMenu={(e) => { e.preventDefault(); handleLongPress(msg.id); }}
              onDoubleClick={() => setReplyingTo(msg)}
            >
              {/* Reply Preview */}
              {msg.replyTo && (
                <div className="mb-1 max-w-[70%] opacity-50 text-[10px] font-bold uppercase tracking-widest px-2">
                  Replied to a message
                </div>
              )}

              <div className="relative group max-w-[85%] sm:max-w-[75%]">
                {/* Reactions Panel */}
                <AnimatePresence>
                  {longPressedMessageId === msg.id && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10, scale: 0.8 }}
                      animate={{ opacity: 1, y: -45, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.8 }}
                      className="absolute -top-10 left-0 right-0 flex justify-center space-x-1 bg-white rounded-full shadow-xl border border-gray-100 p-1.5 z-30"
                    >
                      {['❤️', '👍', '😂', '😮', '😢', '🔥'].map(emoji => (
                        <button 
                          key={emoji}
                          onClick={() => handleReaction(emoji)}
                          className="text-xl hover:scale-125 transition-transform"
                        >
                          {emoji}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className={cn(
                  "relative px-4 py-3 rounded-[24px] text-sm font-medium shadow-sm transition-all active:scale-[0.98]",
                  msg.sender === 'me' 
                    ? 'bg-gradient-to-r from-[#1E7EC8] to-[#1FA4B8] text-white rounded-tr-none' 
                    : 'bg-white text-gray-800 border border-gray-100 rounded-tl-none',
                  isSearchMode && searchQuery && msg.text?.toLowerCase().includes(searchQuery.toLowerCase()) && "ring-4 ring-yellow-400/30 bg-yellow-50"
                )}>
                  {msg.type === 'image' && (
                    <div className="relative mb-2">
                      <img 
                        src={msg.mediaUrl} 
                        className="rounded-xl w-full max-w-xs cursor-pointer hover:opacity-90 transition-opacity" 
                        alt="Media" 
                        onClick={() => setFullscreenImage(msg.mediaUrl!)}
                        referrerPolicy="no-referrer"
                      />
                      {msg.uploadStatus && msg.uploadStatus !== 'sent' && (
                        <UploadProgress progress={msg.uploadProgress || 0} status={msg.uploadStatus} />
                      )}
                    </div>
                  )}
                  {msg.type === 'video' && (
                    <div className="relative mb-2">
                      <VideoPlayer url={msg.mediaUrl!} />
                      {msg.uploadStatus && msg.uploadStatus !== 'sent' && (
                        <UploadProgress progress={msg.uploadProgress || 0} status={msg.uploadStatus} />
                      )}
                    </div>
                  )}
                  {msg.type === 'file' && (
                    <div className="relative mb-2">
                      <FileCard name={msg.fileName || 'Document'} size={msg.fileSize || '0 KB'} sender={msg.sender} />
                      {msg.uploadStatus && msg.uploadStatus !== 'sent' && (
                        <UploadProgress progress={msg.uploadProgress || 0} status={msg.uploadStatus} />
                      )}
                    </div>
                  )}
                  {(msg.type === 'voice' || msg.type === 'audio') && (
                    <div className="relative mb-2">
                      <VoiceNote duration={msg.duration || '0:12'} />
                      {msg.uploadStatus && msg.uploadStatus !== 'sent' && (
                        <UploadProgress progress={msg.uploadProgress || 0} status={msg.uploadStatus} />
                      )}
                    </div>
                  )}
                  
                  {msg.text && (
                    <p className="leading-relaxed">
                      {isSearchMode && searchQuery && msg.text?.toLowerCase().includes(searchQuery.toLowerCase()) ? (
                        msg.text.split(new RegExp(`(${searchQuery})`, 'gi')).map((part, idx) => 
                          part.toLowerCase() === searchQuery.toLowerCase() 
                            ? <mark key={idx} className="bg-yellow-200 text-gray-900 rounded-sm px-0.5">{part}</mark>
                            : part
                        )
                      ) : msg.text}
                    </p>
                  )}
                  
                  {/* Reactions Display */}
                  {msg.reactions && msg.reactions.length > 0 && (
                    <div className="absolute -bottom-3 right-2 flex -space-x-1">
                      {msg.reactions.map((r, idx) => (
                        <div key={idx} className="bg-white rounded-full shadow-sm border border-gray-100 px-1 text-[10px]">
                          {r}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className={cn(
                  "flex items-center mt-1.5 space-x-1.5",
                  msg.sender === 'me' ? 'justify-end' : 'justify-start'
                )}>
                  <span className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">{msg.time}</span>
                  {msg.sender === 'me' && (
                    <div className="flex items-center">
                      {msg.status === 'sending' && <div className="w-3 h-3 border-2 border-gray-300 border-t-transparent rounded-full animate-spin" />}
                      {msg.status === 'sent' && <Check className="w-3 h-3 text-gray-300" />}
                      {msg.status === 'delivered' && <CheckCheck className="w-3 h-3 text-gray-300" />}
                      {msg.status === 'seen' && <CheckCheck className="w-3 h-3 text-[#16BFB3]" />}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
          
          {isTyping && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center space-x-2 bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full w-fit border border-gray-100"
            >
              <div className="flex space-x-1">
                {[0, 1, 2].map(i => (
                  <motion.div 
                    key={i}
                    animate={{ y: [0, -4, 0] }}
                    transition={{ repeat: Infinity, duration: 0.6, delay: i * 0.1 }}
                    className="w-1.5 h-1.5 bg-[#16BFB3] rounded-full"
                  />
                ))}
              </div>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Alex is typing</span>
            </motion.div>
          )}
          <div ref={messagesEndRef} className="h-4" />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white border-t border-gray-100 pb-10 z-40 relative">
          {selectedContact.isBlocked ? (
            <div className="flex flex-col items-center space-y-3 py-2">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">You blocked this user</p>
              <button 
                onClick={handleUnblock}
                className="px-6 py-2 bg-gray-100 hover:bg-gray-200 text-gray-900 text-sm font-bold rounded-full transition-colors"
              >
                Unblock
              </button>
            </div>
          ) : (
            <>
              <AnimatePresence>
                {replyingTo && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className="mb-3 bg-gray-50 rounded-2xl p-3 border-l-4 border-[#1E7EC8] flex items-center justify-between"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] font-bold text-[#1E7EC8] uppercase tracking-widest">Replying to {replyingTo.sender === 'me' ? 'yourself' : selectedContact.name}</p>
                  <p className="text-xs text-gray-500 truncate">{replyingTo.text || `Sent a ${replyingTo.type}`}</p>
                </div>
                <button onClick={() => setReplyingTo(null)} className="p-1 text-gray-400"><X className="w-4 h-4" /></button>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {showRecentMedia && (
              <div className="absolute bottom-full left-0 right-0 z-50 shadow-[0_-8px_30px_rgba(0,0,0,0.08)]">
                <RecentMediaPicker 
                  onSelect={(media) => {
                    setSelectedFile(media);
                    setShowPreview(true);
                    setShowRecentMedia(false);
                  }}
                  onOpenGallery={() => {
                    triggerAttachment('gallery');
                    setShowRecentMedia(false);
                  }}
                  onOpenCamera={() => {
                    triggerAttachment('camera');
                    setShowRecentMedia(false);
                  }}
                  onClose={() => setShowRecentMedia(false)}
                />
              </div>
            )}
          </AnimatePresence>

          <div className="flex items-end space-x-2 w-full">
            <div className="flex-1 min-w-0 bg-gray-50 rounded-[28px] border border-gray-100 p-1.5 flex items-end shadow-inner transition-all focus-within:ring-2 focus-within:ring-[#1E7EC8]/10 focus-within:bg-white">
              <div className="relative shrink-0">
                <button 
                  onClick={() => { setShowEmojiPicker(!showEmojiPicker); setShowAttachmentMenu(false); setShowRecentMedia(false); }}
                  className={cn("p-2 transition-colors", showEmojiPicker ? "text-[#1E7EC8]" : "text-gray-400 hover:text-[#1FA4B8]")}
                >
                  <Smile className="w-6 h-6" />
                </button>
                <AnimatePresence>
                  {showEmojiPicker && <EmojiPicker onSelect={(e) => setInputText(prev => prev + e)} />}
                </AnimatePresence>
              </div>

              <textarea 
                ref={inputRef}
                rows={1}
                value={inputText}
                onChange={(e) => {
                  setInputText(e.target.value);
                  e.target.style.height = 'auto';
                  e.target.style.height = `${e.target.scrollHeight}px`;
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage();
                  }
                }}
                placeholder="Type a message..."
                className="flex-1 min-w-0 bg-transparent border-none focus:ring-0 py-2.5 text-sm font-medium resize-none max-h-32 placeholder:text-gray-300"
              />

              <div className="flex items-center shrink-0">
                <button 
                  onClick={() => { setShowAttachmentMenu(!showAttachmentMenu); setShowEmojiPicker(false); setShowRecentMedia(false); }}
                  className={cn("p-2 transition-colors", showAttachmentMenu ? "text-[#1E7EC8]" : "text-gray-400 hover:text-[#1FA4B8]")}
                >
                  <Paperclip className="w-6 h-6" />
                </button>
                <button 
                  onClick={() => { setShowRecentMedia(!showRecentMedia); setShowEmojiPicker(false); setShowAttachmentMenu(false); }}
                  className={cn("p-2 transition-colors", showRecentMedia ? "text-[#1E7EC8]" : "text-gray-400 hover:text-[#1FA4B8]")}
                >
                  <ImageIcon className="w-6 h-6" />
                </button>
              </div>
            </div>

            <motion.button 
              whileTap={{ scale: 0.9 }}
              onMouseDown={() => !inputText.trim() && setIsRecording(true)}
              onMouseUp={() => {
                if (isRecording) {
                  setIsRecording(false);
                  handleSendMessage('voice');
                }
              }}
              onClick={() => inputText.trim() && handleSendMessage()}
              className={cn(
                "w-[52px] h-[52px] shrink-0 mb-[1px] rounded-full flex items-center justify-center transition-all duration-300 shadow-lg",
                inputText.trim() || isRecording
                  ? 'bg-gradient-to-r from-[#1E7EC8] to-[#16BFB3] text-white' 
                  : 'bg-gray-100 text-gray-400'
              )}
            >
              {inputText.trim() ? (
                <Send className="w-5 h-5 ml-1" />
              ) : (
                <div className="relative">
                  <Mic className={cn("w-6 h-6", isRecording && "animate-pulse")} />
                  {isRecording && (
                    <motion.div 
                      initial={{ scale: 0 }}
                      animate={{ scale: [1, 1.5, 1] }}
                      transition={{ repeat: Infinity, duration: 1 }}
                      className="absolute inset-0 bg-white/30 rounded-full -z-10"
                    />
                  )}
                </div>
              )}
            </motion.button>
          </div>
          
          {isRecording && (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="absolute bottom-24 left-1/2 -translate-x-1/2 bg-black/80 backdrop-blur-md text-white px-6 py-3 rounded-full flex items-center space-x-4 z-50 shadow-2xl"
            >
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-ping" />
                <span className="text-xs font-bold tracking-widest uppercase">Recording 0:04</span>
              </div>
              <div className="h-4 w-px bg-white/20" />
              <span className="text-[10px] font-bold text-white/60 uppercase tracking-tighter">Slide to cancel</span>
            </motion.div>
          )}
            </>
          )}
        </div>

        {/* Modals */}
        <AnimatePresence>
          {showPreview && selectedFile && (
            <MediaPreview 
              file={selectedFile}
              onCancel={() => setShowPreview(false)}
              onSend={(caption) => {
                handleSendMessage(
                  selectedFile.type as MessageType, 
                  selectedFile.url, 
                  { name: selectedFile.name, size: selectedFile.size },
                  caption
                );
              }}
            />
          )}

          {fullscreenImage && (
            <FullscreenViewer 
              url={fullscreenImage}
              onClose={() => setFullscreenImage(null)}
            />
          )}

          {showAttachmentMenu && (
            <AttachmentMenu 
              onClose={() => setShowAttachmentMenu(false)}
              onSelect={(type) => {
                setShowAttachmentMenu(false);
                triggerAttachment(type as any);
              }} 
            />
          )}

          {showPermissionDialog && (
            <PermissionDialog 
              type={showPermissionDialog}
              isDenied={deniedPermissions[showPermissionDialog]}
              onGrant={() => grantPermission(showPermissionDialog)}
              onClose={() => showPermissionDialog && denyPermission(showPermissionDialog)}
              onOpenSettings={() => {
                alert('Opening device settings...');
                setShowPermissionDialog(null);
              }}
            />
          )}
          {/* Mute Modal */}
          {showMuteModal && (
            <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-4">
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowMuteModal(false)} className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
              <motion.div initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} className="relative w-full max-w-sm bg-white rounded-t-3xl sm:rounded-3xl p-6 space-y-6">
                <div className="text-center">
                  <h3 className="text-lg font-bold text-gray-900">Mute Notifications</h3>
                  <p className="text-sm text-gray-500">Choose how long to mute this chat</p>
                </div>
                <div className="grid grid-cols-1 gap-2">
                  {['1 Hour', '8 Hours', '24 Hours', 'Until Turned Off'].map(d => (
                    <button key={d} onClick={() => handleMute(d)} className="w-full py-4 text-sm font-bold text-gray-700 hover:bg-gray-50 rounded-2xl transition-colors border border-gray-100">{d}</button>
                  ))}
                </div>
                <button onClick={() => setShowMuteModal(false)} className="w-full py-4 text-sm font-bold text-gray-400">Cancel</button>
              </motion.div>
            </div>
          )}

          {/* Block Modal */}
          {showBlockModal && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowBlockModal(false)} className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
              <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="relative w-full max-w-xs bg-white rounded-3xl p-6 text-center space-y-4">
                <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto">
                  <Shield className="w-8 h-8 text-red-500" />
                </div>
                <h3 className="text-lg font-bold text-gray-900">Block {selectedContact.name}?</h3>
                <p className="text-sm text-gray-500">You will no longer receive messages from this user.</p>
                <div className="flex flex-col space-y-2">
                  <button onClick={handleBlock} className="w-full py-3 bg-red-500 text-white text-sm font-bold rounded-2xl shadow-lg shadow-red-200">Block User</button>
                  <button onClick={() => setShowBlockModal(false)} className="w-full py-3 text-sm font-bold text-gray-400">Cancel</button>
                </div>
              </motion.div>
            </div>
          )}

          {/* Report Modal */}
          {showReportModal && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowReportModal(false)} className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
              <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="relative w-full max-w-sm bg-white rounded-3xl p-6 space-y-6">
                <div className="text-center">
                  <h3 className="text-lg font-bold text-gray-900">Report User</h3>
                  <p className="text-sm text-gray-500">Step {reportStep} of 2</p>
                </div>
                {reportStep === 1 && (
                  <div className="space-y-2">
                    {['Spam', 'Harassment', 'Fake account', 'Inappropriate content', 'Other'].map(r => (
                      <button key={r} onClick={() => { setReportReason(r); handleReport(); }} className="w-full py-3.5 px-4 text-left text-sm font-bold text-gray-700 hover:bg-gray-50 rounded-2xl border border-gray-100 flex justify-between items-center">
                        <span>{r}</span>
                        <Plus className="w-4 h-4 text-gray-300" />
                      </button>
                    ))}
                  </div>
                )}
                {reportStep === 2 && (
                  <div className="space-y-4">
                    <textarea placeholder="Optional description..." className="w-full h-32 bg-gray-50 border-none rounded-2xl p-4 text-sm focus:ring-2 focus:ring-[#1E7EC8]/20" />
                    <button onClick={handleReport} className="w-full py-4 bg-[#1E7EC8] text-white text-sm font-bold rounded-2xl shadow-lg shadow-blue-100">Submit Report</button>
                  </div>
                )}
                {reportStep === 3 && (
                  <div className="text-center py-8 space-y-4">
                    <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto text-green-500">
                      <CheckCheck className="w-8 h-8" />
                    </div>
                    <p className="text-sm font-bold text-gray-900">Report Submitted</p>
                  </div>
                )}
                <button onClick={() => setShowReportModal(false)} className="w-full text-sm font-bold text-gray-400">Cancel</button>
              </motion.div>
            </div>
          )}

          {/* Clear Modal */}
          {showClearModal && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowClearModal(false)} className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
              <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="relative w-full max-w-xs bg-white rounded-3xl p-6 text-center space-y-4">
                <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto">
                  <Trash2 className="w-8 h-8 text-red-500 animate-bounce" />
                </div>
                <h3 className="text-lg font-bold text-gray-900">Clear Chat?</h3>
                <p className="text-sm text-gray-500">This will remove all messages locally. This action cannot be undone.</p>
                <div className="flex flex-col space-y-2">
                  <button onClick={handleClearChat} className="w-full py-3 bg-red-500 text-white text-sm font-bold rounded-2xl shadow-lg shadow-red-200">Clear Chat</button>
                  <button onClick={() => setShowClearModal(false)} className="w-full py-3 text-sm font-bold text-gray-400">Cancel</button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-white animate-in fade-in duration-500">
      <div className="p-4 bg-[#F8FAFB] space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">Messages</h2>
          <button className="p-2 text-[#1E7EC8] hover:bg-[#1E7EC8]/5 rounded-lg transition-all active:scale-95">
            <Plus className="w-5 h-5" />
          </button>
        </div>
        <div className="relative">
          <input 
            type="text" 
            placeholder="Search conversations..." 
            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 pl-10 text-sm focus:outline-none focus:ring-2 focus:ring-[#1E7EC8]/20 transition-all shadow-sm"
          />
          <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-gray-400" />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto divide-y divide-gray-50">
        {contacts.map((c) => (
          <motion.div 
            key={c.id} 
            whileTap={{ scale: 0.98 }}
            onClick={() => setSelectedContactId(c.id)}
            className="flex items-center p-4 hover:bg-gray-50 active:bg-gray-100 transition-colors cursor-pointer group"
          >
            <div 
              className="relative"
              onClick={(e) => {
                e.stopPropagation();
                onOpenProfile?.({
                  id: c.id.toString(),
                  name: c.name,
                  username: c.name.toLowerCase().replace(' ', ''),
                  bio: 'Digital artist and minimalist explorer. Always in sync with the latest trends.',
                  avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${c.name}`,
                  cover: `https://picsum.photos/seed/${c.name}cover/800/400`,
                  isVerified: true,
                  stats: { posts: 84, followers: 920, following: 310 }
                }, c.name === 'Alex Rivera' ? 'FRIEND' : 'PUBLIC');
              }}
            >
              <div className="w-14 h-14 rounded-full bg-gray-100 border border-gray-200 flex-shrink-0 flex items-center justify-center font-bold text-gray-400 group-hover:scale-105 transition-transform overflow-hidden">
                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${c.name}`} alt={c.name} />
              </div>
              {c.unread && (
                <div className="absolute top-0 right-0 w-4 h-4 bg-[#16BFB3] border-2 border-white rounded-full shadow-sm"></div>
              )}
              {c.online && (
                <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full shadow-sm"></div>
              )}
            </div>
            
            <div className="ml-4 flex-1 min-w-0">
              <div className="flex justify-between items-baseline mb-1">
                <div className="flex items-center space-x-2 min-w-0">
                  <h4 className="text-sm font-bold text-gray-900 truncate">{c.name}</h4>
                  {c.isMuted && <BellOff className="w-3 h-3 text-gray-400 flex-shrink-0" />}
                </div>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">{c.time}</span>
              </div>
              <p className={cn(
                "text-sm truncate leading-tight",
                c.unread ? 'text-gray-900 font-bold' : 'text-gray-500 font-medium'
              )}>
                {c.lastMsg}
              </p>
            </div>
          </motion.div>
        ))}
        {/* Bottom Spacer for Scroll Clearance */}
        <div className="h-24" />
      </div>
      
      <motion.button 
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-24 right-6 w-14 h-14 bg-gradient-to-r from-[#1E7EC8] to-[#1FA4B8] rounded-full shadow-2xl flex items-center justify-center text-white z-50"
      >
        <Plus className="w-6 h-6" />
      </motion.button>
    </div>
  );
};

export default ChatPage;
