import { OdnixAvatar } from './OdnixAvatar';
import type { ChatItem } from '@/stores/appStore';
import { Users, Check, CheckCheck, Image, Mic } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

interface ChatListItemProps {
  chat: ChatItem;
  index: number;
  onClick?: () => void;
}
// Simulate delivery status & typing for demo
const getDeliveryIcon = (chat: ChatItem) => {
  if (chat.unread > 0) return null; // incoming message, no delivery icon
  if (chat.online) return <CheckCheck className="w-3.5 h-3.5 text-primary flex-shrink-0" />;
  return <Check className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />;
};

const isTyping = (chatId: string) => chatId === 'c3'; // Sara is "typing"

export function ChatListItem({ chat, index, onClick }: ChatListItemProps) {
  const navigate = useNavigate();
  const typing = isTyping(chat.id);

  return (
    <motion.button
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.02, duration: 0.2, ease: 'easeOut' }}
      onClick={() => {
  if (onClick) {
    onClick();
  } else {
    navigate(`/chat/${chat.id}`);
  }
}}
      className="w-full flex items-center gap-3.5 px-4 py-3.5 hover:bg-muted/40 active:bg-muted/60 transition-all cursor-pointer group"
    >
      <OdnixAvatar
        src={chat.avatar}
        alt={chat.name}
        size="md"
        online={chat.online}
      />
      <div className="flex-1 min-w-0 text-left">
        <div className="flex items-center justify-between mb-1">
          <span className="font-semibold text-[14px] truncate flex items-center gap-1.5 text-foreground">
            {chat.name}
            {chat.isGroup && <Users className="w-3.5 h-3.5 text-muted-foreground" />}
          </span>
          <span className={`text-[11px] flex-shrink-0 ml-2 ${chat.unread > 0 ? 'text-primary font-semibold' : 'text-muted-foreground'}`}>
            {chat.time}
          </span>
        </div>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 min-w-0 flex-1">
            {getDeliveryIcon(chat)}
            {typing ? (
              <span className="text-[13px] text-primary font-medium italic flex items-center gap-1">
                typing
                <span className="flex gap-0.5">
                  <motion.span animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.2, repeat: Infinity, delay: 0 }} className="w-1 h-1 rounded-full bg-primary inline-block" />
                  <motion.span animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.2, repeat: Infinity, delay: 0.2 }} className="w-1 h-1 rounded-full bg-primary inline-block" />
                  <motion.span animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.2, repeat: Infinity, delay: 0.4 }} className="w-1 h-1 rounded-full bg-primary inline-block" />
                </span>
              </span>
            ) : (
              <p className="text-[13px] text-muted-foreground truncate">{chat.lastMessage}</p>
            )}
          </div>
          {chat.unread > 0 && (
            <span className="flex-shrink-0 min-w-[20px] h-[20px] bg-primary text-primary-foreground text-[10px] font-bold rounded-full flex items-center justify-center px-1.5">
              {chat.unread > 99 ? '99+' : chat.unread}
            </span>
          )}
        </div>
      </div>
    </motion.button>
  );
}
