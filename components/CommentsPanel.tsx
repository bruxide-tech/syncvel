import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, MoreHorizontal, Send, X, CornerDownRight, Copy, Flag, Trash2, Edit2 } from 'lucide-react';

export interface CommentType {
  id: string;
  postId: number;
  user: string;
  handle: string;
  avatar: string;
  content: string;
  time: string;
  likes: number;
  hasLiked: boolean;
  isMine: boolean;
  replies?: CommentType[];
}

interface CommentsPanelProps {
  postId: number;
  onOpenProfile: (user: any, relationship: any) => void;
  onNavigate: (view: any) => void;
}

const MOCK_COMMENTS: Record<number, CommentType[]> = {
  1: [
    {
      id: 'c1',
      postId: 1,
      user: 'Alex Rivera',
      handle: 'arivera',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=arivera',
      content: 'This is exactly what I was looking for today. The aesthetic is so calming.',
      time: '2h ago',
      likes: 12,
      hasLiked: false,
      isMine: false,
      replies: [
        {
          id: 'c1-r1',
          postId: 1,
          user: 'Sarah Mitchell',
          handle: 'sarahm',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarahm',
          content: 'Glad you liked it! It was a great morning.',
          time: '1h ago',
          likes: 3,
          hasLiked: true,
          isMine: false,
        }
      ]
    },
    {
      id: 'c2',
      postId: 1,
      user: 'John Doe',
      handle: 'johndoe',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
      content: 'Incredible lighting.',
      time: '30m ago',
      likes: 0,
      hasLiked: false,
      isMine: true,
    }
  ]
};

