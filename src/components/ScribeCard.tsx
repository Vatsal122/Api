import { OdnixAvatar } from './OdnixAvatar';
import type { Scribe } from '@/stores/appStore';
import { Heart, MessageCircle, Repeat2, Bookmark, MoreHorizontal, Flag, UserPlus, Send, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShareSheet } from './ShareSheet';

interface ScribeCardProps {
  scribe: Scribe;
  index: number;
}

function formatCount(n: number): string {
  if (n >= 1000000) return (n / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
  if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
  return n.toString();
}

const ShareArrowIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="2" x2="11" y2="13" />
    <polygon points="22 2 15 22 11 13 2 9 22 2" />
  </svg>
);

function RichText({ text }: { text: string }) {
  const parts = text.split(/(https?:\/\/[^\s]+|#\w+|@\w[\w.]*)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.match(/^https?:\/\//)) {
          return <a key={i} href={part} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline underline-offset-2 break-all">{part}</a>;
        }
        if (part.startsWith('#')) {
          return <span key={i} className="text-primary font-medium cursor-pointer hover:underline">{part}</span>;
        }
        if (part.startsWith('@')) {
          return <span key={i} className="text-primary font-medium cursor-pointer hover:underline">{part}</span>;
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

interface Comment {
  id: string;
  username: string;
  avatar: string;
  text: string;
  time: string;
  likes: number;
  liked: boolean;
  replies: Comment[];
  showReplies: boolean;
}

const initialComments: Comment[] = [
  { id: 'sc1', username: 'sara.ui', avatar: 'https://i.pravatar.cc/100?img=3', text: 'This is amazing! 🔥', time: '2h', likes: 12, liked: false, replies: [], showReplies: false },
  { id: 'sc2', username: 'jaycode', avatar: 'https://i.pravatar.cc/100?img=6', text: 'Great work, keep it up!', time: '1h', likes: 5, liked: false, replies: [], showReplies: false },
  { id: 'sc3', username: 'nina.dev', avatar: 'https://i.pravatar.cc/100?img=7', text: 'Love the design choices here 👌', time: '30m', likes: 8, liked: false, replies: [], showReplies: false },
];

export function ScribeCard({ scribe, index }: ScribeCardProps) {
  const navigate = useNavigate();
  const [liked, setLiked] = useState(scribe.liked);
  const [saved, setSaved] = useState(scribe.saved);
  const [likes, setLikes] = useState(scribe.likes);
  const [showMenu, setShowMenu] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [localComments, setLocalComments] = useState<Comment[]>(initialComments);
  const [isFollowing, setIsFollowing] = useState(false);
  const [replyingTo, setReplyingTo] = useState<string | null>(null);

  const toggleLike = () => {
    setLiked(!liked);
    setLikes(liked ? likes - 1 : likes + 1);
  };

  const toggleCommentLike = (commentId: string, isReply?: boolean, parentId?: string) => {
    setLocalComments(prev => prev.map(c => {
      if (isReply && parentId && c.id === parentId) {
        return { ...c, replies: c.replies.map(r => r.id === commentId ? { ...r, liked: !r.liked, likes: r.liked ? r.likes - 1 : r.likes + 1 } : r) };
      }
      if (c.id === commentId) return { ...c, liked: !c.liked, likes: c.liked ? c.likes - 1 : c.likes + 1 };
      return c;
    }));
  };

  const addComment = () => {
    if (!commentText.trim()) return;
    if (replyingTo) {
      const reply: Comment = {
        id: `r${Date.now()}`, username: 'you', avatar: 'https://i.pravatar.cc/100?img=1',
        text: commentText.trim(), time: 'Now', likes: 0, liked: false, replies: [], showReplies: false,
      };
      setLocalComments(prev => prev.map(c => c.id === replyingTo ? { ...c, replies: [...c.replies, reply], showReplies: true } : c));
      setReplyingTo(null);
    } else {
      setLocalComments(prev => [...prev, {
        id: `sc${Date.now()}`, username: 'you', avatar: 'https://i.pravatar.cc/100?img=1',
        text: commentText.trim(), time: 'Now', likes: 0, liked: false, replies: [], showReplies: false,
      }]);
    }
    setCommentText('');
  };

  const totalComments = localComments.reduce((sum, c) => sum + 1 + c.replies.length, 0);

  return (
    <>
      <motion.article
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.04, duration: 0.25, ease: 'easeOut' }}
        className="bg-card border border-border rounded-2xl mx-3 mb-3 overflow-hidden shadow-card"
      >
        {/* Header */}
        <div className="flex items-center gap-3 px-4 pt-3.5 pb-2">
          <button onClick={() => navigate(`/profile/${scribe.username}`)} className="flex-shrink-0 active:scale-95 transition-transform">
            <OdnixAvatar src={scribe.avatar} alt={scribe.username} size="md" />
          </button>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <button onClick={() => navigate(`/profile/${scribe.username}`)} className="font-bold text-[14px] text-foreground hover:underline truncate">
                {scribe.displayName}
              </button>
              {scribe.userId !== 'u1' && (
                <button
                  onClick={() => setIsFollowing(!isFollowing)}
                  className={`text-[11px] font-bold px-2.5 py-0.5 rounded-md transition-all active:scale-95 flex-shrink-0 ${
                    isFollowing ? 'text-muted-foreground' : 'text-primary'
                  }`}
                >
                  {isFollowing ? 'Following' : 'Follow'}
                </button>
              )}
              <span className="text-[12px] text-muted-foreground shrink-0">· {scribe.createdAt}</span>
            </div>
            <p className="text-[12px] text-muted-foreground -mt-0.5">@{scribe.username}</p>
          </div>
          <div className="relative">
            <button onClick={() => setShowMenu(!showMenu)} className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-muted/80 text-muted-foreground transition-colors active:scale-95">
              <MoreHorizontal className="w-5 h-5" />
            </button>
            <AnimatePresence>
              {showMenu && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: -4 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: -4 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 top-10 z-30 bg-card border border-border rounded-xl shadow-elevated min-w-[160px] overflow-hidden"
                >
                  <button onClick={() => { setIsFollowing(!isFollowing); setShowMenu(false); }} className="w-full flex items-center gap-2.5 px-4 py-3 text-[13px] font-medium hover:bg-muted/60 transition-colors">
                    <UserPlus className="w-4 h-4 text-muted-foreground" /> {isFollowing ? 'Unfollow' : 'Follow'}
                  </button>
                  <div className="border-t border-border" />
                  <button onClick={() => setShowMenu(false)} className="w-full flex items-center gap-2.5 px-4 py-3 text-[13px] font-medium text-destructive hover:bg-muted/60 transition-colors">
                    <Flag className="w-4 h-4" /> Report
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Content */}
        <div className="px-4 pb-2">
          <p className="text-[14.5px] whitespace-pre-wrap leading-[1.6] text-foreground/90">
            <RichText text={scribe.content} />
          </p>
        </div>

        {/* Image */}
        {scribe.image && (
          <div className="px-3 pb-2">
            <img src={scribe.image} alt="" className="rounded-xl w-full max-h-80 object-cover border border-border" />
          </div>
        )}

        {/* Code iframe */}
        {scribe.codeHtml && (
          <div className="px-3 pb-2">
            <div className="rounded-xl border border-border overflow-hidden bg-background">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-muted/60 border-b border-border">
                <div className="flex gap-1">
                  <div className="w-2.5 h-2.5 rounded-full bg-destructive/50" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
                </div>
                <span className="text-[10px] text-muted-foreground font-mono">HTML Preview</span>
              </div>
              <iframe srcDoc={scribe.codeHtml} className="w-full h-[200px] border-none" sandbox="allow-scripts" title="Code preview" />
            </div>
          </div>
        )}

        {/* Action Bar */}
        <div className="flex items-center px-2 py-1.5 mx-3 mb-3 mt-1 rounded-xl bg-muted/40 border border-border/60">
          <button onClick={toggleLike} className="flex items-center gap-1.5 px-3 py-2 rounded-lg hover:bg-background text-muted-foreground hover:text-red-500 transition-all active:scale-95">
            <Heart className={`w-[22px] h-[22px] ${liked ? 'fill-red-500 text-red-500' : ''}`} strokeWidth={1.7} />
            <span className="text-[13px] font-bold">{formatCount(likes)}</span>
          </button>
          <button onClick={() => setShowComments(true)} className="flex items-center gap-1.5 px-3 py-2 rounded-lg hover:bg-background text-muted-foreground hover:text-primary transition-all active:scale-95">
            <MessageCircle className="w-[22px] h-[22px]" strokeWidth={1.7} />
            <span className="text-[13px] font-bold">{formatCount(scribe.comments + totalComments - initialComments.length)}</span>
          </button>
          <button className="flex items-center gap-1.5 px-3 py-2 rounded-lg hover:bg-background text-muted-foreground hover:text-primary transition-all active:scale-95">
            <Repeat2 className="w-[22px] h-[22px]" strokeWidth={1.7} />
            <span className="text-[13px] font-bold">{formatCount(scribe.reposts)}</span>
          </button>
          <div className="flex-1" />
          <button onClick={() => setSaved(!saved)} className="px-2.5 py-2 rounded-lg hover:bg-background text-muted-foreground hover:text-primary transition-all active:scale-95">
            <Bookmark className={`w-[22px] h-[22px] ${saved ? 'fill-primary text-primary' : ''}`} strokeWidth={1.7} />
          </button>
          <button onClick={() => setShowShare(true)} className="px-2.5 py-2 rounded-lg hover:bg-background text-muted-foreground hover:text-foreground transition-all active:scale-95">
            <ShareArrowIcon className="w-[20px] h-[20px]" />
          </button>
        </div>
      </motion.article>

      {/* Share Sheet */}
      <AnimatePresence>
        {showShare && <ShareSheet onClose={() => setShowShare(false)} contentType="scribe" contentPreview={scribe.content} contentImage={scribe.image} contentUsername={scribe.username} contentAvatar={scribe.avatar} />}
      </AnimatePresence>

      {/* Comment Sheet */}
      <AnimatePresence>
        {showComments && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-50" onClick={() => setShowComments(false)}
            />
            <motion.div
              initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed bottom-0 left-0 right-0 z-50 bg-card rounded-t-2xl flex flex-col border-t border-border"
              style={{ maxHeight: '75vh' }}
            >
              <div className="flex justify-center pt-2 pb-1"><div className="w-10 h-1 rounded-full bg-muted-foreground/30" /></div>
              <div className="flex items-center justify-between px-4 py-2 border-b border-border">
                <h3 className="font-bold text-[15px]">Comments</h3>
                <button onClick={() => setShowComments(false)} className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                  <X className="w-4 h-4 text-muted-foreground" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto px-4 py-3 space-y-4">
                {localComments.map((c) => (
                  <div key={c.id}>
                    <div className="flex gap-2.5">
                      <OdnixAvatar src={c.avatar} alt={c.username} size="xs" />
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <button onClick={() => navigate(`/profile/${c.username}`)} className="font-semibold text-[13px] hover:underline">@{c.username}</button>
                          <span className="text-[11px] text-muted-foreground">{c.time}</span>
                        </div>
                        <p className="text-[13px] mt-0.5 text-foreground/80 leading-relaxed">
                          <RichText text={c.text} />
                        </p>
                        <div className="flex items-center gap-4 mt-1.5">
                          <button onClick={() => toggleCommentLike(c.id)} className="flex items-center gap-1 text-muted-foreground hover:text-red-500 transition-colors">
                            <Heart className={`w-3.5 h-3.5 ${c.liked ? 'fill-red-500 text-red-500' : ''}`} />
                            <span className="text-[11px] font-medium">{c.likes}</span>
                          </button>
                          <button onClick={() => { setReplyingTo(c.id); setCommentText(`@${c.username} `); }} className="text-[11px] text-muted-foreground font-medium hover:text-foreground">Reply</button>
                        </div>
                      </div>
                    </div>
                    {/* Replies */}
                    {c.replies.length > 0 && (
                      <div className="ml-10 mt-2">
                        {!c.showReplies ? (
                          <button
                            onClick={() => setLocalComments(prev => prev.map(co => co.id === c.id ? { ...co, showReplies: true } : co))}
                            className="flex items-center gap-1 text-[11px] text-primary font-semibold"
                          >
                            <ChevronDown className="w-3 h-3" /> View {c.replies.length} {c.replies.length === 1 ? 'reply' : 'replies'}
                          </button>
                        ) : (
                          <div className="space-y-3">
                            {c.replies.map(r => (
                              <div key={r.id} className="flex gap-2">
                                <OdnixAvatar src={r.avatar} alt={r.username} size="xs" />
                                <div className="flex-1">
                                  <div className="flex items-center gap-2">
                                    <span className="font-semibold text-[12px]">@{r.username}</span>
                                    <span className="text-[10px] text-muted-foreground">{r.time}</span>
                                  </div>
                                  <p className="text-[12px] mt-0.5 text-foreground/80"><RichText text={r.text} /></p>
                                  <div className="flex items-center gap-4 mt-1">
                                    <button onClick={() => toggleCommentLike(r.id, true, c.id)} className="flex items-center gap-1 text-muted-foreground hover:text-red-500 transition-colors">
                                      <Heart className={`w-3 h-3 ${r.liked ? 'fill-red-500 text-red-500' : ''}`} />
                                      <span className="text-[10px] font-medium">{r.likes}</span>
                                    </button>
                                  </div>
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
              {/* Comment input */}
              <div className="px-4 py-3 border-t border-border bg-card" style={{ paddingBottom: 'max(20px, calc(env(safe-area-inset-bottom) + 64px))' }}>
                {replyingTo && (
                  <div className="flex items-center justify-between mb-2 px-1">
                    <span className="text-[11px] text-muted-foreground">Replying to @{localComments.find(c => c.id === replyingTo)?.username}</span>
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
                  <button onClick={addComment} className="text-primary"><Send className="w-4 h-4" /></button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
