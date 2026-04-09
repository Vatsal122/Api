import { useState } from 'react';
import { Settings, Grid3X3, Clapperboard, Repeat2, ArrowLeft, MapPin, CalendarDays, Bookmark, MoreHorizontal, Ban, Flag, EyeOff, UserMinus, Share2 } from 'lucide-react';
import { OdnixAvatar } from '@/components/OdnixAvatar';
import { ScribeCard } from '@/components/ScribeCard';
import { mockUsers, mockScribes, mockOmzos } from '@/data/mockData';
import { useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const ProfilePage = () => {
  const navigate = useNavigate();
  const { username } = useParams();
  const user = username
    ? mockUsers.find(u => u.username === username) || mockUsers[0]
    : mockUsers[0];
  const isOwnProfile = !username || username === 'you';

  const ownTabs = [
    { id: 'posts', icon: Grid3X3, label: 'Scribes' },
    { id: 'omzos', icon: Clapperboard, label: 'Omzos' },
    { id: 'saved', icon: Bookmark, label: 'Saved' },
  ];

  const otherTabs = [
    { id: 'posts', icon: Grid3X3, label: 'Scribes' },
    { id: 'omzos', icon: Clapperboard, label: 'Omzos' },
    { id: 'reposts', icon: Repeat2, label: 'Reposts' },
  ];

  const tabs = isOwnProfile ? ownTabs : otherTabs;
  const [activeTab, setActiveTab] = useState('posts');
  const [isFollowing, setIsFollowing] = useState(false);
  const [showActions, setShowActions] = useState(false);

  const userScribes = isOwnProfile
    ? mockScribes
    : mockScribes.filter(s => s.username === user.username);

  const userOmzos = mockOmzos.filter(o => o.username === user.username);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 bg-card/95 backdrop-blur-md border-b border-border px-4 h-[56px] flex items-center justify-between">
        <div className="flex items-center gap-3">
          {!isOwnProfile && (
            <button onClick={() => navigate(-1)} className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-muted transition-colors active:scale-95">
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}
          <div>
            <span className="font-bold text-[15px] block leading-tight">{user.displayName}</span>
            <span className="text-[11px] text-muted-foreground">{user.posts} posts</span>
          </div>
        </div>
        <div className="flex items-center gap-1">
          {isOwnProfile ? (
            <button onClick={() => navigate('/settings')} className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-muted transition-colors active:scale-95">
              <Settings className="w-5 h-5 text-muted-foreground" />
            </button>
          ) : (
            <button onClick={() => setShowActions(!showActions)} className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-muted transition-colors active:scale-95">
              <MoreHorizontal className="w-5 h-5 text-muted-foreground" />
            </button>
          )}
        </div>
      </header>

      {/* Actions dropdown for other user */}
      <AnimatePresence>
        {showActions && !isOwnProfile && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-50" onClick={() => setShowActions(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="absolute right-4 top-[52px] z-50 bg-card border border-border rounded-xl shadow-elevated overflow-hidden min-w-[180px]"
            >
              <button onClick={() => setShowActions(false)} className="w-full flex items-center gap-3 px-4 py-3 text-[13px] font-medium hover:bg-muted transition-colors">
                <Share2 className="w-4 h-4 text-muted-foreground" /> Share Profile
              </button>
              <div className="border-t border-border" />
              <button onClick={() => setShowActions(false)} className="w-full flex items-center gap-3 px-4 py-3 text-[13px] font-medium hover:bg-muted transition-colors">
                <EyeOff className="w-4 h-4 text-muted-foreground" /> Hide Story
              </button>
              <div className="border-t border-border" />
              <button onClick={() => setShowActions(false)} className="w-full flex items-center gap-3 px-4 py-3 text-[13px] font-medium hover:bg-muted transition-colors">
                <UserMinus className="w-4 h-4 text-muted-foreground" /> Restrict
              </button>
              <div className="border-t border-border" />
              <button onClick={() => setShowActions(false)} className="w-full flex items-center gap-3 px-4 py-3 text-[13px] font-medium text-destructive hover:bg-destructive/5 transition-colors">
                <Ban className="w-4 h-4" /> Block User
              </button>
              <div className="border-t border-border" />
              <button onClick={() => setShowActions(false)} className="w-full flex items-center gap-3 px-4 py-3 text-[13px] font-medium text-destructive hover:bg-destructive/5 transition-colors">
                <Flag className="w-4 h-4" /> Report User
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Cover Photo */}
      <div className="relative h-28 bg-primary/15 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,hsl(var(--primary)/0.2),hsl(var(--accent)/0.15))]" />
      </div>

      {/* Profile Info */}
      <div className="px-4 pb-4 -mt-10 relative z-10">
        <div className="flex items-end justify-between mb-3">
          <div className="ring-4 ring-background rounded-[calc(var(--avatar-radius)+6px)]">
            <OdnixAvatar src={user.avatar} alt={user.username} size="xl" />
          </div>
          <div className="flex gap-2 pb-1">
            {isOwnProfile ? (
              <>
                <button className="px-4 py-2 bg-card text-foreground text-[13px] font-semibold rounded-xl border border-border hover:bg-muted transition-colors active:scale-[0.97]">Edit Profile</button>
                <button className="px-4 py-2 bg-card text-foreground text-[13px] font-semibold rounded-xl border border-border hover:bg-muted transition-colors active:scale-[0.97]">Share</button>
              </>
            ) : (
              <>
                <button
                  onClick={() => setIsFollowing(!isFollowing)}
                  className={`px-5 py-2 text-[13px] font-semibold rounded-xl transition-all active:scale-[0.97] ${
                    isFollowing ? 'bg-card text-foreground border border-border hover:bg-muted' : 'bg-primary text-primary-foreground'
                  }`}
                >
                  {isFollowing ? 'Following' : 'Follow'}
                </button>
                <button onClick={() => navigate(`/chat/c1`)} className="px-5 py-2 bg-card text-foreground text-[13px] font-semibold rounded-xl border border-border hover:bg-muted transition-colors active:scale-[0.97]">
                  Message
                </button>
              </>
            )}
          </div>
        </div>

        <div className="space-y-1">
          <h2 className="text-[18px] font-extrabold leading-tight text-foreground">{user.displayName}</h2>
          <p className="text-[13px] text-muted-foreground">@{user.username}</p>
        </div>
        <p className="text-[14px] mt-2.5 leading-relaxed text-foreground/85">{user.bio}</p>

        <div className="flex items-center gap-4 mt-2.5 text-muted-foreground">
          <span className="flex items-center gap-1 text-[12px]"><CalendarDays className="w-3.5 h-3.5" /> Joined 2024</span>
          <span className="flex items-center gap-1 text-[12px]"><MapPin className="w-3.5 h-3.5" /> Worldwide</span>
        </div>

        <div className="flex items-center gap-4 mt-3.5">
          <button className="group"><span className="font-extrabold text-[15px] text-foreground">{user.posts}</span><span className="text-[12px] text-muted-foreground ml-1 group-hover:underline">Posts</span></button>
          <button className="group"><span className="font-extrabold text-[15px] text-foreground">{user.followers.toLocaleString()}</span><span className="text-[12px] text-muted-foreground ml-1 group-hover:underline">Followers</span></button>
          <button className="group"><span className="font-extrabold text-[15px] text-foreground">{user.following}</span><span className="text-[12px] text-muted-foreground ml-1 group-hover:underline">Following</span></button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-y border-border bg-card sticky top-[56px] z-30">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 relative py-3.5 flex items-center justify-center gap-1.5 transition-colors text-[13px] font-semibold ${
              activeTab === tab.id ? 'text-foreground' : 'text-muted-foreground hover:text-foreground hover:bg-muted/30'
            }`}
          >
            <tab.icon className="w-[16px] h-[16px]" strokeWidth={activeTab === tab.id ? 2.2 : 1.7} />
            <span>{tab.label}</span>
            {activeTab === tab.id && (
              <motion.div
                layoutId="profile-tab-indicator"
                className="absolute bottom-0 left-[20%] right-[20%] h-[3px] bg-primary rounded-full"
                transition={{ type: 'spring', bounce: 0.15, duration: 0.4 }}
              />
            )}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="flex-1 pt-3 pb-20">
        {activeTab === 'posts' && userScribes.length > 0 && userScribes.map((s, i) => (
          <ScribeCard key={s.id} scribe={s} index={i} />
        ))}
        {activeTab === 'posts' && userScribes.length === 0 && (
          <EmptyState title="No scribes yet" subtitle="Posts will appear here" />
        )}
        {activeTab === 'omzos' && userOmzos.length > 0 && (
          <div className="grid grid-cols-3 gap-1 px-3">
            {userOmzos.map((omzo) => (
              <button key={omzo.id} onClick={() => navigate('/omzo')} className="relative aspect-[9/16] overflow-hidden bg-muted rounded-xl group">
                {omzo.thumbnail && (
                  <img src={omzo.thumbnail} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-2 left-2 flex items-center gap-1 text-white text-[11px] font-bold">
                  <Clapperboard className="w-3.5 h-3.5" />
                  {omzo.likes >= 1000 ? (omzo.likes / 1000).toFixed(1) + 'K' : omzo.likes}
                </div>
              </button>
            ))}
          </div>
        )}
        {activeTab === 'omzos' && userOmzos.length === 0 && (
          <EmptyState title="No omzos yet" subtitle="Videos will appear here" />
        )}
        {(activeTab === 'saved' || activeTab === 'reposts') && (
          <EmptyState title={`No ${activeTab} yet`} subtitle="Content will appear here" />
        )}
      </div>
    </div>
  );
};

function EmptyState({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="flex flex-col items-center justify-center h-48 text-muted-foreground">
      <p className="text-[14px] font-semibold">{title}</p>
      <p className="text-[12px] mt-1 text-muted-foreground/60">{subtitle}</p>
    </div>
  );
}

export default ProfilePage;
