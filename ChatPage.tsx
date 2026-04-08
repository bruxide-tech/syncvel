import React, { useState, useRef, useEffect } from 'react';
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
  Shield,
  BellOff,
  Trash2
} from 'lucide-react';

interface Message {
  id: number;
  text: string;
  sender: 'me' | 'other';
  time: string;
  status: 'sent' | 'delivered' | 'seen';
}

interface Contact {
  id: number;
  name: string;
  lastMsg: string;
  time: string;
  unread: boolean;
  avatar: string;
  online: boolean;
  messages: Message[];
}

interface ChatPageProps {
  onNavigate: (view: 'login' | 'signup' | 'feed' | 'chat' | 'profile' | 'settings' | 'design-system' | 'call') => void;
  onStartCall: (isGroup: boolean, participants: any[]) => void;
  onChatOpen: (isOpen: boolean) => void;
  onOpenProfile?: (user: any) => void;
  initialContactId?: number | null;
}

const ChatPage: React.FC<ChatPageProps> = ({ onNavigate, onStartCall, onChatOpen, onOpenProfile, initialContactId }) => {
  const [selectedContactId, setSelectedContactId] = useState<number | null>(initialContactId || null);
  const [inputText, setInputText] = useState('');
  const [showMenu, setShowMenu] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const [contacts, setContacts] = useState<Contact[]>([
    { 
      id: 1, 
      name: 'Alex Rivera', 
      lastMsg: 'See you there tomorrow!', 
      time: '12m', 
      unread: true, 
      avatar: 'AR',
      online: true,
      messages: [
        { id: 1, text: "Hey! Are we still meeting tomorrow?", sender: 'other', time: '10:00 AM', status: 'seen' },
        { id: 2, text: "Yes, definitely. 10 AM at the studio?", sender: 'me', time: '10:05 AM', status: 'seen' },
        { id: 3, text: "Perfect. See you there tomorrow!", sender: 'other', time: '10:10 AM', status: 'seen' },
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
      messages: [
        { id: 1, text: "Did you check the latest slides?", sender: 'me', time: 'Yesterday', status: 'seen' },
        { id: 2, text: "The presentation looks great.", sender: 'other', time: 'Yesterday', status: 'seen' },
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
      messages: [
        { id: 1, text: "I've updated the icons based on your notes.", sender: 'other', time: '9:00 AM', status: 'seen' },
        { id: 2, text: "Thanks for the feedback.", sender: 'other', time: '9:01 AM', status: 'seen' },
      ]
    },
    { 
      id: 4, 
      name: 'Design Group', 
      lastMsg: 'Liam: We need to finalize the tokens.', 
      time: '5h', 
      unread: true, 
      avatar: 'DG',
      online: true,
      messages: [
        { id: 1, text: "Liam: We need to finalize the tokens.", sender: 'other', time: 'Yesterday', status: 'seen' },
      ]
    },
  ]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (selectedContactId) {
      onChatOpen(true);
      scrollToBottom();
    } else {
      onChatOpen(false);
    }
  }, [selectedContactId, contacts, onChatOpen]);

  const handleSendMessage = () => {
    if (!inputText.trim() || selectedContactId === null) return;

    const newMessage: Message = {
      id: Date.now(),
      text: inputText,
      sender: 'me',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'sent'
    };

    setContacts(prev => prev.map(c => {
      if (c.id === selectedContactId) {
        return {
          ...c,
          messages: [...c.messages, newMessage],
          lastMsg: inputText,
          time: 'Just now'
        };
      }
      return c;
    }));

    setInputText('');
  };

  const selectedContact = contacts.find(c => c.id === selectedContactId);

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Inbox View */}
      <div className="flex flex-col h-full animate-in fade-in duration-500">
        <div className="p-4 bg-[#F8FAFB] space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900">Messages</h2>
            <button className="p-2 text-[#1E7EC8] hover:bg-[#1E7EC8]/5 rounded-lg transition-colors">
              <Plus className="w-5 h-5" />
            </button>
          </div>
          <div className="relative">
            <input 
              type="text" 
              placeholder="Search conversations..." 
              className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 pl-10 text-sm focus:outline-none focus:ring-2 focus:ring-[#1E7EC8]/20 transition-all"
            />
            <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-gray-50">
          {contacts.map((c) => (
            <div 
              key={c.id} 
              onClick={() => setSelectedContactId(c.id)}
              className="flex items-center p-4 hover:bg-gray-50 active:bg-gray-100 transition-colors cursor-pointer group"
            >
              <div className="relative">
                <div className="w-12 h-12 rounded-full bg-gray-100 border border-gray-200 flex-shrink-0 flex items-center justify-center font-bold text-gray-400 group-hover:scale-105 transition-transform">
                  {c.avatar}
                </div>
                {c.unread && (
                  <div className="absolute top-0 right-0 w-3 h-3 bg-[#16BFB3] border-2 border-white rounded-full"></div>
                )}
              </div>
              
              <div className="ml-4 flex-1 min-w-0">
                <div className="flex justify-between items-baseline mb-1">
                  <h4 className="text-sm font-bold text-gray-900 truncate">{c.name}</h4>
                  <span className="text-[10px] font-medium text-gray-400 uppercase tracking-tighter">{c.time}</span>
                </div>
                <p className={`text-sm truncate ${c.unread ? 'text-gray-900 font-semibold' : 'text-gray-500 font-normal'}`}>
                  {c.lastMsg}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        <button className="fixed bottom-24 right-6 w-14 h-14 bg-gradient-to-r from-[#1E7EC8] to-[#16BFB3] rounded-full shadow-xl flex items-center justify-center text-white active:scale-90 transition-transform">
          <Plus className="w-6 h-6" />
        </button>
      </div>

      {/* Immersive Conversation View */}
      <AnimatePresence>
        {selectedContactId && selectedContact && (
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[100] flex flex-col bg-[#F9FAFB]"
          >
            {/* Chat Header */}
            <header className="h-20 px-4 flex items-center justify-between bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-10 pt-4">
              <div className="flex items-center space-x-3">
                <button 
                  onClick={() => setSelectedContactId(null)}
                  className="p-2 -ml-2 text-gray-400 hover:text-[#1E7EC8] transition-colors"
                >
                  <ArrowLeft className="w-6 h-6" />
                </button>
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#1E7EC8] to-[#16BFB3] p-[2px]">
                    <div className="w-full h-full rounded-full bg-white flex items-center justify-center font-bold text-[#1E7EC8] text-sm overflow-hidden">
                      {selectedContact.avatar}
                    </div>
                  </div>
                  {selectedContact.online && (
                    <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full"></div>
                  )}
                </div>
                <div className="flex flex-col">
                  <h3 className="text-sm font-bold text-gray-900 leading-none">{selectedContact.name}</h3>
                  <p className="text-[10px] text-gray-400 font-medium mt-1">
                    {selectedContact.online ? 'Online' : 'Offline'}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-1 relative">
                <button 
                  onClick={() => onStartCall(false, [{ name: selectedContact.name, avatar: selectedContact.avatar }])}
                  className="p-2 text-gray-400 hover:text-[#1E7EC8] transition-colors"
                >
                  <Phone className="w-5 h-5" />
                </button>
                <button className="p-2 text-gray-400 hover:text-[#1E7EC8] transition-colors">
                  <Video className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => setShowMenu(!showMenu)}
                  className="p-2 text-gray-400 hover:text-[#1E7EC8] transition-colors"
                >
                  <MoreVertical className="w-5 h-5" />
                </button>

                {/* Dropdown Menu */}
                {showMenu && (
                  <motion.div 
                    ref={menuRef}
                    initial={{ opacity: 0, scale: 0.95, y: -10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -10 }}
                    className="absolute right-0 top-12 w-48 bg-white rounded-2xl shadow-2xl border border-gray-100 py-2 z-50"
                  >
                    <button 
                      onClick={() => {
                        if (onOpenProfile) {
                          onOpenProfile({
                            id: selectedContact.id.toString(),
                            name: selectedContact.name,
                            username: selectedContact.name.toLowerCase().replace(' ', ''),
                            avatar: `https://ui-avatars.com/api/?name=${selectedContact.name}&background=random`,
                            cover: 'https://picsum.photos/seed/cover/1200/400',
                            bio: 'Digital creator and design enthusiast.',
                            isVerified: true,
                            stats: { posts: 124, connections: 842 }
                          });
                        }
                      }}
                      className="w-full px-4 py-2.5 text-left text-sm font-bold text-gray-700 hover:bg-gray-50 flex items-center space-x-3"
                    >
                      <User className="w-4 h-4 text-[#1E7EC8]" />
                      <span>View Profile</span>
                    </button>
                    <button className="w-full px-4 py-2.5 text-left text-sm font-bold text-gray-700 hover:bg-gray-50 flex items-center space-x-3">
                      <BellOff className="w-4 h-4 text-gray-400" />
                      <span>Mute Notifications</span>
                    </button>
                    <button className="w-full px-4 py-2.5 text-left text-sm font-bold text-gray-700 hover:bg-gray-50 flex items-center space-x-3">
                      <Shield className="w-4 h-4 text-gray-400" />
                      <span>Block User</span>
                    </button>
                    <div className="h-px bg-gray-100 my-1 mx-2" />
                    <button className="w-full px-4 py-2.5 text-left text-sm font-bold text-red-500 hover:bg-red-50 flex items-center space-x-3">
                      <Trash2 className="w-4 h-4" />
                      <span>Delete Chat</span>
                    </button>
                  </motion.div>
                )}
              </div>
            </header>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {selectedContact.messages.map((msg) => (
                <div 
                  key={msg.id} 
                  className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[75%] group`}>
                    <div className={`
                      relative px-4 py-2.5 rounded-[20px] text-sm font-medium shadow-sm
                      ${msg.sender === 'me' 
                        ? 'bg-gradient-to-r from-[#1E7EC8] to-[#1FA4B8] text-white rounded-tr-none' 
                        : 'bg-white text-gray-800 border border-gray-100 rounded-tl-none'}
                    `}>
                      <p className="leading-relaxed">{msg.text}</p>
                    </div>
                    <div className={`flex items-center mt-1 space-x-1 ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                      <span className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">{msg.time}</span>
                      {msg.sender === 'me' && (
                        <span className="text-[#1FA4B8]">
                          {msg.status === 'seen' ? <CheckCheck className="w-3 h-3" /> : <Check className="w-3 h-3" />}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white border-t border-gray-100 pb-6">
              <div className="flex items-end space-x-2">
                <div className="flex-1 bg-gray-50 rounded-[24px] border border-gray-100 p-1 flex items-end">
                  <button className="p-2 text-gray-400 hover:text-[#1FA4B8] transition-colors">
                    <Smile className="w-5 h-5" />
                  </button>
                  <textarea 
                    rows={1}
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSendMessage();
                      }
                    }}
                    placeholder="Type a message..."
                    className="flex-1 bg-transparent border-none focus:ring-0 py-2 text-sm font-medium resize-none max-h-32"
                  />
                  <div className="flex items-center">
                    <button className="p-2 text-gray-400 hover:text-[#1FA4B8] transition-colors">
                      <Paperclip className="w-5 h-5" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-[#1FA4B8] transition-colors">
                      <ImageIcon className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                <button 
                  onClick={handleSendMessage}
                  disabled={!inputText.trim()}
                  className={`w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 ${
                    inputText.trim() 
                      ? 'bg-gradient-to-r from-[#1E7EC8] to-[#16BFB3] text-white shadow-lg scale-100' 
                      : 'bg-gray-100 text-gray-300 scale-95'
                  }`}
                >
                  {inputText.trim() ? <Send className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ChatPage;
