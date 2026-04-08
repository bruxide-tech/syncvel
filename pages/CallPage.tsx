import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronLeft, 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX, 
  PhoneOff, 
  Plus, 
  MoreHorizontal, 
  Grid, 
  Users, 
  Video, 
  Disc, 
  Wind, 
  AlertCircle, 
  ShieldAlert,
  Search,
  X,
  Check,
  Copy,
  Maximize2,
  Table
} from 'lucide-react';

type CallState = 'calling' | 'ringing' | 'connected' | 'reconnecting' | 'ended' | 'busy' | 'denied';

interface Participant {
  id: string;
  name: string;
  username: string;
  avatar: string;
  isMuted: boolean;
  isSpeaking: boolean;
}

interface CallPageProps {
  onBack: () => void;
  isGroup?: boolean;
  initialParticipants?: Participant[];
}

const CallPage: React.FC<CallPageProps> = ({ onBack, isGroup = false, initialParticipants = [] }) => {
  const [callState, setCallState] = useState<CallState>('calling');
  const [timer, setTimer] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeaker, setIsSpeaker] = useState(false);
  const [showMoreOptions, setShowMoreOptions] = useState(false);
  const [showParticipants, setShowParticipants] = useState(false);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [showKeypad, setShowKeypad] = useState(false);
  const [participants, setParticipants] = useState<Participant[]>(
    initialParticipants.length > 0 ? initialParticipants : [
      {
        id: '1',
        name: 'Sarah Jenkins',
        username: '@sarahj',
        avatar: 'https://picsum.photos/seed/sarah/200',
        isMuted: false,
        isSpeaking: false
      }
    ]
  );

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Simulate call flow
    const callingTimeout = setTimeout(() => {
      setCallState('ringing');
    }, 2000);

    const connectedTimeout = setTimeout(() => {
      setCallState('connected');
    }, 5000);

    return () => {
      clearTimeout(callingTimeout);
      clearTimeout(connectedTimeout);
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  useEffect(() => {
    if (callState === 'connected') {
      timerRef.current = setInterval(() => {
        setTimer(prev => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
  }, [callState]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleEndCall = () => {
    setCallState('ended');
  };

  const handleCallAgain = () => {
    setCallState('calling');
    setTimer(0);
    // Simulate reconnection
    setTimeout(() => setCallState('ringing'), 2000);
    setTimeout(() => setCallState('connected'), 5000);
  };

  const toggleMute = () => setIsMuted(!isMuted);
  const toggleSpeaker = () => setIsSpeaker(!isSpeaker);

  const renderStatus = () => {
    switch (callState) {
      case 'calling': return 'Calling...';
      case 'ringing': return 'Ringing...';
      case 'connected': return formatTime(timer);
      case 'reconnecting': return 'Reconnecting...';
      case 'ended': return 'Call Ended';
      case 'busy': return 'User Busy';
      case 'denied': return 'Permission Denied';
      default: return '';
    }
  };

  // Mock search for invite modal
  const [searchQuery, setSearchQuery] = useState('');
  const contacts = [
    { id: '2', name: 'Alex Rivera', username: '@arivera', avatar: 'https://picsum.photos/seed/alex/200' },
    { id: '3', name: 'Mila Kunis', username: '@mila', avatar: 'https://picsum.photos/seed/mila/200' },
    { id: '4', name: 'Jordan Smith', username: '@jsmith', avatar: 'https://picsum.photos/seed/jordan/200' },
  ];

  return (
    <div className="fixed inset-0 z-[100] bg-white overflow-hidden flex flex-col">
      {/* Background Blur Wash */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-10 blur-3xl scale-110"
          style={{ backgroundImage: `url(${participants[0].avatar})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/40 to-white/90" />
      </div>

      {/* Header */}
      <header className="relative z-10 px-6 pt-12 pb-4 flex items-center justify-between">
        <button 
          onClick={onBack}
          className="p-2 -ml-2 text-gray-400 hover:text-gray-900 transition-colors"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        
        <div className="flex flex-col items-center">
          <AnimatePresence mode="wait">
            <motion.span 
              key={callState}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className={`text-[11px] font-bold uppercase tracking-[0.2em] ${callState === 'connected' ? 'text-emerald-500' : 'text-gray-400'}`}
            >
              {renderStatus()}
            </motion.span>
          </AnimatePresence>
          {isGroup && (
            <span className="text-[10px] text-gray-400 font-medium mt-0.5">
              {participants.length} members
            </span>
          )}
        </div>

        <div className="w-10" /> {/* Spacer */}
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6">
        {callState === 'ended' ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center text-center"
          >
            <div className="w-24 h-24 rounded-full bg-gray-50 flex items-center justify-center mb-6">
              <PhoneOff className="w-10 h-10 text-gray-300" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Call Ended</h2>
            <p className="text-gray-400 font-medium mb-8">Duration: {formatTime(timer)}</p>
            
            <div className="flex flex-col space-y-3 w-full max-w-[200px]">
              <button 
                onClick={handleCallAgain}
                className="w-full py-4 bg-[#1E7EC8] text-white rounded-2xl font-bold uppercase tracking-widest shadow-lg shadow-blue-100 hover:scale-105 active:scale-95 transition-transform"
              >
                Call Again
              </button>
              <button 
                onClick={onBack}
                className="w-full py-4 bg-gray-50 text-gray-400 rounded-2xl font-bold uppercase tracking-widest hover:bg-gray-100 transition-colors"
              >
                Go Back
              </button>
            </div>
          </motion.div>
        ) : !isGroup ? (
          // 1-to-1 Layout
          <div className="flex flex-col items-center">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="relative mb-8"
            >
              <div className="w-32 h-32 rounded-full p-1 bg-white shadow-2xl border border-gray-100">
                <img 
                  src={participants[0].avatar} 
                  alt={participants[0].name}
                  className="w-full h-full rounded-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              {callState === 'connected' && (
                <motion.div 
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="absolute -inset-2 rounded-full border-2 border-emerald-500/20 -z-10"
                />
              )}
            </motion.div>
            
            <h2 className="text-2xl font-semibold text-gray-900 mb-1">{participants[0].name}</h2>
            <p className="text-gray-400 font-medium">{participants[0].username}</p>
            <p className="text-[11px] text-gray-300 font-bold uppercase tracking-widest mt-4">Mobile</p>
          </div>
        ) : (
          // Group Layout
          <div className="w-full h-full max-h-[60vh] grid grid-cols-2 gap-4 p-4">
            {participants.map((p, idx) => (
              <motion.div 
                key={p.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                className={`relative rounded-3xl bg-white/60 backdrop-blur-md border border-white/40 shadow-sm flex flex-col items-center justify-center p-4 aspect-square ${p.isSpeaking ? 'ring-2 ring-emerald-500/50' : ''}`}
              >
                <div className="w-16 h-16 rounded-full mb-3 shadow-md border-2 border-white overflow-hidden">
                  <img src={p.avatar} alt={p.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <span className="text-sm font-semibold text-gray-900">{p.name}</span>
                <div className="absolute top-3 right-3">
                  {p.isMuted ? (
                    <MicOff className="w-3 h-3 text-red-400" />
                  ) : (
                    p.isSpeaking && (
                      <motion.div 
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ repeat: Infinity, duration: 1 }}
                        className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"
                      />
                    )
                  )}
                </div>
              </motion.div>
            ))}
            {participants.length < 4 && (
              <button 
                onClick={() => setShowInviteModal(true)}
                className="rounded-3xl bg-gray-50/50 border-2 border-dashed border-gray-200 flex flex-col items-center justify-center p-4 aspect-square hover:bg-gray-100/50 transition-colors"
              >
                <Plus className="w-6 h-6 text-gray-300 mb-2" />
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Add</span>
              </button>
            )}
          </div>
        )}
      </main>

      {/* Control Dock */}
      <AnimatePresence>
        {callState !== 'ended' && (
          <div className="relative z-10 px-6 pb-12">
            <motion.div 
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 100, opacity: 0 }}
              className="bg-white/80 backdrop-blur-xl border border-white/40 shadow-[0_20px_50px_rgba(0,0,0,0.08)] rounded-[40px] p-4 flex items-center justify-between"
            >
              <button 
                onClick={toggleMute}
                className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${isMuted ? 'bg-red-50 text-red-500' : 'bg-gray-50 text-gray-600 hover:bg-gray-100'}`}
              >
                {isMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
              </button>

              <button 
                onClick={toggleSpeaker}
                className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${isSpeaker ? 'bg-[#1E7EC8]/10 text-[#1E7EC8]' : 'bg-gray-50 text-gray-600 hover:bg-gray-100'}`}
              >
                {isSpeaker ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
              </button>

              <button 
                onClick={() => setShowKeypad(true)}
                className="w-12 h-12 rounded-full bg-gray-50 text-gray-600 flex items-center justify-center hover:bg-gray-100 transition-colors"
              >
                <Table className="w-5 h-5" />
              </button>

              <button 
                onClick={handleEndCall}
                className="w-16 h-16 rounded-full bg-red-500 text-white flex items-center justify-center shadow-lg shadow-red-200 hover:scale-105 active:scale-95 transition-transform"
              >
                <PhoneOff className="w-7 h-7" />
              </button>

              <button 
                onClick={() => isGroup ? setShowParticipants(true) : setShowInviteModal(true)}
                className="w-12 h-12 rounded-full bg-gray-50 text-gray-600 flex items-center justify-center hover:bg-gray-100 transition-colors"
              >
                {isGroup ? <Users className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
              </button>

              <button 
                onClick={() => setShowMoreOptions(true)}
                className="w-12 h-12 rounded-full bg-gray-50 text-gray-600 flex items-center justify-center hover:bg-gray-100 transition-colors"
              >
                <MoreHorizontal className="w-5 h-5" />
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* More Options Bottom Sheet */}
      <AnimatePresence>
        {showMoreOptions && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowMoreOptions(false)}
              className="fixed inset-0 bg-black/5 backdrop-blur-sm z-[110]"
            />
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed bottom-0 left-0 right-0 bg-white rounded-t-[32px] z-[120] p-6 pb-12 shadow-2xl"
            >
              <div className="w-12 h-1.5 bg-gray-100 rounded-full mx-auto mb-8" />
              <div className="space-y-1">
                <OptionItem icon={<Video className="w-5 h-5" />} label="Switch to video" />
                <OptionItem icon={<Disc className="w-5 h-5" />} label="Record call" />
                <OptionItem icon={<Wind className="w-5 h-5" />} label="Noise reduction" toggle />
                <div className="h-px bg-gray-50 my-4" />
                <OptionItem icon={<AlertCircle className="w-5 h-5" />} label="Report user" destructive />
                <OptionItem icon={<ShieldAlert className="w-5 h-5" />} label="Block user" destructive />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Participants Bottom Sheet (Group Only) */}
      <AnimatePresence>
        {showParticipants && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowParticipants(false)}
              className="fixed inset-0 bg-black/5 backdrop-blur-sm z-[110]"
            />
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed bottom-0 left-0 right-0 bg-white rounded-t-[32px] z-[120] p-6 pb-12 shadow-2xl max-h-[80vh] flex flex-col"
            >
              <div className="w-12 h-1.5 bg-gray-100 rounded-full mx-auto mb-6" />
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-gray-900">Participants</h3>
                <button 
                  onClick={() => { setShowParticipants(false); setShowInviteModal(true); }}
                  className="px-4 py-2 bg-[#1E7EC8]/10 text-[#1E7EC8] rounded-full text-xs font-bold uppercase tracking-widest"
                >
                  Invite
                </button>
              </div>
              
              <div className="flex-1 overflow-y-auto space-y-4">
                {participants.map(p => (
                  <div key={p.id} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <img src={p.avatar} className="w-10 h-10 rounded-full object-cover" alt={p.name} referrerPolicy="no-referrer" />
                      <div>
                        <p className="text-sm font-bold text-gray-900">{p.name}</p>
                        <p className="text-[10px] text-gray-400 font-medium uppercase tracking-widest">Participant</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button className="p-2 text-gray-400 hover:text-gray-900"><Mic className="w-4 h-4" /></button>
                      <button className="p-2 text-red-400 hover:text-red-500"><X className="w-4 h-4" /></button>
                    </div>
                  </div>
                ))}
              </div>

              <button className="mt-8 w-full py-4 bg-gray-50 rounded-2xl flex items-center justify-center space-x-2 text-gray-600 hover:bg-gray-100 transition-colors">
                <Copy className="w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-widest">Copy Invite Link</span>
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Invite Modal */}
      <AnimatePresence>
        {showInviteModal && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowInviteModal(false)}
              className="absolute inset-0 bg-black/20 backdrop-blur-md"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-md bg-white rounded-[32px] shadow-2xl overflow-hidden"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-gray-900">Add People</h3>
                  <button onClick={() => setShowInviteModal(false)} className="p-2 text-gray-400 hover:text-gray-900">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="relative mb-6">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input 
                    type="text" 
                    placeholder="Search people..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-gray-50 rounded-2xl text-sm focus:outline-none focus:ring-2 ring-[#1E7EC8]/20 transition-all"
                  />
                </div>

                <div className="space-y-4 max-h-[40vh] overflow-y-auto">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-2">Suggested</p>
                  {contacts.map(contact => (
                    <div key={contact.id} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <img src={contact.avatar} className="w-10 h-10 rounded-full object-cover" alt={contact.name} referrerPolicy="no-referrer" />
                        <div>
                          <p className="text-sm font-bold text-gray-900">{contact.name}</p>
                          <p className="text-[10px] text-gray-400 font-medium uppercase tracking-widest">{contact.username}</p>
                        </div>
                      </div>
                      <button 
                        onClick={() => {
                          // Simulate invite
                          setShowInviteModal(false);
                          // Show toast logic would go here
                        }}
                        className="px-4 py-2 bg-[#1E7EC8] text-white rounded-full text-[10px] font-bold uppercase tracking-widest hover:scale-105 transition-transform"
                      >
                        Invite
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Keypad Modal */}
      <AnimatePresence>
        {showKeypad && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowKeypad(false)}
              className="absolute inset-0 bg-black/20 backdrop-blur-md"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-xs bg-white rounded-[40px] shadow-2xl overflow-hidden p-8"
            >
              <div className="grid grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, '*', 0, '#'].map((num) => (
                  <button 
                    key={num}
                    className="w-16 h-16 rounded-full bg-gray-50 flex flex-col items-center justify-center hover:bg-gray-100 active:scale-90 transition-all"
                  >
                    <span className="text-xl font-bold text-gray-900">{num}</span>
                  </button>
                ))}
              </div>
              <button 
                onClick={() => setShowKeypad(false)}
                className="mt-8 w-full py-4 bg-gray-900 text-white rounded-2xl font-bold uppercase tracking-widest"
              >
                Close
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Permission Denied State Overlay (Example) */}
      {callState === 'denied' && (
        <div className="absolute inset-0 z-[300] bg-white/90 backdrop-blur-xl flex flex-col items-center justify-center p-12 text-center">
          <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mb-6">
            <ShieldAlert className="w-10 h-10 text-red-500" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Microphone Access Denied</h3>
          <p className="text-gray-500 text-sm mb-8 leading-relaxed">
            Syncvel needs access to your microphone to start the call. Please enable it in your device settings.
          </p>
          <button className="w-full py-4 bg-[#1E7EC8] text-white rounded-2xl font-bold uppercase tracking-widest shadow-lg shadow-blue-100">
            Open Settings
          </button>
          <button onClick={onBack} className="mt-4 text-gray-400 font-bold text-xs uppercase tracking-widest">
            Cancel
          </button>
        </div>
      )}
    </div>
  );
};

const OptionItem = ({ icon, label, toggle = false, destructive = false, onClick }: any) => {
  const [isOn, setIsOn] = useState(false);

  return (
    <button 
      onClick={() => toggle ? setIsOn(!isOn) : onClick?.()}
      className={`w-full flex items-center justify-between p-4 rounded-2xl hover:bg-gray-50 transition-colors ${destructive ? 'text-red-500' : 'text-gray-700'}`}
    >
      <div className="flex items-center space-x-4">
        <div className={`p-2 rounded-xl ${destructive ? 'bg-red-50' : 'bg-gray-50'}`}>
          {icon}
        </div>
        <span className="text-sm font-bold uppercase tracking-widest">{label}</span>
      </div>
      {toggle && (
        <div className={`w-10 h-6 rounded-full p-1 transition-colors ${isOn ? 'bg-[#1E7EC8]' : 'bg-gray-200'}`}>
          <motion.div 
            animate={{ x: isOn ? 16 : 0 }}
            className="w-4 h-4 bg-white rounded-full shadow-sm"
          />
        </div>
      )}
    </button>
  );
};

export default CallPage;
