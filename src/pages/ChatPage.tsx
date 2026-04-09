import { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Send, ImagePlus, Smile, Phone, Video, Flag, Ban, Check, X, Shield, Maximize2, Clock, FileUp, Wifi, ChevronDown, Paperclip, Eye, Lock, Clapperboard, FileText } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { OdnixAvatar } from '@/components/OdnixAvatar';
import { mockChats, mockChatMessages } from '@/data/mockData';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '@/stores/appStore';

const EMPTY_SHARED_MESSAGES: any[] = [];

// --- Sub-components ---

function ChatHeader({ chat, chatId, onBack, getChatUsername }: { chat: any; chatId: string; onBack: () => void; getChatUsername: () => string }) {
  const navigate = useNavigate();
  return (
    <header className="sticky top-0 z-40 flex-shrink-0 bg-card/95 backdrop-blur-md border-b border-border px-3 md:px-6 flex items-center gap-2.5"
      style={{ paddingTop: 'max(10px, env(safe-area-inset-top))', paddingBottom: '10px' }}>
      <button onClick={onBack} className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-muted transition-colors active:scale-95 flex-shrink-0 border border-border">
        <ArrowLeft className="w-4 h-4 text-foreground" />
      </button>
      <button onClick={() => { const u = getChatUsername(); if (u) navigate(`/profile/${u}`); }} className="flex items-center gap-2.5 flex-1 min-w-0">
        <OdnixAvatar src={chat.avatar} alt={chat.name} size="sm" online={chat.online} />
        <div className="min-w-0">
          <p className="font-bold text-[14px] truncate text-left text-foreground">{chat.name}</p>
          <div className="flex items-center gap-1.5">
            <div className={`w-1.5 h-1.5 rounded-full ${chat.online ? 'bg-green-500' : 'bg-muted-foreground/40'}`} />
            <p className="text-[11px] text-muted-foreground text-left">{chat.online ? 'Online' : 'Last seen recently'}</p>
          </div>
        </div>
      </button>
      <div className="flex items-center gap-1 flex-shrink-0">
        <button onClick={() => navigate(`/call/${chatId}?type=voice`)} className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-muted transition-colors active:scale-95 border border-border">
          <Phone className="w-4 h-4 text-muted-foreground" />
        </button>
        <button onClick={() => navigate(`/call/${chatId}?type=video`)} className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-muted transition-colors active:scale-95 border border-border">
          <Video className="w-4 h-4 text-muted-foreground" />
        </button>
      </div>
    </header>
  );
}

