import { useState, useEffect, useCallback } from 'react';
import { X, Heart, Send, ChevronLeft, ChevronRight, Eye } from 'lucide-react';
import { OdnixAvatar } from './OdnixAvatar';
import { motion, AnimatePresence } from 'framer-motion';
import type { Story } from '@/stores/appStore';

interface StoryViewerProps {
  stories: Story[];
  initialIndex: number;
  onClose: () => void;
}

// Each user has 1-3 stories (simulated)
const userStoryCount: Record<string, number> = {};
const getUserStoryCount = (userId: string) => {
  if (!userStoryCount[userId]) {
    userStoryCount[userId] = Math.floor(Math.random() * 3) + 1;
  }
  return userStoryCount[userId];
};

const storyImages = [
  'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=700&fit=crop',
  'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=700&fit=crop',
  'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400&h=700&fit=crop',
  'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=700&fit=crop',
  'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=700&fit=crop',
  'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=700&fit=crop',
  'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=700&fit=crop',
  'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400&h=700&fit=crop',
];

export function StoryViewer({ stories, initialIndex, onClose }: StoryViewerProps) {
  const [currentUserIdx, setCurrentUserIdx] = useState(initialIndex);
  const [currentStoryIdx, setCurrentStoryIdx] = useState(0);
  const [progress, setProgress] = useState(0);
  const [liked, setLiked] = useState(false);
  const [replyText, setReplyText] = useState('');
  const [isPaused, setIsPaused] = useState(false);
  
  const story = stories[currentUserIdx] ?? stories[0];
  const hasStory = Boolean(stories[currentUserIdx]);

  const totalStories = hasStory ? getUserStoryCount(story.userId) : 1;
  const storyImage = storyImages[(currentUserIdx * 3 + currentStoryIdx) % storyImages.length];

  useEffect(() => {
    if (!hasStory) onClose();
  }, [hasStory, onClose]);

  useEffect(() => {
    setProgress(0);
    setLiked(false);
  }, [currentUserIdx, currentStoryIdx]);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          // Go to next story of same user, or next user
          if (currentStoryIdx < totalStories - 1) {
            setCurrentStoryIdx(i => i + 1);
          } else if (currentUserIdx < stories.length - 1) {
            setCurrentUserIdx(i => i + 1);
            setCurrentStoryIdx(0);
          } else {
            onClose();
          }
          return 0;
        }
        return p + 2;
      });
    }, 100);
    return () => clearInterval(interval);
  }, [currentUserIdx, currentStoryIdx, totalStories, stories.length, onClose, isPaused]);

  const goNext = useCallback(() => {
    if (currentStoryIdx < totalStories - 1) {
      setCurrentStoryIdx(i => i + 1);
    } else if (currentUserIdx < stories.length - 1) {
      setCurrentUserIdx(i => i + 1);
      setCurrentStoryIdx(0);
    } else {
      onClose();
    }
    setProgress(0);
  }, [currentStoryIdx, totalStories, currentUserIdx, stories.length, onClose]);

  const goPrev = useCallback(() => {
    if (currentStoryIdx > 0) {
      setCurrentStoryIdx(i => i - 1);
    } else if (currentUserIdx > 0) {
      setCurrentUserIdx(i => i - 1);
      setCurrentStoryIdx(0);
    }
    setProgress(0);
  }, [currentStoryIdx, currentUserIdx]);

  if (!hasStory) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black flex items-center justify-center"
    >
      <div className="relative w-full h-full max-w-lg mx-auto">
        {/* Story image */}
        <AnimatePresence mode="wait">
          <motion.img
            key={`${currentUserIdx}-${currentStoryIdx}`}
            src={storyImage}
            alt=""
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </AnimatePresence>

        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/50" />

        {/* Progress bars — only for THIS user's stories */}
        <div className="absolute top-3 left-3 right-3 flex gap-1.5 z-20">
          {Array.from({ length: totalStories }).map((_, i) => (
            <div key={i} className="h-[2.5px] flex-1 rounded-full bg-white/25 overflow-hidden">
              <motion.div
                className="h-full bg-white rounded-full"
                style={{
                  width: i < currentStoryIdx ? '100%' : i === currentStoryIdx ? `${progress}%` : '0%'
                }}
              />
            </div>
          ))}
        </div>

        {/* Header */}
        <div className="absolute top-8 left-3 right-3 flex items-center justify-between z-20">
          <div className="flex items-center gap-2.5">
            <OdnixAvatar src={story.avatar} alt={story.username} size="sm" />
            <div>
              <p className="text-white font-bold text-[13px] drop-shadow-lg">@{story.username}</p>
              <p className="text-white/50 text-[10px]">{currentStoryIdx + 1} of {totalStories} · Just now</p>
            </div>
          </div>
          <button 
            onClick={onClose} 
            className="w-9 h-9 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center border border-white/10 active:scale-90 transition-transform"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Tap zones */}
        <button
          onClick={goPrev}
          onPointerDown={() => setIsPaused(true)}
          onPointerUp={() => setIsPaused(false)}
          className="absolute left-0 top-0 bottom-0 w-1/3 z-10"
        />
        <button
          onClick={goNext}
          onPointerDown={() => setIsPaused(true)}
          onPointerUp={() => setIsPaused(false)}
          className="absolute right-0 top-0 bottom-0 w-1/3 z-10"
        />

        {/* Views count */}
        <div className="absolute left-3 z-10 flex items-center gap-1.5 text-white/50" style={{ bottom: 'calc(env(safe-area-inset-bottom) + 84px)' }}>
          <Eye className="w-3.5 h-3.5" />
          <span className="text-[11px] font-medium">{Math.floor(Math.random() * 500 + 100)} views</span>
        </div>

        {/* Bottom — reply & like */}
        <div
          className="absolute bottom-0 left-0 right-0 z-20 px-3"
          style={{ paddingBottom: 'max(12px, calc(env(safe-area-inset-bottom) + 12px))' }}
        >
          <div className="flex items-center gap-2">
            <div className="flex-1 bg-white/10 backdrop-blur-md rounded-full px-4 py-2.5 border border-white/10">
              <input
                type="text"
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="Reply to story..."
                className="w-full bg-transparent text-white text-[13px] placeholder:text-white/40 focus:outline-none"
              />
            </div>
            <button
              onClick={() => setLiked(!liked)}
              className="w-11 h-11 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/10 active:scale-90 transition-transform"
            >
              <Heart className={`w-5 h-5 ${liked ? 'text-red-500 fill-red-500' : 'text-white'}`} />
            </button>
            {replyText && (
              <motion.button
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="w-11 h-11 rounded-full bg-primary flex items-center justify-center active:scale-90 transition-transform"
              >
                <Send className="w-4 h-4 text-primary-foreground" />
              </motion.button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
