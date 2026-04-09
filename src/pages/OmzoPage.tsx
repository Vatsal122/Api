import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, MessageCircle, Bookmark, MoreVertical, X, Flag, Copyright, Music, ChevronDown, Send, ExternalLink, MessageSquare, Megaphone } from 'lucide-react';
import { OdnixAvatar } from '@/components/OdnixAvatar';
import { ShareSheet } from '@/components/ShareSheet';
import { mockOmzos, mockOmzoComments } from '@/data/mockData';
import { useNavigate } from 'react-router-dom';

const formatCount = (n: number) => {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M';
  if (n >= 1000) return (n / 1000).toFixed(1) + 'K';
  return n.toString();
};

const ShareArrowIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="2" x2="11" y2="13" />
    <polygon points="22 2 15 22 11 13 2 9 22 2" />
  </svg>
);

function RichText({ text }: { text: string }) {
  const parts = text.split(/(https?:\/\/[^\s]+|#\w+|@\w[\w.]*)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.match(/^https?:\/\//)) return <a key={i} href={part} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline break-all">{part}</a>;
        if (part.startsWith('#')) return <span key={i} className="text-blue-400 font-medium">{part}</span>;
        if (part.startsWith('@')) return <span key={i} className="text-blue-400 font-medium">{part}</span>;
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

interface OmzoComment {
  id: string; username: string; avatar: string; text: string; likes: number; time: string;
  liked: boolean; replies: OmzoComment[]; showReplies: boolean;
}

const OmzoPage = () => {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [liked, setLiked] = useState<Record<string, boolean>>({});
  const [saved, setSaved] = useState<Record<string, boolean>>({});
  const [following, setFollowing] = useState<Record<string, boolean>>({});
  const [showMenu, setShowMenu] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [doubleTapHeart, setDoubleTapHeart] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [localComments, setLocalComments] = useState<OmzoComment[]>(
    mockOmzoComments.map(c => ({ ...c, liked: false, replies: [], showReplies: false }))
  );
  const [direction, setDirection] = useState<1 | -1>(1);
  const touchStartY = useRef(0);
  const touchStartTime = useRef(0);
  const isScrolling = useRef(false);
  const lastTap = useRef(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);
const [isPaused, setIsPaused] = useState(false);

  const omzo = mockOmzos[currentIndex];

  const goTo = useCallback((dir: 'up' | 'down') => {
    if (isScrolling.current) return;
    if (dir === 'down' && currentIndex >= mockOmzos.length - 1) return;
    if (dir === 'up' && currentIndex <= 0) return;
    isScrolling.current = true;
    setDirection(dir === 'down' ? 1 : -1);
    setTimeout(() => { isScrolling.current = false; }, 500);
    setCurrentIndex(prev => dir === 'down' ? prev + 1 : prev - 1);
    setShowMenu(false);
    setShowComments(false);
  }, [currentIndex]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartY.current = e.touches[0].clientY;
    touchStartTime.current = Date.now();
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const deltaY = touchStartY.current - e.changedTouches[0].clientY;
    const deltaTime = Date.now() - touchStartTime.current;
    const velocity = Math.abs(deltaY) / deltaTime;
    if (Math.abs(deltaY) > 50 || (Math.abs(deltaY) > 20 && velocity > 0.3)) {
      goTo(deltaY > 0 ? 'down' : 'up');
    }
  };

  const handleWheel = (e: React.WheelEvent) => {
    if (Math.abs(e.deltaY) > 30) goTo(e.deltaY > 0 ? 'down' : 'up');
  };

  const handleDoubleTap = () => {
    const now = Date.now();
    if (now - lastTap.current < 300) {
      setLiked(prev => ({ ...prev, [omzo.id]: true }));
      setDoubleTapHeart(true);
      setTimeout(() => setDoubleTapHeart(false), 800);
    }
    lastTap.current = now;
  };
  const togglePlay = () => {
  if (!videoRef.current) return;

  if (videoRef.current.paused) {
    videoRef.current.play();
    setIsPaused(false);
  } else {
    videoRef.current.pause();
    setIsPaused(true);
  }
};

  const toggleCommentLike = (id: string, isReply?: boolean, parentId?: string) => {
    setLocalComments(prev => prev.map(c => {
      if (isReply && parentId && c.id === parentId) {
        return { ...c, replies: c.replies.map(r => r.id === id ? { ...r, liked: !r.liked, likes: r.liked ? r.likes - 1 : r.likes + 1 } : r) };
      }
      if (c.id === id) return { ...c, liked: !c.liked, likes: c.liked ? c.likes - 1 : c.likes + 1 };
      return c;
    }));
  };

  const addComment = () => {
    if (!commentText.trim()) return;
    const newComment: OmzoComment = {
      id: `oc${Date.now()}`, username: 'you', avatar: 'https://i.pravatar.cc/100?img=1',
      text: commentText.trim(), likes: 0, time: 'Now', liked: false, replies: [], showReplies: false,
    };
    if (replyingTo) {
      setLocalComments(prev => prev.map(c => c.id === replyingTo ? { ...c, replies: [...c.replies, newComment], showReplies: true } : c));
      setReplyingTo(null);
    } else {
      setLocalComments(prev => [...prev, newComment]);
    }
    setCommentText('');
  };

  const slideVariants = {
    enter: (d: number) => ({ y: d > 0 ? '100%' : '-100%', opacity: 0.5 }),
    center: { y: 0, opacity: 1 },
    exit: (d: number) => ({ y: d > 0 ? '-100%' : '100%', opacity: 0.5 }),
  };

  return (
    <div className="h-[100dvh] w-full flex justify-center bg-background overflow-hidden focus:outline-none"
  tabIndex={0}
  onKeyDown={(e) => {
    if (e.key === 'ArrowDown') goTo('down');
    if (e.key === 'ArrowUp') goTo('up');
  }}
  onTouchStart={handleTouchStart}
  onTouchEnd={handleTouchEnd}
  onWheel={handleWheel}
>
      <div className="relative h-[100dvh] w-full max-w-[600px] mx-auto overflow-hidden">
      <AnimatePresence initial={false} custom={direction} mode="popLayout">
        <motion.div
          key={omzo.id}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
          className="absolute inset-0"
          onClick={(e) => {
  handleDoubleTap();
  togglePlay();
}}
        >
          {/* Background image */}
          {omzo.videoUrl ? (
  <video
    ref={videoRef}
    src={omzo.videoUrl}
    className="absolute inset-0 w-full h-full object-cover"
    autoPlay
    loop
    muted
    playsInline
  />
) : (
  <img
    src={omzo.thumbnail}
    className="absolute inset-0 w-full h-full object-cover"
  />
)}
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent via-40% to-black/80" />

          {/* Double-tap heart */}
          <AnimatePresence>
            {doubleTapHeart && (
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 1.5, opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0 flex items-center justify-center pointer-events-none z-30"
              >
                <Heart className="w-24 h-24 text-red-500 fill-red-500 drop-shadow-2xl" />
              </motion.div>
            )}
          </AnimatePresence>
            
          {/* Top bar */}
          <div
            className="absolute top-0 left-0 right-0 z-20 px-4 pb-2 flex items-center justify-between"
            style={{ paddingTop: 'max(12px, env(safe-area-inset-top))' }}
          >
            <span className="text-white font-extrabold text-lg drop-shadow-lg tracking-tight">Omzo</span>
            <button
              onClick={(e) => { e.stopPropagation(); setShowMenu(!showMenu); }}
              className="w-9 h-9 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center border border-white/20"
            >
              <MoreVertical className="w-[18px] h-[18px] text-white" />
            </button>
          </div>

          {/* Dropdown menu */}
          <AnimatePresence>
            {showMenu && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="absolute top-14 right-4 z-30 bg-black/80 backdrop-blur-xl rounded-2xl border border-white/15 overflow-hidden min-w-[170px] shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <button onClick={() => setShowMenu(false)} className="w-full flex items-center gap-3 px-4 py-3.5 text-white text-[13px] font-medium active:bg-white/10">
                  <Flag className="w-4 h-4 text-white/60" /> Report
                </button>
                <button onClick={() => setShowMenu(false)} className="w-full flex items-center gap-3 px-4 py-3.5 text-white text-[13px] font-medium active:bg-white/10 border-t border-white/10">
                  <Copyright className="w-4 h-4 text-white/60" /> Copyright Info
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Right side action rail */}
          <div
            className="absolute right-3 z-20 flex flex-col items-center gap-5"
            style={{ bottom: "120px" }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Like */}
            <button
              onClick={() => setLiked(prev => ({ ...prev, [omzo.id]: !prev[omzo.id] }))}
              className="flex flex-col items-center gap-1 active:scale-110 transition-transform"
            >
              <div className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center border border-white/20">
                <Heart className={`w-6 h-6 ${liked[omzo.id] ? 'text-red-500 fill-red-500' : 'text-white'}`} strokeWidth={2} />
              </div>
              <span className="text-white text-[11px] font-bold drop-shadow">{formatCount(omzo.likes + (liked[omzo.id] ? 1 : 0))}</span>
            </button>

            {/* Comment */}
            <button
              onClick={() => setShowComments(true)}
              className="flex flex-col items-center gap-1 active:scale-110 transition-transform"
            >
              <div className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center border border-white/20">
                <MessageCircle className="w-6 h-6 text-white" strokeWidth={2} />
              </div>
              <span className="text-white text-[11px] font-bold drop-shadow">{formatCount(omzo.comments)}</span>
            </button>

            {/* Bookmark */}
            <button
              onClick={() => setSaved(prev => ({ ...prev, [omzo.id]: !prev[omzo.id] }))}
              className="flex flex-col items-center gap-1 active:scale-110 transition-transform"
            >
              <div className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center border border-white/20">
                <Bookmark className={`w-6 h-6 ${saved[omzo.id] ? 'text-yellow-400 fill-yellow-400' : 'text-white'}`} strokeWidth={2} />
              </div>
            </button>

            {/* Share */}
            <button
              onClick={() => setShowShare(true)}
              className="flex flex-col items-center gap-1 active:scale-110 transition-transform"
            >
              <div className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center border border-white/20">
                <ShareArrowIcon className="w-5 h-5 text-white" />
              </div>
              <span className="text-white text-[11px] font-bold drop-shadow">{formatCount(omzo.shares)}</span>
            </button>
          </div>

          {/* Bottom user info */}
          <div
            className="absolute bottom-[70px] md:bottom-2 left-0 right-[72px] z-10 px-4"
            style={{ paddingBottom: 'max(8px, env(safe-area-inset-bottom))' }}
          >
            {/* Sponsored label for ads */}
            {omzo.isAd && (
              <div className="flex items-center gap-1.5 mb-1">
                <Megaphone className="w-3 h-3 text-white/60" />
                <span className="text-[10px] text-white/60 font-semibold uppercase tracking-wider">Sponsored</span>
              </div>
            )}

            <div className="flex items-center gap-2.5 mb-2.5">
              <button onClick={(e) => { e.stopPropagation(); navigate(`/profile/${omzo.username}`); }}>
                <OdnixAvatar src={omzo.avatar} alt={omzo.username} size="sm" />
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); navigate(`/profile/${omzo.username}`); }}
                className="text-white font-bold text-[14px] drop-shadow-lg"
              >
                @{omzo.username}
              </button>
              {!omzo.isAd && (
                !following[omzo.userId] ? (
                  <button
                    onClick={(e) => { e.stopPropagation(); setFollowing(prev => ({ ...prev, [omzo.userId]: true })); }}
                    className="px-3.5 py-1 bg-white text-black text-[11px] font-bold rounded-lg active:scale-95 transition-transform"
                  >
                    Follow
                  </button>
                ) : (
                  <span className="text-white/50 text-[11px] font-medium px-2.5 py-0.5 rounded-lg border border-white/20">Following</span>
                )
              )}
            </div>
            <p className="text-white/90 text-[13px] leading-relaxed drop-shadow break-words whitespace-normal  mb-2">
              <RichText text={omzo.caption} />
            </p>

            {/* Ad CTA buttons */}
            {omzo.isAd && omzo.adData && (
              <div className="flex items-center gap-2 mb-2.5" onClick={(e) => e.stopPropagation()}>
                {(omzo.adData.ctaType === 'link' || omzo.adData.ctaType === 'both') && (
                  <a
                    href={omzo.adData.ctaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2.5 bg-white text-black text-[12px] font-bold rounded-xl active:scale-95 transition-transform flex-1 justify-center"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    {omzo.adData.ctaLabel || 'Open Link'}
                  </a>
                )}
                {(omzo.adData.ctaType === 'message' || omzo.adData.ctaType === 'both') && (
                  <button
                    onClick={() => navigate('/chat/c1')}
                    className="flex items-center gap-2 px-4 py-2.5 bg-white/15 backdrop-blur-sm text-white text-[12px] font-bold rounded-xl border border-white/25 active:scale-95 transition-transform flex-1 justify-center"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    {omzo.adData.messageLabel || 'Message'}
                  </button>
                )}
              </div>
            )}

            {!omzo.isAd && (
              <div className="flex items-center gap-2 text-white/40">
                <Music className="w-3 h-3" />
                <span className="text-[10px] truncate">Original Audio — {omzo.displayName}</span>
              </div>
            )}
          </div>
          {isPaused && (
  <div className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none">
    <div className="w-20 h-20 rounded-full bg-black/50 flex items-center justify-center">
      <div className="w-0 h-0 border-l-[20px] border-l-white border-y-[12px] border-y-transparent ml-1" />
    </div>
  </div>
)}
        </motion.div>
      </AnimatePresence>
      </div>

      {/* Share Sheet */}
      <AnimatePresence>
        {showShare && (
          <ShareSheet
            onClose={() => setShowShare(false)}
            contentType="omzo"
            contentImage={omzo.thumbnail}
            contentUsername={omzo.username}
            contentAvatar={omzo.avatar}
          />
        )}
      </AnimatePresence>

      {/* Comments Sheet */}
      <AnimatePresence>
        {showComments && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/50 z-40"
              onClick={() => setShowComments(false)}
            />
            <motion.div
              initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="absolute bottom-0 left-0 right-0 z-50 bg-card rounded-t-2xl max-h-[75dvh] min-h-[50dvh] flex flex-col border-t border-border"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-center pt-2 pb-1">
                <div className="w-10 h-1 rounded-full bg-muted-foreground/30" />
              </div>
              <div className="flex items-center justify-between px-4 py-2 border-b border-border">
                <h3 className="font-bold text-[15px]">{formatCount(omzo.comments)} comments</h3>
                <button
                  onClick={() => setShowComments(false)}
                  className="w-8 h-8 rounded-full bg-muted flex items-center justify-center"
                >
                  <X className="w-4 h-4 text-muted-foreground" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto px-4 py-3 space-y-4">
                {localComments.map((comment) => (
                  <div key={comment.id}>
                    <div className="flex gap-2.5">
                      <OdnixAvatar src={comment.avatar} alt={comment.username} size="xs" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-[13px]">@{comment.username}</span>
                          <span className="text-[11px] text-muted-foreground">{comment.time}</span>
                        </div>
                        <p className="text-[13px] mt-0.5 text-foreground/80 leading-relaxed">
                          <RichText text={comment.text} />
                        </p>
                        <div className="flex items-center gap-4 mt-1.5">
                          <button
                            onClick={() => toggleCommentLike(comment.id)}
                            className="flex items-center gap-1 text-muted-foreground hover:text-red-500 transition-colors"
                          >
                            <Heart className={`w-3.5 h-3.5 ${comment.liked ? 'fill-red-500 text-red-500' : ''}`} />
                            <span className="text-[11px] font-medium">{comment.likes}</span>
                          </button>
                          <button
                            onClick={() => { setReplyingTo(comment.id); setCommentText(`@${comment.username} `); }}
                            className="text-[11px] text-muted-foreground font-medium hover:text-foreground"
                          >
                            Reply
                          </button>
                        </div>
                      </div>
                    </div>
                    {comment.replies.length > 0 && (
                      <div className="ml-10 mt-2">
                        {!comment.showReplies ? (
                          <button
                            onClick={() => setLocalComments(prev => prev.map(c => c.id === comment.id ? { ...c, showReplies: true } : c))}
                            className="flex items-center gap-1 text-[11px] text-primary font-semibold"
                          >
                            <ChevronDown className="w-3 h-3" /> View {comment.replies.length} {comment.replies.length === 1 ? 'reply' : 'replies'}
                          </button>
                        ) : (
                          <div className="space-y-3">
                            {comment.replies.map(r => (
                              <div key={r.id} className="flex gap-2">
                                <OdnixAvatar src={r.avatar} alt={r.username} size="xs" />
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center gap-2">
                                    <span className="font-semibold text-[12px]">@{r.username}</span>
                                    <span className="text-[10px] text-muted-foreground">{r.time}</span>
                                  </div>
                                  <p className="text-[12px] mt-0.5 text-foreground/80">
                                    <RichText text={r.text} />
                                  </p>
                                  <button
                                    onClick={() => toggleCommentLike(r.id, true, comment.id)}
                                    className="flex items-center gap-1 mt-1 text-muted-foreground hover:text-red-500 transition-colors"
                                  >
                                    <Heart className={`w-3 h-3 ${r.liked ? 'fill-red-500 text-red-500' : ''}`} />
                                    <span className="text-[10px] font-medium">{r.likes}</span>
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <div className="px-4 py-3 border-t border-border" style={{ paddingBottom: 'max(14px, calc(env(safe-area-inset-bottom) + 12px))' }}>
                {replyingTo && (
                  <div className="flex items-center justify-between mb-2 px-1">
                    <span className="text-[11px] text-muted-foreground">
                      Replying to @{localComments.find(c => c.id === replyingTo)?.username}
                    </span>
                    <button onClick={() => { setReplyingTo(null); setCommentText(''); }} className="text-[11px] text-primary font-semibold">Cancel</button>
                  </div>
                )}
                <div className="flex items-center gap-2 bg-muted rounded-xl px-3.5 py-2.5">
                  <input
                    type="text"
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter') addComment(); }}
                    placeholder={replyingTo ? 'Write a reply...' : 'Add a comment...'}
                    className="flex-1 bg-transparent text-[13px] placeholder:text-muted-foreground focus:outline-none"
                  />
                  <button onClick={addComment} className="text-primary font-semibold">
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default OmzoPage;
