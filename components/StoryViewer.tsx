import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

interface Story {
  id: string;
  type: 'image' | 'video';
  url: string;
  duration?: number; // in seconds
}

interface UserStory {
  userId: string;
  name: string;
  avatar: string;
  stories: Story[];
}

interface StoryViewerProps {
  userStories: UserStory[];
  initialUserIndex: number;
  onClose: () => void;
  onStoryViewed: (userId: string, storyId: string) => void;
}

const StoryViewer: React.FC<StoryViewerProps> = ({ userStories, initialUserIndex, onClose, onStoryViewed }) => {
  const [currentUserIndex, setCurrentUserIndex] = useState(initialUserIndex);
  const [currentStoryIndex, setCurrentStoryIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);

  const currentUser = userStories[currentUserIndex];
  const currentStory = currentUser?.stories[currentStoryIndex];
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressInterval = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!currentStory) return;

    setProgress(0);
    onStoryViewed(currentUser.userId, currentStory.id);

    if (currentStory.type === 'image') {
      const duration = (currentStory.duration || 5) * 1000;
      const step = 50; // update every 50ms
      const increment = (step / duration) * 100;

      if (!isPaused) {
        progressInterval.current = setInterval(() => {
          setProgress(prev => {
            if (prev >= 100) {
              handleNext();
              return 100;
            }
            return prev + increment;
          });
        }, step);
      }
    } else if (currentStory.type === 'video' && videoRef.current) {
      if (!isPaused) {
        videoRef.current.play().catch(console.error);
      } else {
        videoRef.current.pause();
      }
    }

    return () => {
      if (progressInterval.current) clearInterval(progressInterval.current);
    };
  }, [currentUserIndex, currentStoryIndex, isPaused, currentStory]);

  const handleVideoTimeUpdate = () => {
    if (videoRef.current && !isPaused) {
      const current = videoRef.current.currentTime;
      const total = videoRef.current.duration;
      if (total > 0) {
        setProgress((current / total) * 100);
      }
    }
  };

  const handleVideoEnded = () => {
    handleNext();
  };

  const handleNext = () => {
    if (currentStoryIndex < currentUser.stories.length - 1) {
      setCurrentStoryIndex(prev => prev + 1);
    } else if (currentUserIndex < userStories.length - 1) {
      setCurrentUserIndex(prev => prev + 1);
      setCurrentStoryIndex(0);
    } else {
      onClose();
    }
  };

  const handlePrev = () => {
    if (currentStoryIndex > 0) {
      setCurrentStoryIndex(prev => prev - 1);
    } else if (currentUserIndex > 0) {
      setCurrentUserIndex(prev => prev - 1);
      setCurrentStoryIndex(userStories[currentUserIndex - 1].stories.length - 1);
    }
  };

  if (!currentUser || !currentStory) return null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="fixed inset-0 z-[200] bg-black flex flex-col"
        onPointerDown={() => setIsPaused(true)}
        onPointerUp={() => setIsPaused(false)}
        onPointerLeave={() => setIsPaused(false)}
      >
        {/* Progress Bars */}
        <div className="absolute top-0 left-0 right-0 z-10 flex space-x-1 p-4 pt-12 bg-gradient-to-b from-black/50 to-transparent pointer-events-none">
          {currentUser.stories.map((story, idx) => (
            <div key={story.id} className="h-1 flex-1 bg-white/30 rounded-full overflow-hidden">
              <div 
                className="h-full bg-white transition-all duration-75 ease-linear"
                style={{ 
                  width: idx === currentStoryIndex ? `${progress}%` : idx < currentStoryIndex ? '100%' : '0%' 
                }}
              />
            </div>
          ))}
        </div>

        {/* Header */}
        <div className="absolute top-16 left-0 right-0 z-10 flex items-center justify-between px-4 pointer-events-none">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full overflow-hidden border border-white/20">
              <img src={currentUser.avatar} alt={currentUser.name} className="w-full h-full object-cover" />
            </div>
            <span className="text-white font-bold text-sm shadow-sm">{currentUser.name}</span>
          </div>
          <button onClick={(e) => { e.stopPropagation(); onClose(); }} className="p-2 text-white/80 hover:text-white pointer-events-auto">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Media Content */}
        <div className="flex-1 relative flex items-center justify-center bg-black">
          {currentStory.type === 'image' ? (
            <img 
              src={currentStory.url} 
              alt="Story" 
              className="w-full h-full object-contain"
            />
          ) : (
            <video 
              ref={videoRef}
              src={currentStory.url}
              className="w-full h-full object-contain"
              onTimeUpdate={handleVideoTimeUpdate}
              onEnded={handleVideoEnded}
              playsInline
              muted={false}
            />
          )}

          {/* Navigation Areas */}
          <div className="absolute inset-y-0 left-0 w-1/3" onClick={(e) => { e.stopPropagation(); handlePrev(); }} />
          <div className="absolute inset-y-0 right-0 w-1/3" onClick={(e) => { e.stopPropagation(); handleNext(); }} />
        </div>

      </motion.div>
    </AnimatePresence>
  );
};

export default StoryViewer;
