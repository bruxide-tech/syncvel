import React, { useState, useEffect, useRef } from 'react';
import { 
  MapPin, Link as LinkIcon, Briefcase, CheckCircle, 
  Edit3, Share2, Globe, Lock, 
  Users, Grid, MessageSquare, 
  Heart, Image as ImageIcon, MoreHorizontal,
  LogOut, Camera, Bookmark, X, Check, Trash2, Upload,
  Plus, Minus
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Cropper from 'react-easy-crop';
import getCroppedImg from '../src/utils/cropImage';
import CommentsPanel from '../components/CommentsPanel';
import { InteractionSheet } from '../components/InteractionSheet';

interface Post {
  id: number;
  user: string;
  handle: string;
  content: string;
  time: string;
  likes: number;
  comments: number;
  avatar: string;
  type: 'text' | 'image' | 'video';
  mediaUrl?: string;
}

interface ProfilePageProps {
  onLogout: () => void;
  onOpenProfile?: (user: any, relationship: any) => void;
  onNavigate?: (view: any) => void;
}

type ProfileTab = 'Posts' | 'Media' | 'Saved';

const ProfilePage: React.FC<ProfilePageProps> = ({ onLogout, onOpenProfile, onNavigate }) => {
  const [activeTab, setActiveTab] = useState<ProfileTab>('Posts');
  const [isLoading, setIsLoading] = useState(true);
  const [showToast, setShowToast] = useState<string | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [showPhotoOptions, setShowPhotoOptions] = useState<'avatar' | 'cover' | null>(null);
  const [activeSheet, setActiveSheet] = useState<{ type: 'comments' | 'share', postId: number } | null>(null);

  // Cropping State
  const [imageToCrop, setImageToCrop] = useState<string | null>(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<any>(null);
  const [isCropping, setIsCropping] = useState(false);

  // Profile State
  const [profile, setProfile] = useState({
    name: 'John Doe',
    handle: 'johndoe',
    bio: 'Digital architect crafting serene experiences at Syncvel. Minimalist by nature, storyteller by design. 🌊',
    posts: 84,
    connections: 312,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
    cover: 'https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&q=80&w=1200',
    location: 'San Francisco, CA',
    website: 'johndoe.design',
    industry: 'Digital Architecture',
    verified: true,
    isPrivate: false
  });

  const [savedPosts] = useState<Post[]>([
    {
      id: 101,
      user: 'Sarah Miller',
      handle: 'sarahm',
      content: 'The intersection of light and shadow in modern design is where the magic happens.',
      time: '2d',
      likes: 156,
      comments: 24,
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
      type: 'image',
      mediaUrl: 'https://images.unsplash.com/photo-1518005020481-a78a33a0192a?auto=format&fit=crop&q=80&w=1000'
    },
    {
      id: 102,
      user: 'Alex Rivera',
      handle: 'arivera',
      content: 'Consistency is the silent language of trust in user interfaces.',
      time: '4d',
      likes: 89,
      comments: 8,
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
      type: 'text'
    }
  ]);

  // Form State for Editing
  const [editForm, setEditForm] = useState({ ...profile });
  const fileInputRef = useRef<HTMLInputElement>(null);

  const triggerToast = (msg: string) => {
    setShowToast(msg);
    setTimeout(() => setShowToast(null), 3000);
  };

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  const handleSaveProfile = () => {
    setProfile({ ...editForm });
    setIsEditModalOpen(false);
    triggerToast('Profile updated successfully');
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && showPhotoOptions) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageToCrop(reader.result as string);
        setIsCropping(true);
      };
      reader.readAsDataURL(file);
    }
  };

  const onCropComplete = (croppedArea: any, croppedAreaPixels: any) => {
    setCroppedAreaPixels(croppedAreaPixels);
  };

  const showCroppedImage = async () => {
    try {
      if (!imageToCrop || !croppedAreaPixels) return;
      const croppedImage = await getCroppedImg(imageToCrop, croppedAreaPixels);
      if (croppedImage) {
        if (showPhotoOptions === 'avatar') {
          setProfile(prev => ({ ...prev, avatar: croppedImage }));
          setEditForm(prev => ({ ...prev, avatar: croppedImage }));
        } else {
          setProfile(prev => ({ ...prev, cover: croppedImage }));
          setEditForm(prev => ({ ...prev, cover: croppedImage }));
        }
        setIsCropping(false);
        setImageToCrop(null);
        setShowPhotoOptions(null);
        triggerToast(`${showPhotoOptions === 'avatar' ? 'Profile' : 'Cover'} photo updated`);
      }
    } catch (e) {
      console.error(e);
      triggerToast('Error cropping image');
    }
  };

  const handleRemovePhoto = () => {
    if (showPhotoOptions === 'avatar') {
      const defaultAvatar = 'https://api.dicebear.com/7.x/avataaars/svg?seed=default';
      setProfile(prev => ({ ...prev, avatar: defaultAvatar }));
      setEditForm(prev => ({ ...prev, avatar: defaultAvatar }));
    } else {
      const defaultCover = 'https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&q=80&w=1200';
      setProfile(prev => ({ ...prev, cover: defaultCover }));
      setEditForm(prev => ({ ...prev, cover: defaultCover }));
    }
    setShowPhotoOptions(null);
    triggerToast(`${showPhotoOptions === 'avatar' ? 'Profile' : 'Cover'} photo removed`);
  };

  const mockPosts: Post[] = [
    {
      id: 1,
      user: profile.name,
      handle: profile.handle,
      content: 'Morning light in the studio today. Simple spaces are the best spaces.',
      time: '1h',
      likes: 89,
      comments: 12,
      avatar: profile.avatar,
      type: 'image',
      mediaUrl: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&q=80&w=1000'
    },
    {
      id: 2,
      user: profile.name,
      handle: profile.handle,
      content: 'Focusing on organic ease-in-out curves for the next update. Staying in sync.',
      time: '3h',
      likes: 42,
      comments: 4,
      avatar: profile.avatar,
      type: 'text'
    },
    {
      id: 3,
      user: profile.name,
      handle: profile.handle,
      content: 'The beauty of minimalist architecture lies in its silence.',
      time: '5h',
      likes: 124,
      comments: 18,
      avatar: profile.avatar,
      type: 'image',
      mediaUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1000'
    },
    {
      id: 4,
      user: profile.name,
      handle: profile.handle,
      content: 'New project coming soon. Can\'t wait to share it with you all!',
      time: '1d',
      likes: 210,
      comments: 32,
      avatar: profile.avatar,
      type: 'image',
      mediaUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1000'
    }
  ];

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

  return (
    <div className="flex flex-col min-h-screen bg-[#F8F9FD] pb-20">
      <input 
        type="file" 
        ref={fileInputRef} 
        className="hidden" 
        accept="image/*" 
        onChange={handlePhotoUpload} 
      />

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="w-full max-w-4xl mx-auto"
      >
        {/* Compact Hero Section */}
        <div className="relative h-40 sm:h-48 w-full overflow-hidden lg:rounded-b-[40px] shadow-sm group">
          <img 
            src={profile.cover} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            alt="Cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40" />
          <button 
            onClick={() => setShowPhotoOptions('cover')}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white opacity-0 group-hover:opacity-100 hover:bg-white/20 transition-all"
          >
            <Camera size={14} />
          </button>
        </div>

        {/* Profile Identity Section */}
        <div className="relative px-4 sm:px-6 -mt-10 z-10">
          <div className="bg-white rounded-[28px] p-4 sm:p-5 shadow-xl shadow-indigo-100/20 border border-gray-50/50">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="relative">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full p-1 bg-white shadow-md relative overflow-hidden">
                  <div className="w-full h-full rounded-full bg-gray-50 overflow-hidden">
                    <img src={profile.avatar} alt={profile.name} className="w-full h-full object-cover" />
                  </div>
                </div>
                <button 
                  onClick={() => setShowPhotoOptions('avatar')}
                  className="absolute bottom-0 right-0 p-1.5 rounded-full bg-indigo-600 text-white shadow-sm hover:bg-indigo-700 transition-all"
                >
                  <Camera size={12} />
                </button>
              </div>

              <div className="flex gap-2 mb-1">
                <button 
                  onClick={() => setIsEditModalOpen(true)}
                  className="px-4 py-2 rounded-full bg-indigo-600 text-white font-bold text-[11px] shadow-sm hover:bg-indigo-700 transition-all flex items-center gap-2"
                >
                  <Edit3 size={12} />
                  Edit Profile
                </button>
                <button 
                  onClick={() => triggerToast('Profile link copied!')}
                  className="p-2 rounded-full bg-gray-50 border border-gray-100 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all"
                >
                  <Share2 size={14} />
                </button>
              </div>
            </div>

            <div className="mt-4 flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-1.5 mb-0.5">
                  <h2 className="text-xl font-black text-gray-900 tracking-tight">{profile.name}</h2>
                  {profile.verified && <CheckCircle size={14} className="text-indigo-500 fill-indigo-50" />}
                </div>
                <p className="text-indigo-600 font-bold text-xs mb-3">@{profile.handle}</p>
                
                <div className="flex flex-wrap items-center gap-y-1 gap-x-3 mb-3 text-gray-400 font-bold text-[11px] uppercase tracking-wider">
                  <div className="flex items-center gap-1.5">
                    <Briefcase size={12} />
                    <span>{profile.industry}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin size={12} />
                    <span>{profile.location}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <LinkIcon size={12} />
                    <a href={`https://${profile.website}`} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline">
                      {profile.website}
                    </a>
                  </div>
                </div>

                <p className="text-gray-600 text-[13px] leading-relaxed max-w-2xl font-medium">
                  {profile.bio}
                </p>
              </div>

              <div className="flex flex-col items-start md:items-end gap-1.5">
                <span className="text-[8px] font-black text-gray-400 uppercase tracking-widest">Visibility</span>
                <div className="flex bg-gray-50 p-0.5 rounded-full border border-gray-100">
                  <button 
                    onClick={() => setProfile(p => ({ ...p, isPrivate: false }))}
                    className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold transition-all ${!profile.isPrivate ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-400 hover:text-gray-600'}`}
                  >
                    <Globe size={10} />
                    Public
                  </button>
                  <button 
                    onClick={() => setProfile(p => ({ ...p, isPrivate: true }))}
                    className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold transition-all ${profile.isPrivate ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-400 hover:text-gray-600'}`}
                  >
                    <Lock size={10} />
                    Private
                  </button>
                </div>
              </div>
            </div>

            {/* Stats Row */}
            <div className="flex gap-2 mt-6 pt-5 border-t border-gray-50/50">
              <StatCard label="Posts" value={profile.posts} icon={Grid} />
              <StatCard label="Connections" value={profile.connections} icon={Users} />
            </div>
          </div>
        </div>

        {/* Tabs Navigation */}
        <div className="mt-6 px-4 sm:px-6">
          <div className="bg-white/40 backdrop-blur-xl rounded-2xl p-1 border border-white/50 flex items-center shadow-sm sticky top-20 z-20">
            {(['Posts', 'Media', 'Saved'] as ProfileTab[]).map((tab) => (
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
                    layoutId="activeTab"
                    className="absolute inset-0 bg-white shadow-sm border border-indigo-50/50 rounded-xl -z-10"
                    transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="mt-6 px-4 sm:px-6">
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
                {mockPosts.filter(p => p.type === 'image').map((post) => (
                  <div 
                    key={post.id}
                    onClick={() => setSelectedPost(post)}
                    className="aspect-square rounded-2xl overflow-hidden cursor-pointer relative group border border-gray-100"
                  >
                    <img src={post.mediaUrl} className="w-full h-full object-cover" alt="Media" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3 text-white">
                      <div className="flex items-center gap-1">
                        <Heart size={16} fill="white" />
                        <span className="font-bold text-xs">{post.likes}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            ) : activeTab === 'Saved' ? (
              <motion.div 
                key="saved"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                {savedPosts.length > 0 ? (
                  savedPosts.map((post) => (
                    <article 
                      key={post.id} 
                      className="bg-white rounded-[24px] p-5 shadow-sm border border-gray-50 hover:shadow-md transition-shadow cursor-pointer"
                      onClick={() => post.type === 'image' && setSelectedPost(post)}
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full overflow-hidden">
                            <img src={post.avatar} alt={post.user} className="w-full h-full object-cover" />
                          </div>
                          <div>
                            <h3 className="text-xs font-bold text-gray-900">{post.user}</h3>
                            <p className="text-[10px] text-gray-400 font-medium tracking-tight">@{post.handle}</p>
                          </div>
                        </div>
                        <Bookmark size={14} className="text-indigo-500 fill-indigo-500" />
                      </div>
                      <p className="text-gray-700 text-[13px] leading-relaxed font-medium mb-4 line-clamp-3">
                        {post.content}
                      </p>
                      {post.type === 'image' && post.mediaUrl && (
                        <div className="rounded-2xl overflow-hidden border border-gray-50 aspect-video mb-4">
                          <img src={post.mediaUrl} className="w-full h-full object-cover" alt="Content" />
                        </div>
                      )}
                      <div className="flex items-center justify-between pt-3 border-t border-gray-50 text-gray-400">
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-1.5">
                            <Heart size={14} />
                            <span className="text-[10px] font-bold">{post.likes}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <MessageSquare size={14} />
                            <span className="text-[10px] font-bold">{post.comments}</span>
                          </div>
                        </div>
                        <span className="text-[9px] font-bold text-gray-300 uppercase tracking-widest">{post.time}</span>
                      </div>
                    </article>
                  ))
                ) : (
                  <div className="col-span-full flex flex-col items-center justify-center py-16 px-6 text-center">
                    <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-300 mb-4">
                      <Bookmark size={32} />
                    </div>
                    <h4 className="text-lg font-bold text-gray-900 mb-1">No saved posts</h4>
                    <p className="text-xs text-gray-400 font-medium max-w-[200px] leading-relaxed">
                      Posts you bookmark will appear here for quick access.
                    </p>
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div 
                key="posts"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                {mockPosts.map((post) => (
                  <article 
                    key={post.id} 
                    className="bg-white rounded-[24px] p-5 shadow-sm border border-gray-50"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full overflow-hidden">
                          <img src={post.avatar} alt={post.user} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <h3 className="text-xs font-bold text-gray-900">{post.user}</h3>
                          <p className="text-[10px] text-gray-400 font-medium tracking-tight">@{post.handle}</p>
                        </div>
                      </div>
                      <span className="text-[9px] font-bold text-gray-300 uppercase tracking-widest">{post.time}</span>
                    </div>
                    <p className="text-gray-700 text-[14px] leading-relaxed font-medium mb-4">
                      {post.content}
                    </p>
                    {post.type === 'image' && post.mediaUrl && (
                      <div className="rounded-2xl overflow-hidden border border-gray-50 aspect-video mb-4">
                        <img src={post.mediaUrl} className="w-full h-full object-cover" alt="Content" />
                      </div>
                    )}
                    <div className="flex items-center justify-between pt-3 border-t border-gray-50 text-gray-400">
                      <div className="flex items-center gap-4">
                        <button className="flex items-center gap-1.5 hover:text-red-500 transition-colors">
                          <Heart size={16} />
                          <span className="text-[11px] font-bold">{post.likes}</span>
                        </button>
                        <button 
                          onClick={() => setActiveSheet({ type: 'comments', postId: post.id })}
                          className="flex items-center gap-1.5 hover:text-indigo-600 transition-colors"
                        >
                          <MessageSquare size={16} />
                          <span className="text-[11px] font-bold">{post.comments}</span>
                        </button>
                      </div>
                      <button className="hover:text-gray-600 transition-colors">
                        <MoreHorizontal size={16} />
                      </button>
                    </div>
                  </article>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="h-24" />
      </motion.div>

      {/* Edit Profile Modal */}
      <AnimatePresence>
        {isEditModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsEditModalOpen(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-[32px] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className="px-6 py-4 border-b border-gray-50 flex items-center justify-between bg-white sticky top-0 z-10">
                <h3 className="text-lg font-black text-gray-900">Edit Profile</h3>
                <button onClick={() => setIsEditModalOpen(false)} className="p-2 rounded-full hover:bg-gray-100 text-gray-400">
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-5 no-scrollbar">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Full Name</label>
                    <input 
                      type="text" 
                      value={editForm.name}
                      onChange={e => setEditForm(f => ({ ...f, name: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Username</label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-bold">@</span>
                      <input 
                        type="text" 
                        value={editForm.handle}
                        onChange={e => setEditForm(f => ({ ...f, handle: e.target.value }))}
                        className="w-full pl-8 pr-4 py-3 rounded-xl bg-gray-50 border border-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Bio</label>
                  <textarea 
                    value={editForm.bio}
                    onChange={e => setEditForm(f => ({ ...f, bio: e.target.value }))}
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Profession</label>
                    <input 
                      type="text" 
                      value={editForm.industry}
                      onChange={e => setEditForm(f => ({ ...f, industry: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Location</label>
                    <input 
                      type="text" 
                      value={editForm.location}
                      onChange={e => setEditForm(f => ({ ...f, location: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Website</label>
                  <input 
                    type="text" 
                    value={editForm.website}
                    onChange={e => setEditForm(f => ({ ...f, website: e.target.value }))}
                    placeholder="yourwebsite.com"
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
                  />
                </div>
              </div>

              <div className="p-6 border-t border-gray-50 bg-gray-50/50 flex gap-3">
                <button 
                  onClick={handleSaveProfile}
                  className="flex-1 py-3.5 bg-indigo-600 text-white rounded-xl font-bold text-sm shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all flex items-center justify-center gap-2"
                >
                  <Check size={18} />
                  Save Changes
                </button>
                <button 
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-6 py-3.5 bg-white text-gray-500 rounded-xl font-bold text-sm border border-gray-100 hover:bg-gray-50 transition-all"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Photo Options Modal */}
      <AnimatePresence>
        {showPhotoOptions && (
          <div className="fixed inset-0 z-[120] flex items-end sm:items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPhotoOptions(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              className="relative w-full max-w-sm bg-white rounded-t-[32px] sm:rounded-[32px] p-6 space-y-4"
            >
              <div className="text-center pb-2">
                <h3 className="text-lg font-black text-gray-900">
                  {showPhotoOptions === 'avatar' ? 'Profile Photo' : 'Cover Photo'}
                </h3>
                <p className="text-xs text-gray-400 font-medium">Update your visual identity</p>
              </div>
              
              <div className="space-y-2">
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full flex items-center gap-4 p-4 rounded-2xl bg-gray-50 hover:bg-indigo-50 hover:text-indigo-600 transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-sm group-hover:text-indigo-600">
                    <Upload size={18} />
                  </div>
                  <span className="font-bold text-sm">Upload from device</span>
                </button>
                <button 
                  onClick={handleRemovePhoto}
                  className="w-full flex items-center gap-4 p-4 rounded-2xl bg-gray-50 hover:bg-red-50 hover:text-red-600 transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-sm group-hover:text-red-600">
                    <Trash2 size={18} />
                  </div>
                  <span className="font-bold text-sm">Remove current photo</span>
                </button>
              </div>

              <button 
                onClick={() => setShowPhotoOptions(null)}
                className="w-full py-4 text-sm font-bold text-gray-400 hover:text-gray-600 transition-colors"
              >
                Cancel
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Crop Modal */}
      <AnimatePresence>
        {isCropping && imageToCrop && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-2xl bg-white rounded-[32px] overflow-hidden flex flex-col shadow-2xl"
            >
              <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                <h3 className="text-lg font-black text-gray-900">Adjust Photo</h3>
                <button 
                  onClick={() => {
                    setIsCropping(false);
                    setImageToCrop(null);
                  }} 
                  className="p-2 rounded-full hover:bg-gray-100 text-gray-400"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="relative h-[400px] bg-gray-900">
                <Cropper
                  image={imageToCrop}
                  crop={crop}
                  zoom={zoom}
                  aspect={showPhotoOptions === 'avatar' ? 1 : 16 / 9}
                  onCropChange={setCrop}
                  onCropComplete={onCropComplete}
                  onZoomChange={setZoom}
                  cropShape={showPhotoOptions === 'avatar' ? 'round' : 'rect'}
                  showGrid={false}
                />
              </div>

              <div className="p-6 space-y-6">
                <div className="flex items-center gap-4">
                  <Minus size={16} className="text-gray-400" />
                  <input
                    type="range"
                    value={zoom}
                    min={1}
                    max={3}
                    step={0.1}
                    aria-labelledby="Zoom"
                    onChange={(e) => setZoom(Number(e.target.value))}
                    className="flex-1 h-1.5 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                  />
                  <Plus size={16} className="text-gray-400" />
                </div>

                <div className="flex gap-3">
                  <button 
                    onClick={showCroppedImage}
                    className="flex-1 py-3.5 bg-indigo-600 text-white rounded-xl font-bold text-sm shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all flex items-center justify-center gap-2"
                  >
                    <Check size={18} />
                    Apply Changes
                  </button>
                  <button 
                    onClick={() => {
                      setIsCropping(false);
                      setImageToCrop(null);
                    }}
                    className="px-6 py-3.5 bg-white text-gray-500 rounded-xl font-bold text-sm border border-gray-100 hover:bg-gray-50 transition-all"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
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
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[150] bg-gray-900 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 border border-white/10"
          >
            <div className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
            <span className="text-sm font-bold">{showToast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Post Viewer */}
      <AnimatePresence>
        {selectedPost && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelectedPost(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-4xl w-full bg-white rounded-[32px] overflow-hidden flex flex-col lg:flex-row"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex-1 bg-black flex items-center justify-center min-h-[300px]">
                <img src={selectedPost.mediaUrl} className="max-w-full max-h-full object-contain" alt="Full view" />
              </div>
              <div className="w-full lg:w-80 bg-white p-6 flex flex-col">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <img src={selectedPost.avatar} className="w-8 h-8 rounded-full" alt="User" />
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm">{selectedPost.user}</h4>
                      <p className="text-[10px] text-gray-400">@{selectedPost.handle}</p>
                    </div>
                  </div>
                  <button onClick={() => setSelectedPost(null)} className="p-2 rounded-full hover:bg-gray-100">
                    <X size={18} />
                  </button>
                </div>
                <p className="text-gray-700 text-sm leading-relaxed mb-6">{selectedPost.content}</p>
                <div className="mt-auto pt-6 border-t border-gray-50 flex items-center justify-between text-gray-400">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1.5">
                      <Heart size={18} />
                      <span className="text-xs font-bold">{selectedPost.likes}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MessageSquare size={18} />
                      <span className="text-xs font-bold">{selectedPost.comments}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProfilePage;
