import { useState } from 'react';
import { OdnixAvatar } from './OdnixAvatar';
import { useNavigate } from 'react-router-dom';
import { UserPlus, ChevronRight, X } from 'lucide-react';

interface SuggestedUser {
  id: string;
  username: string;
  displayName: string;
  avatar: string;
  bio: string;
  followers: number;
}

interface SuggestedUserCardProps {
  users: SuggestedUser[];
}

function formatFollowers(n: number): string {
  if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
  return n.toString();
}

export function SuggestedUserCard({ users }: SuggestedUserCardProps) {
  const navigate = useNavigate();
  const [followState, setFollowState] = useState<Record<string, boolean>>({});
  const [dismissed, setDismissed] = useState<Set<string>>(new Set());

  const visibleUsers = users.filter(u => !dismissed.has(u.id));

  if (visibleUsers.length === 0) return null;

  return (
    <div className="mx-3 my-3">
      <div className="flex items-center justify-between px-1 mb-2.5">
        <div className="flex items-center gap-2">
          <UserPlus className="w-4 h-4 text-primary" />
          <h3 className="text-[14px] font-bold text-foreground">Suggested for you</h3>
        </div>
        <button className="flex items-center gap-0.5 text-[12px] font-semibold text-primary hover:underline">
          See all <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="flex gap-2.5 overflow-x-auto scrollbar-hide pb-1">
        {visibleUsers.map((user) => (
          <div
            key={user.id}
            className="flex-shrink-0 w-[150px] bg-card border border-border rounded-2xl overflow-hidden shadow-card relative group"
          >
            {/* Dismiss button */}
            <button
              onClick={() => setDismissed(prev => new Set([...prev, user.id]))}
              className="absolute top-2 right-2 w-6 h-6 rounded-full bg-muted/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-10"
            >
              <X className="w-3 h-3 text-muted-foreground" />
            </button>

            {/* Colored banner */}
            <div className="h-12 bg-primary/10 relative">
              <div className="absolute -bottom-5 left-1/2 -translate-x-1/2">
                <button onClick={() => navigate(`/profile/${user.username}`)} className="active:scale-95 transition-transform">
                  <OdnixAvatar src={user.avatar} alt={user.username} size="md" />
                </button>
              </div>
            </div>

            <div className="pt-7 pb-3.5 px-3 flex flex-col items-center text-center">
              <button onClick={() => navigate(`/profile/${user.username}`)} className="hover:underline">
                <p className="font-bold text-[12px] truncate w-full max-w-[120px] text-foreground">{user.displayName}</p>
              </button>
              <p className="text-[10px] text-muted-foreground mt-0.5">@{user.username}</p>
              <p className="text-[10px] text-muted-foreground/70 mt-1 line-clamp-1 px-1">{user.bio}</p>
              <p className="text-[10px] text-muted-foreground mt-1 font-medium">{formatFollowers(user.followers)} followers</p>

              <button
                onClick={() => setFollowState(prev => ({ ...prev, [user.id]: !prev[user.id] }))}
                className={`mt-2.5 w-full py-1.5 text-[11px] font-bold rounded-lg transition-all active:scale-95 ${
                  followState[user.id]
                    ? 'bg-muted text-foreground border border-border'
                    : 'bg-primary text-primary-foreground'
                }`}
              >
                {followState[user.id] ? 'Following' : 'Follow'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
