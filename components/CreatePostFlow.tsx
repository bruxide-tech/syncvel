
import React, { useState, useRef, useEffect } from 'react';

type CreationStep = 'composer' | 'camera';

interface CreatePostFlowProps {
  onClose: () => void;
  onPost: (postData: { content: string; type: 'text' | 'image' | 'video'; mediaUrl?: string }) => void;
  initialMediaType?: 'image' | 'video' | 'text';
  initialMediaUrl?: string | null;
}

const CreatePostFlow: React.FC<CreatePostFlowProps> = ({ onClose, onPost, initialMediaType = 'text', initialMediaUrl = null }) => {
  const [step, setStep] = useState<CreationStep>('composer');
  const [mediaType, setMediaType] = useState<'image' | 'video' | 'text'>(initialMediaType);
  const [mediaUrl, setMediaUrl] = useState<string | null>(initialMediaUrl);
  const [caption, setCaption] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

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
      alert("Could not access camera. Please check permissions.");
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
    setStep('composer');
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setMediaUrl(url);
      setMediaType(file.type.startsWith('video') ? 'video' : 'image');
    }
  };

  const handleFinalPost = () => {
    if (!caption.trim() && !mediaUrl) return;
    
    setIsUploading(true);
    let prog = 0;
    const interval = setInterval(() => {
      prog += 5;
      setUploadProgress(prog);
      if (prog >= 100) {
        clearInterval(interval);
        onPost({
          content: caption,
          type: mediaUrl ? (mediaType as 'image' | 'video') : 'text',
          mediaUrl: mediaUrl || undefined
        });
      }
    }, 50);
  };

  useEffect(() => {
    return () => stopCamera();
  }, []);

  const isPostDisabled = !caption.trim() && !mediaUrl;

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-end overflow-hidden">
      {/* Soft Tinted Background Overlay */}
      <div 
        className="absolute inset-0 bg-[#F9FAFB]/80 backdrop-blur-xl transition-opacity duration-300 animate-in fade-in" 
      />

      {/* Unified Composer View */}
      {step === 'composer' && (
        <div className="absolute inset-0 bg-white flex flex-col animate-in slide-in-from-bottom-10 duration-500 ease-out">
          {/* Header */}
          <div className="h-16 px-6 flex items-center justify-between border-b border-gray-100 bg-white sticky top-0 z-10">
             <button onClick={onClose} className="text-gray-400 font-bold text-sm p-2">
                Cancel
             </button>
             <h3 className="text-base font-bold text-gray-900">New Sync</h3>
             <button 
                onClick={handleFinalPost}
                disabled={isPostDisabled || isUploading}
                className={`text-sm font-bold px-5 py-2 rounded-full transition-all ${
                  isPostDisabled ? 'text-gray-300' : 'bg-gradient-to-r from-[#1E7EC8] to-[#16BFB3] text-white shadow-md active:scale-95'
                }`}
             >
                Post
             </button>
          </div>

          {/* Composer Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#1E7EC8]/20 to-[#16BFB3]/20 flex items-center justify-center font-bold text-[#1E7EC8] text-xs">
                JD
              </div>
              <textarea 
                autoFocus
                placeholder="What's on your mind?"
                className="flex-1 text-xl font-medium text-gray-800 placeholder-gray-300 border-none focus:ring-0 resize-none min-h-[150px] bg-transparent py-1"
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
              />
            </div>

            {/* Media Attachment Preview */}
            {mediaUrl && (
              <div className="relative group/preview animate-in zoom-in-95 duration-500">
                <div className="rounded-[32px] overflow-hidden shadow-lg border border-gray-100 bg-gray-50">
                  {mediaType === 'image' ? (
                    <img src={mediaUrl} className="w-full h-auto object-cover max-h-[400px]" alt="Post attachment" />
                  ) : (
                    <video src={mediaUrl} className="w-full h-auto max-h-[400px]" controls />
                  )}
                </div>
                <button 
                  onClick={() => { setMediaUrl(null); setMediaType('text'); }}
                  className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur-md rounded-full shadow-lg text-gray-800 hover:bg-white transition-all active:scale-90"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12"></path></svg>
                </button>
              </div>
            )}
          </div>

          {/* Action Bar / Tool Bar */}
          <div className="p-4 bg-[#F9FAFB] border-t border-gray-100 flex items-center justify-between pb-10">
             <div className="flex items-center space-x-2">
                <button 
                  onClick={startCamera}
                  className="p-3 text-[#1E7EC8] hover:bg-[#1E7EC8]/5 rounded-2xl transition-all active:scale-90"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                </button>
                <label className="p-3 text-[#16BFB3] hover:bg-[#16BFB3]/5 rounded-2xl transition-all active:scale-90 cursor-pointer">
                  <input type="file" className="hidden" accept="image/*,video/*" onChange={handleFileSelect} />
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                </label>
             </div>
             <div className="flex items-center space-x-3 px-4 py-1.5 bg-white rounded-full border border-gray-100 shadow-sm">
                <svg className="w-4 h-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Public</span>
             </div>
          </div>

          {/* Posting Progress Overlay */}
          {isUploading && (
            <div className="absolute inset-0 bg-white/90 backdrop-blur-xl flex flex-col items-center justify-center z-50 animate-in fade-in duration-300">
               <div className="w-20 h-20 mb-8 relative">
                  <div className="absolute inset-0 rounded-full border-4 border-[#1E7EC8]/10" />
                  <div 
                    className="absolute inset-0 rounded-full border-4 border-t-[#16BFB3] animate-spin" 
                    style={{ borderRightColor: 'transparent', borderBottomColor: 'transparent' }}
                  />
               </div>
               <h4 className="text-xl font-bold text-gray-900 mb-2">Sharing to Syncvel</h4>
               <p className="text-sm text-gray-400 font-medium mb-8">Staying in sync...</p>
               <div className="w-48 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-[#1E7EC8] to-[#16BFB3] transition-all duration-300" 
                    style={{ width: `${uploadProgress}%` }}
                  />
               </div>
            </div>
          )}
        </div>
      )}

      {/* Camera Fullscreen View */}
      {step === 'camera' && (
        <div className="absolute inset-0 bg-white flex flex-col animate-in fade-in duration-500 overflow-hidden">
          <div className="flex-1 relative">
            <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
            
            <div className="absolute top-12 left-0 right-0 px-6 flex justify-between items-center z-10">
              <button onClick={() => { stopCamera(); setStep('composer'); }} className="p-3 bg-white/40 backdrop-blur-xl rounded-full text-gray-800 border border-white/20">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
              </button>
            </div>
          </div>

          <div className="h-48 bg-[#F9FAFB] border-t border-gray-100 flex items-center justify-around px-10">
             <div className="w-12 h-12 rounded-2xl bg-white shadow-sm" />
             <button 
              onClick={captureMedia}
              className="w-24 h-24 rounded-full border-8 border-white p-1 shadow-xl active:scale-95 transition-transform"
             >
                <div className="w-full h-full rounded-full bg-gradient-to-r from-[#1E7EC8] to-[#16BFB3]" />
             </button>
             <button className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center text-gray-400">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
             </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreatePostFlow;
