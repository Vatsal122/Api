import { useState } from 'react';
import { ArrowLeft, ChevronRight, User, Bell, ShieldCheck, Ban, Info, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { logoutUser } from '@/lib/auth';
import { ThemeSelector } from '@/components/ThemeSelector';
import { OdnixAvatar } from '@/components/OdnixAvatar';
import { motion, AnimatePresence } from 'framer-motion';

const blockedUsers = [
  { id: 'b1', username: 'spam_bot', displayName: 'Spam Bot', avatar: 'https://i.pravatar.cc/100?img=15' },
  { id: 'b2', username: 'troll_123', displayName: 'Internet Troll', avatar: 'https://i.pravatar.cc/100?img=20' },
  { id: 'b3', username: 'fake.account', displayName: 'Fake Account', avatar: 'https://i.pravatar.cc/100?img=25' },
];

const SettingsPage = () => {
  const navigate = useNavigate();
  const handleLogout = async () => {

  await logoutUser();

  navigate("/login");

};
  const [showBlocked, setShowBlocked] = useState(false);
  const [blocked, setBlocked] = useState(blockedUsers);

  const settingsSections = [
    { label: 'Edit Profile', icon: User, onClick: () => {} },
    { label: 'Privacy', icon: ShieldCheck, onClick: () => {} },
    { label: 'Notifications', icon: Bell, onClick: () => {} },
    { label: 'Blocked Users', icon: Ban, onClick: () => setShowBlocked(true), badge: blocked.length },
    { label: 'About Odnix', icon: Info, onClick: () => {} },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-40 bg-card border-b border-border px-4 h-[52px] flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="w-8 h-8 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors active:scale-95">
          <ArrowLeft className="w-4 h-4 text-muted-foreground" />
        </button>
        <h1 className="font-bold text-[15px]">Settings</h1>
      </header>

      <div className="p-4 space-y-5">
        <div>
          <h2 className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider mb-2 px-1">Appearance</h2>
          <ThemeSelector />
        </div>

        <div>
          <h2 className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider mb-2 px-1">Account</h2>
          <div className="border border-border rounded-xl overflow-hidden">
            {settingsSections.map((item, i) => (
              <button
                key={item.label}
                onClick={item.onClick}
                className={`w-full flex items-center gap-3 px-4 py-3 text-[14px] font-medium hover:bg-muted transition-colors ${
                  i < settingsSections.length - 1 ? 'border-b border-border' : ''
                }`}
              >
                <item.icon className="w-4 h-4 text-muted-foreground" />
                <span className="flex-1 text-left">{item.label}</span>
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="min-w-[20px] h-[20px] bg-destructive/10 text-destructive text-[11px] font-bold rounded-full flex items-center justify-center px-1.5">
                    {item.badge}
                  </span>
                )}
                <ChevronRight className="w-4 h-4 text-muted-foreground/50" />
              </button>
            ))}
          </div>
        </div>

        <button
  onClick={handleLogout}
  className="w-full py-2.5 text-destructive text-[14px] font-semibold rounded-xl border border-destructive/30 hover:bg-destructive/5 transition-colors"
>
  Log Out
</button>
      </div>

      {/* Blocked Users Sheet */}
      <AnimatePresence>
        {showBlocked && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 z-50"
              onClick={() => setShowBlocked(false)}
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed bottom-0 left-0 right-0 z-50 bg-card rounded-t-2xl max-h-[60vh] flex flex-col border-t border-border"
            >
              <div className="flex items-center justify-between px-4 py-3 border-b border-border">
                <h3 className="font-bold text-[15px]">Blocked Users ({blocked.length})</h3>
                <button onClick={() => setShowBlocked(false)} className="w-7 h-7 rounded-full border border-border flex items-center justify-center hover:bg-muted">
                  <X className="w-3.5 h-3.5 text-muted-foreground" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto">
                {blocked.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-32 text-muted-foreground">
                    <p className="text-[14px] font-semibold">No blocked users</p>
                  </div>
                ) : (
                  blocked.map((u) => (
                    <div key={u.id} className="flex items-center gap-3 px-4 py-3 border-b border-border/50">
                      <OdnixAvatar src={u.avatar} alt={u.username} size="sm" />
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-[13px]">{u.displayName}</p>
                        <p className="text-[11px] text-muted-foreground">@{u.username}</p>
                      </div>
                      <button
                        onClick={() => setBlocked(prev => prev.filter(b => b.id !== u.id))}
                        className="px-3 py-1.5 text-[12px] font-semibold border border-border rounded-lg hover:bg-muted transition-colors text-foreground"
                      >
                        Unblock
                      </button>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SettingsPage;
