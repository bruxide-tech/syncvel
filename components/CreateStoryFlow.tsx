import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Camera, Image as ImageIcon, Video, Check, Type } from 'lucide-react';

interface CreateStoryFlowProps {
  onClose: () => void;
  onPost: (storyData: { type: 'image' | 'video' | 'text'; url: string; caption?: string }) => void;
}

const CreateStoryFlow: React.FC<CreateStoryFlowProps> = ({ onClose, onPost }) => {
  const [step, setStep] = useState<'select' | 'preview'>('select');
  const [mediaType, setMediaType] = useState<'image' | 'video' | 'text'>('text');
  const [mediaUrl, setMediaUrl] = useState<string | null>(null);
  const [caption, setCaption] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>, type: 'image' | 'video') => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setMediaType(type);
      setMediaUrl(url);
      setStep('preview');
    }
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'user' }, 
        audio: true 
      });
      streamRef.current = stream;
      if (videoRef.current) videoRef.current.srcObject = stream;
      setStep('camera');
    } catch (err) {
      console.error("Camera access error:", err);
      alert("Could not access camera. Please check permissions in your browser settings.");
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
    }
  };

  const captureMedia = () => {
    // Prototype: Set a high-quality placeholder for capture
    setMediaType('image');
    setMediaUrl('https://images.unsplash.com/photo-1518005020650-555e3c469cf5?auto=format&fit=crop&q=80&w=1000');
    stopCamera();
    setStep('preview');
  };

  const handlePost = () => {
    if (!mediaUrl) return;
    setIsUploading(true);
    // Simulate upload delay
    setTimeout(() => {
      onPost({ type: mediaType, url: mediaUrl, caption });
      setIsUploading(false);
      onClose();
    }, 1500);
  };

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0, y: '100%' }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="fixed inset-0 z-[200] bg-black flex flex-col"
      >
        {/* Hidden Inputs */}
        <input type="file" accept="image/*" className="hidden" ref={fileInputRef} onChange={(e) => handleFileSelect(e, 'image')} />
        <input type="file" accept="video/*" className="hidden" ref={videoInputRef} onChange={(e) => handleFileSelect(e, 'video')} />

        {/* Header */}
        <div className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between p-4 bg-gradient-to-b from-black/50 to-transparent">
          <button onClick={() => { stopCamera(); onClose(); }} className="p-2 text-white/80 hover:text-white bg-black/20 rounded-full backdrop-blur-md">
            <X className="w-6 h-6" />
          </button>
          {step === 'preview' && (
            <button 
              onClick={handlePost} 
              disabled={isUploading}
              className="px-6 py-2 bg-gradient-to-r from-[#1E7EC8] to-[#16BFB3] text-white font-bold rounded-full shadow-lg disabled:opacity-50 flex items-center space-x-2"
            >
              {isUploading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>Share Story</span>
                  <Check className="w-4 h-4" />
                </>
              )}
            </button>
          )}
        </div>

        {step === 'select' && (
          <div className="flex-1 flex flex-col items-center justify-center p-6 space-y-8">
            <h2 className="text-3xl font-bold text-white mb-8">Create Story</h2>
            
            <div className="grid grid-cols-2 gap-4 w-full max-w-md">
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="flex flex-col items-center justify-center p-8 bg-white/10 hover:bg-white/20 rounded-3xl border border-white/20 transition-all group"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#1E7EC8] to-[#1E7EC8]/80 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <ImageIcon className="w-8 h-8 text-white" />
                </div>
                <span className="text-white font-bold">Photo</span>
              </button>

              <button 
                onClick={() => videoInputRef.current?.click()}
                className="flex flex-col items-center justify-center p-8 bg-white/10 hover:bg-white/20 rounded-3xl border border-white/20 transition-all group"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#16BFB3] to-[#16BFB3]/80 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Video className="w-8 h-8 text-white" />
                </div>
                <span className="text-white font-bold">Video</span>
              </button>

              <button 
                onClick={startCamera}
                className="col-span-2 flex flex-col items-center justify-center p-8 bg-white/10 hover:bg-white/20 rounded-3xl border border-white/20 transition-all group"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Camera className="w-8 h-8 text-white" />
                </div>
                <span className="text-white font-bold">Camera</span>
              </button>
            </div>
          </div>
        )}

        {step === 'camera' && (
          <div className="flex-1 relative bg-black flex items-center justify-center">
            <video 
              ref={videoRef} 
              autoPlay 
              playsInline 
              muted 
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-12 left-0 right-0 flex justify-center">
              <button 
                onClick={captureMedia}
                className="w-20 h-20 rounded-full border-4 border-white flex items-center justify-center p-1"
              >
                <div className="w-full h-full bg-white rounded-full active:scale-90 transition-transform" />
              </button>
            </div>
          </div>
        )}

        {step === 'preview' && mediaUrl && (
          <div className="flex-1 relative bg-black flex items-center justify-center">
            {mediaType === 'image' ? (
              <img src={mediaUrl} alt="Preview" className="w-full h-full object-contain" />
            ) : (
              <video src={mediaUrl} autoPlay loop playsInline className="w-full h-full object-contain" />
            )}
            
            {/* Caption Overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
              <div className="flex items-center bg-black/40 backdrop-blur-md rounded-2xl border border-white/20 p-2">
                <Type className="w-6 h-6 text-white/60 mx-2" />
                <input 
                  type="text"
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  placeholder="Add a caption..."
                  className="flex-1 bg-transparent border-none focus:ring-0 text-white placeholder:text-white/50"
                />
              </div>
            </div>
          </div>
        )}

      </motion.div>
    </AnimatePresence>
  );
};

export default CreateStoryFlow;