const CommentsPanel: React.FC<CommentsPanelProps> = ({ postId, onOpenProfile, onNavigate }) => {
  const [comments, setComments] = useState<CommentType[]>(MOCK_COMMENTS[postId] || []);
  const [inputText, setInputText] = useState('');
  const [replyingTo, setReplyingTo] = useState<{ id: string; user: string } | null>(null);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const handleProfileClick = (comment: CommentType) => {
    if (comment.isMine) {
      onNavigate('profile');
    } else {
      onOpenProfile({
        id: comment.handle,
        name: comment.user,
        username: comment.handle,
        bio: 'Digital creator.',
        avatar: comment.avatar,
        cover: `https://picsum.photos/seed/${comment.handle}cover/800/400`,
        isVerified: false,
        stats: { posts: 42, connections: 120 }
      }, 'PUBLIC');
    }
  };

  const toggleLike = (commentId: string, isReply: boolean = false, parentId?: string) => {
    setComments(prev => prev.map(c => {
      if (!isReply && c.id === commentId) {
        return { ...c, likes: c.hasLiked ? c.likes - 1 : c.likes + 1, hasLiked: !c.hasLiked };
      }
      if (isReply && c.id === parentId && c.replies) {
        return {
          ...c,
          replies: c.replies.map(r => r.id === commentId ? { ...r, likes: r.hasLiked ? r.likes - 1 : r.likes + 1, hasLiked: !r.hasLiked } : r)
        };
      }
      return c;
    }));
  };

  const handleSend = () => {
    if (!inputText.trim()) return;

    const newComment: CommentType = {
      id: Date.now().toString(),
      postId,
      user: 'John Doe',
      handle: 'johndoe',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
      content: inputText.trim(),
      time: 'Just now',
      likes: 0,
      hasLiked: false,
      isMine: true,
    };

    if (replyingTo) {
      setComments(prev => prev.map(c => {
        if (c.id === replyingTo.id) {
          return { ...c, replies: [...(c.replies || []), newComment] };
        }
        return c;
      }));
    } else {
      setComments(prev => [...prev, newComment]);
      setTimeout(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }

    setInputText('');
    setReplyingTo(null);
  };

  const handleDelete = (commentId: string, isReply: boolean = false, parentId?: string) => {
    if (isReply && parentId) {
      setComments(prev => prev.map(c => {
        if (c.id === parentId) {
          return { ...c, replies: c.replies?.filter(r => r.id !== commentId) };
        }
        return c;
      }));
    } else {
      setComments(prev => prev.filter(c => c.id !== commentId));
    }
    setActiveMenu(null);
  };

  const CommentRow: React.FC<{ comment: CommentType, isReply?: boolean, parentId?: string }> = ({ comment, isReply = false, parentId }) => (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex items-start space-x-3 ${isReply ? 'mt-3' : 'mt-5'}`}
    >
      <div 
        onClick={() => handleProfileClick(comment)}
        className={`rounded-full overflow-hidden bg-gray-100 shrink-0 cursor-pointer border border-gray-100 ${isReply ? 'w-8 h-8' : 'w-10 h-10'}`}
      >
        <img src={comment.avatar} alt={comment.user} className="w-full h-full object-cover" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="bg-gray-50 rounded-[20px] rounded-tl-sm p-3 sm:p-4 border border-gray-100/50 relative group">
          <div className="flex items-center justify-between mb-1">
            <p 
              onClick={() => handleProfileClick(comment)}
              className="text-[13px] font-bold text-gray-900 cursor-pointer hover:underline truncate pr-4"
            >
              {comment.user}
            </p>
            <div className="relative">
              <button 
                onClick={() => setActiveMenu(activeMenu === comment.id ? null : comment.id)}
                className="p-1 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-200/50 transition-colors opacity-0 group-hover:opacity-100"
              >
                <MoreHorizontal size={14} />
              </button>
              <AnimatePresence>
                {activeMenu === comment.id && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setActiveMenu(null)} />
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="absolute right-0 top-full mt-1 w-36 bg-white rounded-xl shadow-xl border border-gray-100 z-20 overflow-hidden py-1"
                    >
                      {comment.isMine ? (
                        <>
                          <button className="w-full px-3 py-2 text-left text-xs font-bold text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                            <Edit2 size={12} /> Edit
                          </button>
                          <button 
                            onClick={() => handleDelete(comment.id, isReply, parentId)}
                            className="w-full px-3 py-2 text-left text-xs font-bold text-red-500 hover:bg-red-50 flex items-center gap-2"
                          >
                            <Trash2 size={12} /> Delete
                          </button>
                        </>
                      ) : (
                        <>
                          <button 
                            onClick={() => { navigator.clipboard.writeText(comment.content); setActiveMenu(null); }}
                            className="w-full px-3 py-2 text-left text-xs font-bold text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                          >
                            <Copy size={12} /> Copy Text
                          </button>
                          <button className="w-full px-3 py-2 text-left text-xs font-bold text-red-500 hover:bg-red-50 flex items-center gap-2">
                            <Flag size={12} /> Report
                          </button>
                        </>
                      )}
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>
          <p className="text-sm text-gray-700 leading-relaxed font-medium break-words">
            {comment.content}
          </p>
        </div>
        <div className="flex items-center space-x-4 mt-1.5 ml-2">
          <motion.button 
            whileTap={{ scale: 0.85 }}
            onClick={() => toggleLike(comment.id, isReply, parentId)}
            className={`flex items-center gap-1 text-[11px] font-black uppercase tracking-widest transition-colors ${comment.hasLiked ? 'text-pink-500' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <motion.div
              animate={comment.hasLiked ? { scale: [1, 1.3, 1] } : { scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <Heart size={12} className={comment.hasLiked ? 'fill-current' : ''} />
            </motion.div>
            {comment.likes > 0 && <span>{comment.likes}</span>}
          </motion.button>
          {!isReply && (
            <button 
              onClick={() => {
                setReplyingTo({ id: comment.id, user: comment.user });
                inputRef.current?.focus();
              }}
              className="text-[11px] font-black text-gray-400 uppercase tracking-widest hover:text-[#1FA4B8] transition-colors"
            >
              Reply
            </button>
          )}
          <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">{comment.time}</span>
        </div>

        {/* Nested Replies */}
        {comment.replies && comment.replies.length > 0 && (
          <div className="mt-2 relative">
            <div className="absolute left-[-16px] top-0 bottom-4 w-px bg-gray-100" />
            {comment.replies.map(reply => (
              <div key={reply.id} className="relative">
                <div className="absolute left-[-16px] top-5 w-3 h-px bg-gray-100" />
                <CommentRow comment={reply} isReply parentId={comment.id} />
              </div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );

  return (
    <div className="flex flex-col h-[60vh] sm:h-[500px]">
      <div className="flex-1 overflow-y-auto no-scrollbar pb-4 px-1">
        {comments.length > 0 ? (
          comments.map(comment => (
            <CommentRow key={comment.id} comment={comment} />
          ))
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-center space-y-3 opacity-50">
            <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-400">
              <MoreHorizontal size={24} />
            </div>
            <p className="text-sm font-bold text-gray-500">No comments yet. Be the first!</p>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="pt-3 border-t border-gray-100 bg-white sticky bottom-0">
        <AnimatePresence>
          {replyingTo && (
            <motion.div 
              initial={{ opacity: 0, y: 10, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: 10, height: 0 }}
              className="flex items-center justify-between bg-gray-50 px-4 py-2 rounded-t-xl text-xs font-bold text-gray-500"
            >
              <div className="flex items-center gap-2">
                <CornerDownRight size={14} className="text-[#1FA4B8]" />
                Replying to <span className="text-gray-900">{replyingTo.user}</span>
              </div>
              <button onClick={() => setReplyingTo(null)} className="p-1 hover:bg-gray-200 rounded-full transition-colors">
                <X size={14} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
        <div className={`flex items-center space-x-3 bg-gray-50 p-2 border border-gray-100 ${replyingTo ? 'rounded-b-2xl rounded-t-none' : 'rounded-2xl'}`}>
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#1E7EC8]/20 to-[#16BFB3]/20 flex-shrink-0 flex items-center justify-center font-bold text-[#1E7EC8] text-xs overflow-hidden">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=John" alt="Me" className="w-full h-full object-cover" />
          </div>
          <div className="flex-1 relative">
            <input 
              ref={inputRef}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder="Add a thought..." 
              className="w-full bg-transparent border-none px-2 py-2 text-sm focus:ring-0 font-medium outline-none"
            />
          </div>
          <button 
            onClick={handleSend}
            disabled={!inputText.trim()}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
              inputText.trim() 
              ? 'bg-[#1FA4B8] text-white shadow-md active:scale-95' 
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            <Send size={14} className={inputText.trim() ? 'ml-0.5' : ''} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CommentsPanel;