function MessageBubble({ msg, isConsecutive, showSender, isSelected, onSelect, onMediaOpen, onNavigate }: any) {
  const isShared = Boolean(msg.sharedContent);
  const sc = msg.sharedContent;

  const ownBubble = 'bg-primary text-primary-foreground';
  const otherBubble = 'bg-card text-foreground border border-border';

  return (
    <div className={isConsecutive ? 'mt-0.5' : 'mt-3'}>
      <div className={`flex ${msg.isOwn ? 'justify-end' : 'justify-start'}`} onClick={() => onSelect(msg.id)}>
        <div className={`max-w-[420px] flex flex-col ${msg.isOwn ? 'items-end' : 'items-start'}`}>
          {showSender && <span className="text-[11px] text-primary font-semibold ml-3 mb-0.5">{msg.senderName}</span>}
          <div className={`rounded-2xl overflow-hidden shadow-sm ${
            msg.isOwn
              ? `${ownBubble} ${isConsecutive ? 'rounded-tr-md' : 'rounded-br-md'}`
              : `${otherBubble} ${isConsecutive ? 'rounded-tl-md' : 'rounded-bl-md'}`
          }`}>
            {/* One-time view message */}
            {msg.oneTimeView && !msg.viewed && (
              <button onClick={(e) => { e.stopPropagation(); onMediaOpen(msg.image || msg.text, msg.id); }}
                className="flex items-center gap-3 px-4 py-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${msg.isOwn ? 'bg-white/20' : 'bg-primary/10'}`}>
                  <Eye className={`w-5 h-5 ${msg.isOwn ? 'text-white' : 'text-primary'}`} />
                </div>
                <div className="text-left">
                  <p className="text-[13px] font-semibold">{msg.image ? 'Photo' : 'Message'}</p>
                  <p className="text-[11px] opacity-60 flex items-center gap-1"><Clock className="w-3 h-3" /> Tap to view once</p>
                </div>
              </button>
            )}
            {msg.oneTimeView && msg.viewed && (
              <div className="flex items-center gap-2 px-4 py-3 opacity-40">
                <Eye className="w-4 h-4" />
                <span className="text-[12px] italic">Opened</span>
              </div>
            )}
            {/* P2P transfer message */}
            {msg.p2pTransfer && (
              <div className="px-4 py-3 min-w-[220px]">
                <div className="flex items-center gap-2.5 mb-2">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${msg.isOwn ? 'bg-white/15' : 'bg-primary/10'}`}>
                    <Wifi className={`w-4 h-4 ${msg.isOwn ? 'text-white' : 'text-primary'}`} />
                  </div>
                  <div>
                    <p className="text-[13px] font-semibold">P2P File Transfer</p>
                    <p className="text-[11px] opacity-60">{msg.p2pTransfer.fileName} · {msg.p2pTransfer.fileSize}</p>
                  </div>
                </div>
                {msg.p2pTransfer.status === 'pending' && !msg.isOwn && (
                  <div className="flex gap-2 mt-2">
                    <button className="flex-1 py-2 bg-primary text-primary-foreground text-[12px] font-bold rounded-xl active:scale-95 transition-transform">Accept</button>
                    <button className="flex-1 py-2 bg-muted text-foreground text-[12px] font-bold rounded-xl border border-border active:scale-95 transition-transform">Decline</button>
                  </div>
                )}
                {msg.p2pTransfer.status === 'pending' && msg.isOwn && (
                  <div className="flex items-center gap-1.5 mt-1.5">
                    <div className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
                    <span className="text-[11px] opacity-60">Waiting for acceptance...</span>
                  </div>
                )}
                {msg.p2pTransfer.status === 'transferring' && (
                  <div className="mt-2">
                    <div className="h-1.5 bg-white/15 rounded-full overflow-hidden">
                      <div className="h-full bg-white/80 rounded-full animate-pulse" style={{ width: '60%' }} />
                    </div>
                    <span className="text-[10px] opacity-60 mt-1 block">Transferring…</span>
                  </div>
                )}
                {msg.p2pTransfer.status === 'completed' && (
                  <div className="flex items-center gap-1.5 mt-1.5">
                    <Check className="w-3.5 h-3.5 text-green-400" />
                    <span className="text-[11px] opacity-60">Transfer complete</span>
                  </div>
                )}
              </div>
            )}

            {/* Shared Omzo — tappable to navigate */}
            {isShared && sc.type === 'omzo' && (
              <button onClick={(e) => { e.stopPropagation(); onNavigate('/omzo'); }} className="w-[220px] text-left block">
                {sc.thumbnail ? (
                  <div className="relative">
                    <img src={sc.thumbnail} alt="" className="w-full h-[280px] object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/50" />
                    <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1.5 bg-black/40 backdrop-blur-sm rounded-lg px-2 py-1">
                      <Clapperboard className="w-3 h-3 text-white" />
                      <span className="text-white text-[10px] font-bold">Omzo</span>
                    </div>
                    {sc.username && (
                      <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 bg-black/40 backdrop-blur-sm rounded-lg px-2 py-1">
                        {sc.avatar && <img src={sc.avatar} alt="" className="w-4 h-4 rounded-full object-cover" />}
                        <span className="text-white text-[10px] font-semibold">@{sc.username}</span>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="px-4 py-3 flex items-center gap-2.5">
                    <Clapperboard className={`w-5 h-5 ${msg.isOwn ? 'text-white/80' : 'text-primary'}`} />
                    <span className="text-[13px] font-semibold">Shared an Omzo</span>
                  </div>
                )}
              </button>
            )}

            {/* Shared Scribe — tappable to navigate */}
            {isShared && sc.type === 'scribe' && (
              <button onClick={(e) => { e.stopPropagation(); onNavigate('/explore'); }} className="w-[270px] text-left block">
                <div className="px-3 pt-3 pb-2 flex items-center gap-2.5">
                  {sc.avatar && (
                    <img src={sc.avatar} alt="" className="w-7 h-7 rounded-full object-cover flex-shrink-0 border border-border" />
                  )}
                  <span className={`text-[12px] font-bold truncate ${msg.isOwn ? 'text-white/90' : 'text-foreground'}`}>
                    @{sc.username || 'user'}
                  </span>
                  <div className={`ml-auto px-2 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-wider ${
                    msg.isOwn ? 'bg-white/15 text-white/70' : 'bg-muted text-muted-foreground'
                  }`}>
                    Scribe
                  </div>
                </div>
                {sc.content && (
                  <p className={`px-3 pb-2 text-[13px] leading-snug line-clamp-3 ${
                    msg.isOwn ? 'text-white/85' : 'text-foreground/80'
                  }`}>
                    {sc.content}
                  </p>
                )}
                {sc.image && (
                  <div className="w-full">
                    <img src={sc.image} alt="" className="w-full h-[150px] object-cover" />
                  </div>
                )}
              </button>
            )}

            {/* Normal message */}
            {!msg.oneTimeView && !msg.p2pTransfer && !isShared && msg.image && (
              <button onClick={(e) => { e.stopPropagation(); onMediaOpen(msg.image); }} className="relative group">
                <img src={msg.image} alt="" className="w-full max-w-[260px] object-cover rounded-sm" />
                <div className="absolute inset-0 bg-black/0 group-active:bg-black/10 transition-colors flex items-center justify-center opacity-0 group-active:opacity-100">
                  <Maximize2 className="w-6 h-6 text-white drop-shadow-lg" />
                </div>
              </button>
            )}
            {!msg.oneTimeView && !msg.p2pTransfer && !isShared && msg.text && (
              <p className="px-3.5 py-2 text-[14px] leading-relaxed whitespace-pre-wrap">{msg.text}</p>
            )}
          </div>
          <div className="flex items-center gap-1 mt-0.5 px-1">
            <span className="text-[10px] text-muted-foreground">{msg.time}</span>
            {msg.isOwn && (
              <Check className="w-3 h-3 text-primary/60" />
            )}
          </div>
        </div>
      </div>
      <AnimatePresence>
        {isSelected && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
            className={`flex gap-1.5 mt-1 mb-1 ${msg.isOwn ? 'justify-end pr-2' : 'justify-start pl-2'}`}>
            <button onClick={() => onSelect(null)} className="flex items-center gap-1 px-2.5 py-1.5 bg-card border border-border rounded-xl text-[11px] font-medium text-destructive hover:bg-destructive/10 transition-colors shadow-sm">
              <Flag className="w-3 h-3" /> Report
            </button>
            {!msg.isOwn && (
              <button onClick={() => onSelect(null)} className="flex items-center gap-1 px-2.5 py-1.5 bg-card border border-border rounded-xl text-[11px] font-medium text-destructive hover:bg-destructive/10 transition-colors shadow-sm">
                <Ban className="w-3 h-3" /> Block
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// --- Main Page ---

const ChatPage = ({
  chatId: propChatId,
  onBack,
}: {
  chatId?: string;
  onBack?: () => void;
}) => {
  const navigate = useNavigate();
  const { chatId: routeChatId } = useParams();
  const chatId = String(propChatId || routeChatId || '');
  const chat = mockChats.find(c => String(c.id) === String(chatId));
const messages = mockChatMessages[chatId as keyof typeof mockChatMessages] ?? [];
  const chatKey = chatId || '';
  const sharedMessages = useAppStore((s) => s.sharedMessages[chatKey] ?? EMPTY_SHARED_MESSAGES);
  const allMessages = [...messages, ...sharedMessages];
  const [text, setText] = useState('');
  const [localMessages, setLocalMessages] = useState<any[]>([]);
  const [pastedImages, setPastedImages] = useState<string[]>([]);
  const [selectedMsgId, setSelectedMsgId] = useState<string | null>(null);
  const [showNewContactBanner, setShowNewContactBanner] = useState(true);
  const [contactAccepted, setContactAccepted] = useState(false);
  const [fullscreenMedia, setFullscreenMedia] = useState<string | null>(null);
  const [showAttachMenu, setShowAttachMenu] = useState(false);
  const [oneTimeMode, setOneTimeMode] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const bottomAnchorRef = useRef<HTMLDivElement>(null);

  const isNewContact = !contactAccepted && allMessages.length > 0 && allMessages.every(m => !m.isOwn);

  // Re-sync when shared messages arrive
  useEffect(() => {
  const merged = [...messages, ...sharedMessages];
  setLocalMessages(merged);
}, [chatId]);
  useEffect(() => {
    bottomAnchorRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [localMessages]);

  useEffect(() => {
    bottomAnchorRef.current?.scrollIntoView({ behavior: 'instant' as ScrollBehavior });
  }, []);

  const handleSend = () => {
    if (!text.trim() && pastedImages.length === 0) return;
    const newMsgs = [...localMessages];
    if (pastedImages.length > 0) {
      pastedImages.forEach(img => {
        if (oneTimeMode) {
          newMsgs.push({ id: `m${Date.now()}${Math.random()}`, senderId: 'u1', image: img, time: 'Now', isOwn: true, oneTimeView: true, viewed: false });
        } else {
          newMsgs.push({ id: `m${Date.now()}${Math.random()}`, senderId: 'u1', image: img, time: 'Now', isOwn: true });
        }
      });
      setPastedImages([]);
    }
    if (text.trim()) {
      if (oneTimeMode) {
        newMsgs.push({ id: `m${Date.now()}`, senderId: 'u1', text: text.trim(), time: 'Now', isOwn: true, oneTimeView: true, viewed: false });
      } else {
        newMsgs.push({ id: `m${Date.now()}`, senderId: 'u1', text: text.trim(), time: 'Now', isOwn: true });
      }
    }
    setLocalMessages(newMsgs);
    setText('');
    setOneTimeMode(false);
    if (textareaRef.current) textareaRef.current.style.height = 'auto';
  };

  const handleP2PTransfer = () => {
    setShowAttachMenu(false);
    const newMsg = {
      id: `m${Date.now()}`, senderId: 'u1', time: 'Now', isOwn: true,
      p2pTransfer: { fileName: 'project_files.zip', fileSize: '2.4 GB', status: 'pending' as const },
    };
    setLocalMessages(prev => [...prev, newMsg]);
  };

  const handleNormalFile = () => {
    setShowAttachMenu(false);
    // Trigger file picker simulation
    const newMsg = {
      id: `m${Date.now()}`, senderId: 'u1', time: 'Now', isOwn: true,
      text: '📎 document.pdf (2.1 MB)',
    };
    setLocalMessages(prev => [...prev, newMsg]);
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    const items = e.clipboardData.items;
    for (let i = 0; i < items.length; i++) {
      if (items[i].type.startsWith('image/')) {
        e.preventDefault();
        const blob = items[i].getAsFile();
        if (blob) {
          const reader = new FileReader();
          reader.onload = (ev) => {
            if (ev.target?.result) setPastedImages(prev => [...prev, ev.target!.result as string]);
          };
          reader.readAsDataURL(blob);
        }
      }
    }
  };

  const handleTextareaInput = () => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 120) + 'px';
    }
  };

  const getChatUsername = () => {
    const nameToUsername: Record<string, string> = {
      'Alex Chen': 'alex_dev', 'Sara Kim': 'sara.ui', 'Mike Torres': 'mike_tsx',
      'Rina Patel': 'rina.art', 'Jay Walker': 'jaycode', 'Nina Roberts': 'nina.dev',
    };
    return nameToUsername[chat?.name || ''] || '';
  };

  const handleMediaOpen = (media: string, msgId?: string) => {
    if (msgId) {
      // Mark one-time view as viewed
      setLocalMessages(prev => prev.map(m => m.id === msgId ? { ...m, viewed: true } : m));
    }
    setFullscreenMedia(media);
  };

  if (!chat) {
    return (
      <div className="flex items-center justify-center h-[100dvh] bg-background">
        <p className="text-muted-foreground">Chat not found</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full w-full md:max-w-none max-w-[720px] bg-background relative md:mx-0 mx-auto">
  <ChatHeader
  chat={chat}
  chatId={chatId || ''}
  onBack={() => {
    if (onBack) onBack();
    else navigate(-1);
  }}
  getChatUsername={getChatUsername}
/>

      {/* New contact banner */}
      <AnimatePresence>
        {isNewContact && showNewContactBanner && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="flex-shrink-0 bg-primary/5 border-b border-border overflow-hidden">
            <div className="px-4 py-3 flex items-center gap-3">
              <Shield className="w-5 h-5 text-primary flex-shrink-0" />
              <p className="text-[12px] text-foreground flex-1"><strong>{chat.name}</strong> wants to message you</p>
              <div className="flex gap-2">
                <button onClick={() => { setContactAccepted(true); setShowNewContactBanner(false); }} className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center active:scale-95">
                  <Check className="w-4 h-4" />
                </button>
                <button onClick={() => setShowNewContactBanner(false)} className="w-8 h-8 rounded-full bg-destructive/10 text-destructive flex items-center justify-center active:scale-95">
                  <Ban className="w-4 h-4" />
                </button>
                <button onClick={() => setShowNewContactBanner(false)} className="w-8 h-8 rounded-full bg-muted text-muted-foreground flex items-center justify-center active:scale-95">
                  <Flag className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Messages */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto w-full px-4 md:px-6 pt-3 pb-[20px] md:pb-[25px] min-h-0"
            style={{ WebkitOverflowScrolling: "touch" }}>
        <div className="flex justify-center mb-3">
          <span className="text-[10px] text-muted-foreground bg-muted/50 px-3 py-1 rounded-full font-medium border border-border">Today</span>
        </div>
        {localMessages.map((msg, i) => {
          const showSender = !msg.isOwn && msg.senderName && (i === 0 || localMessages[i - 1]?.senderId !== msg.senderId);
          const isConsecutive = i > 0 && localMessages[i - 1]?.isOwn === msg.isOwn && localMessages[i - 1]?.senderId === msg.senderId;
          return (
            <MessageBubble key={msg.id} msg={msg} isConsecutive={isConsecutive} showSender={showSender}
              isSelected={selectedMsgId === msg.id} onSelect={(id: string | null) => setSelectedMsgId(id === selectedMsgId ? null : id)}
              onMediaOpen={handleMediaOpen} onNavigate={navigate} />
          );
        })}
        <div ref={bottomAnchorRef} className="h-[2px]" />
      </div>

      {/* Pasted Images Preview */}
      {pastedImages.length > 0 && (
        <div className="flex-shrink-0 px-3 py-2 border-t border-border flex gap-2 overflow-x-auto bg-card">
          {pastedImages.map((img, i) => (
            <div key={i} className="relative">
              <img src={img} alt="" className="w-14 h-14 rounded-lg object-cover border border-border" />
              <button onClick={() => setPastedImages(prev => prev.filter((_, idx) => idx !== i))} className="absolute -top-1 -right-1 w-5 h-5 bg-destructive text-destructive-foreground rounded-full flex items-center justify-center">
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* One-time mode indicator */}
      <AnimatePresence>
        {oneTimeMode && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="flex-shrink-0 overflow-hidden">
            <div className="px-4 py-2 bg-primary/10 border-t border-primary/20 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Eye className="w-4 h-4 text-primary" />
                <span className="text-[12px] font-semibold text-primary">One-time view mode</span>
              </div>
              <button onClick={() => setOneTimeMode(false)} className="text-[11px] text-primary font-bold">Cancel</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Attach menu */}
      <AnimatePresence>
        {showAttachMenu && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-30" onClick={() => setShowAttachMenu(false)} />
            <motion.div initial={{ opacity: 0, y: 20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="absolute bottom-[60px] left-3 z-40 bg-card border border-border rounded-2xl shadow-lg overflow-hidden w-[220px]"
              style={{ marginBottom: 'env(safe-area-inset-bottom)' }}>
              <button onClick={handleNormalFile} className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-muted transition-colors">
                <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
                  <FileUp className="w-4 h-4 text-primary" />
                </div>
                <div className="text-left">
                  <p className="text-[13px] font-semibold">Send File</p>
                  <p className="text-[10px] text-muted-foreground">Normal upload</p>
                </div>
              </button>
              <button onClick={handleP2PTransfer} className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-muted transition-colors border-t border-border">
                <div className="w-9 h-9 rounded-xl bg-accent/10 flex items-center justify-center">
                  <Wifi className="w-4 h-4 text-accent-foreground" />
                </div>
                <div className="text-left">
                  <p className="text-[13px] font-semibold">P2P Transfer</p>
                  <p className="text-[10px] text-muted-foreground">No size limit</p>
                </div>
              </button>
              <button onClick={() => { setShowAttachMenu(false); setOneTimeMode(true); }} className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-muted transition-colors border-t border-border">
                <div className="w-9 h-9 rounded-xl bg-muted flex items-center justify-center">
                  <Eye className="w-4 h-4 text-muted-foreground" />
                </div>
                <div className="text-left">
                  <p className="text-[13px] font-semibold">One-time View</p>
                  <p className="text-[10px] text-muted-foreground">Disappears after viewed</p>
                </div>
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Input bar — pinned at bottom */}
      <div className="flex-shrink-0 sticky bottom-[50px] md:bottom-0 border-t border-border px-3 md:px-6 py-1.5 bg-background"
style={{ paddingBottom: '12px' }}>
        <div className="flex items-end gap-2">
          <button onClick={() => setShowAttachMenu(!showAttachMenu)} className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-muted transition-colors flex-shrink-0 active:scale-95">
            <Paperclip className="w-4 h-4 text-muted-foreground" />
          </button>
          <div className={`flex-1 border rounded-full px-4 py-2 flex items-end gap-2 transition-all bg-card ${oneTimeMode ? 'border-primary ring-1 ring-primary/20' : 'border-border focus-within:border-primary/40'}`}>
            <textarea
              ref={textareaRef}
              value={text}
              onChange={(e) => { setText(e.target.value); handleTextareaInput(); }}
              onPaste={handlePaste}
              onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
              placeholder={oneTimeMode ? 'One-time message…' : 'Type a message…'}
              rows={1}
              className="flex-1 bg-transparent text-[14px] placeholder:text-muted-foreground/40 focus:outline-none resize-none max-h-[120px] leading-[1.5]"
            />
            <button className="flex-shrink-0 mb-0.5">
              <Smile className="w-4.5 h-4.5 text-muted-foreground hover:text-foreground transition-colors" />
            </button>
          </div>
          <button onClick={handleSend} disabled={!text.trim() && pastedImages.length === 0}
            className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center flex-shrink-0 active:scale-95 transition-all disabled:opacity-30 shadow">
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Fullscreen Media */}
      <AnimatePresence>
        {fullscreenMedia && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black flex items-center justify-center" onClick={() => setFullscreenMedia(null)}>
            <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center z-10" style={{ marginTop: 'env(safe-area-inset-top)' }}>
              <X className="w-5 h-5 text-white" />
            </button>
            {fullscreenMedia.startsWith('http') || fullscreenMedia.startsWith('data:image') ? (
              <img src={fullscreenMedia} alt="" className="max-w-full max-h-full object-contain" />
            ) : (
              <div className="px-8 py-6 max-w-md">
                <p className="text-white text-[18px] leading-relaxed text-center">{fullscreenMedia}</p>
                <p className="text-white/40 text-[12px] text-center mt-4">This message will disappear</p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ChatPage;
