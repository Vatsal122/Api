import { motion } from 'framer-motion';
import { X, Link2, Check } from 'lucide-react';
import { OdnixAvatar } from './OdnixAvatar';
import { mockChats } from '@/data/mockData';
import { useState } from 'react';
import { useAppStore } from '@/stores/appStore';
import { useNavigate } from 'react-router-dom';

interface ShareSheetProps {
  onClose: () => void;
  contentType?: 'omzo' | 'scribe';
  contentPreview?: string;
  contentImage?: string;
  contentUsername?: string;
  contentAvatar?: string;
}

export function ShareSheet({ onClose, contentType = 'omzo', contentPreview, contentImage, contentUsername, contentAvatar }: ShareSheetProps) {
  const [copied, setCopied] = useState(false);
  const [sentTo, setSentTo] = useState<string[]>([]);
  const addSharedMessage = useAppStore((s) => s.addSharedMessage);
  const navigate = useNavigate();

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSend = (chatId: string) => {
    if (sentTo.includes(chatId)) return;
    setSentTo(prev => [...prev, chatId]);

    addSharedMessage(chatId, {
      id: `shared_${Date.now()}_${chatId}`,
      senderId: 'u1',
      time: 'Now',
      isOwn: true,
      sharedContent: {
        type: contentType,
        thumbnail: contentImage,
        username: contentUsername,
        avatar: contentAvatar,
        content: contentPreview,
        image: contentImage,
      },
    });
  };

  const handleSendAndOpen = (chatId: string) => {
    handleSend(chatId);
    setTimeout(() => {
      onClose();
      navigate(`/chat/${chatId}`);
    }, 300);
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 z-[60]" onClick={onClose}
      />
      <motion.div
        initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
        className="fixed bottom-0 left-0 right-0 z-[60] bg-card rounded-t-2xl flex flex-col border-t border-border"
        style={{ maxHeight: '60vh' }}
      >
        <div className="flex justify-center pt-2 pb-1">
          <div className="w-10 h-1 rounded-full bg-muted-foreground/30" />
        </div>
        <div className="flex items-center justify-between px-4 py-2 border-b border-border">
          <h3 className="font-bold text-[15px]">Share to</h3>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
            <X className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-3 space-y-1">
          {mockChats.filter(c => !c.isGroup).map((chat) => {
            const isSent = sentTo.includes(chat.id);
            return (
              <div key={chat.id} className="flex items-center gap-3 py-2.5 px-2 rounded-xl hover:bg-muted/50 transition-colors">
                <OdnixAvatar src={chat.avatar} alt={chat.name} size="sm" />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-[13px] truncate">{chat.name}</p>
                </div>
                <button
                  onClick={() => isSent ? handleSendAndOpen(chat.id) : handleSend(chat.id)}
                  className={`px-4 py-1.5 text-[12px] font-bold rounded-lg transition-all active:scale-95 ${
                    isSent
                      ? 'bg-muted text-primary'
                      : 'bg-primary text-primary-foreground'
                  }`}
                >
                  {isSent ? 'Open' : 'Send'}
                </button>
              </div>
            );
          })}
        </div>

        {/* Copy link */}
        <div className="px-4 py-3 border-t border-border" style={{ paddingBottom: 'max(16px, calc(env(safe-area-inset-bottom) + 60px))' }}>
          <button
            onClick={handleCopyLink}
            className="w-full flex items-center justify-center gap-2 py-3 bg-muted rounded-xl text-[13px] font-semibold hover:bg-muted/80 transition-colors active:scale-[0.98]"
          >
            {copied ? <Check className="w-4 h-4 text-primary" /> : <Link2 className="w-4 h-4 text-muted-foreground" />}
            {copied ? 'Link Copied!' : 'Copy Link'}
          </button>
        </div>
      </motion.div>
    </>
  );
}
