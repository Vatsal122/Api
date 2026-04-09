import { useState } from 'react';
import { Bell, Heart, UserPlus, MessageCircle, Repeat2, X } from 'lucide-react';
import { OdnixAvatar } from './OdnixAvatar';
import { AnimatePresence, motion } from 'framer-motion';

const mockNotifications = [
  { id: 'n1', type: 'like', user: 'sara.ui', avatar: 'https://i.pravatar.cc/100?img=3', text: 'liked your scribe', time: '2m ago', unread: true },
  { id: 'n2', type: 'follow', user: 'jaycode', avatar: 'https://i.pravatar.cc/100?img=6', text: 'started following you', time: '15m ago', unread: true },
  { id: 'n3', type: 'comment', user: 'nina.dev', avatar: 'https://i.pravatar.cc/100?img=7', text: 'commented on your post', time: '1h ago', unread: false },
  { id: 'n4', type: 'repost', user: 'alex_dev', avatar: 'https://i.pravatar.cc/100?img=2', text: 'reposted your scribe', time: '3h ago', unread: false },
  { id: 'n5', type: 'like', user: 'rina.art', avatar: 'https://i.pravatar.cc/100?img=5', text: 'liked your omzo', time: '5h ago', unread: false },
];

const notifIcons: Record<string, typeof Heart> = {
  like: Heart,
  follow: UserPlus,
  comment: MessageCircle,
  repost: Repeat2,
};

const notifIconColors: Record<string, string> = {
  like: 'text-destructive',
  follow: 'text-primary',
  comment: 'text-accent',
  repost: 'text-secondary-foreground',
};

interface NotificationDropdownProps {
  totalUnread: number;
  width?: string;
}

export function NotificationDropdown({ totalUnread, width = 'w-[300px]' }: NotificationDropdownProps) {
  const [open, setOpen] = useState(false);
  const unreadCount = mockNotifications.filter(n => n.unread).length;

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-muted transition-colors active:scale-95 relative"
      >
        <Bell className="w-5 h-5 text-muted-foreground" />
        {(totalUnread > 0 || unreadCount > 0) && (
          <span className="absolute top-1.5 right-1.5 min-w-[16px] h-[16px] bg-destructive text-destructive-foreground text-[9px] font-bold rounded-full flex items-center justify-center px-1">
            {totalUnread > 99 ? '99+' : totalUnread || unreadCount}
          </span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-40"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.95 }}
              transition={{ duration: 0.15 }}
              className={`absolute right-0 top-12 z-50 ${width} bg-card border border-border rounded-2xl shadow-elevated overflow-hidden`}
            >
              <div className="flex items-center justify-between px-4 py-3 border-b border-border">
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-[14px] text-foreground">Notifications</h3>
                  {unreadCount > 0 && (
                    <span className="min-w-[18px] h-[18px] bg-primary/10 text-primary text-[10px] font-bold rounded-full flex items-center justify-center px-1">
                      {unreadCount}
                    </span>
                  )}
                </div>
                <button onClick={() => setOpen(false)} className="text-[11px] text-primary font-semibold hover:text-primary/80 transition-colors">
                  Mark all read
                </button>
              </div>
              <div className="max-h-[360px] overflow-y-auto">
                {mockNotifications.map((notif, i) => {
                  const Icon = notifIcons[notif.type] || Heart;
                  const iconColor = notifIconColors[notif.type] || 'text-primary';
                  return (
                    <motion.div
                      key={notif.id}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.03, duration: 0.15 }}
                      className={`flex items-center gap-3 px-4 py-3 hover:bg-muted/50 transition-colors cursor-pointer border-b border-border/30 last:border-0 ${
                        notif.unread ? 'bg-primary/[0.03]' : ''
                      }`}
                    >
                      <div className="relative flex-shrink-0">
                        <OdnixAvatar src={notif.avatar} alt={notif.user} size="sm" />
                        <div className={`absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full bg-card flex items-center justify-center border-2 border-card`}>
                          <Icon className={`w-2.5 h-2.5 ${iconColor}`} />
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[13px] leading-snug">
                          <span className="font-bold text-foreground">@{notif.user}</span>{' '}
                          <span className="text-muted-foreground">{notif.text}</span>
                        </p>
                        <p className="text-[11px] text-muted-foreground mt-0.5">{notif.time}</p>
                      </div>
                      {notif.unread && (
                        <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
