import { useState, useRef } from 'react';
import { Search, X } from 'lucide-react';
import { ScribeCard } from '@/components/ScribeCard';
import { SuggestedUserCard } from '@/components/SuggestedUserCard';
import { mockScribes, suggestedUsers, mockUsers } from '@/data/mockData';
import { OdnixAvatar } from '@/components/OdnixAvatar';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const ExplorePage = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const filteredScribes = query
    ? mockScribes.filter(s =>
        s.content.toLowerCase().includes(query.toLowerCase()) ||
        s.username.includes(query.toLowerCase())
      )
    : mockScribes;

  const filteredUsers = query
    ? mockUsers.filter(u =>
        u.username.toLowerCase().includes(query.toLowerCase()) ||
        u.displayName.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const showSearchResults = query.length > 0;

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Header with Search */}
      <header className="bg-card border-b border-border z-10 w-full">
  <div className="mx-auto w-full max-w-[500px] px-4 py-3">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-muted-foreground pointer-events-none" />
            <input
              ref={inputRef}
              type="text"
              placeholder="Search scribes, people, tags..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setTimeout(() => setIsFocused(false), 150)}
              className="w-full bg-muted/50 text-foreground pl-10 pr-10 py-2.5 rounded-xl text-[14px] placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:bg-background transition-all border border-border"
            />
            {query && (
              <button
                onClick={() => { setQuery(''); inputRef.current?.focus(); }}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-muted-foreground/20 flex items-center justify-center active:scale-90 transition-transform"
              >
                <X className="w-3.5 h-3.5 text-foreground" />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 w-full flex justify-center">
  <div className="mx-auto w-full max-w-[600px] pb-20 pt-4 px-4">
        {/* Quick Search Results Dropdown */}
        <AnimatePresence>
          {showSearchResults && isFocused && filteredUsers.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="bg-card border-b border-border"
            >
              <div className="px-4 py-2">
                <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-2">People</p>
                {filteredUsers.slice(0, 4).map(user => (
                  <button
                    key={user.id}
                    onClick={() => navigate(`/profile/${user.username}`)}
                    className="flex items-center gap-3 w-full py-2 px-1 rounded-lg hover:bg-muted/60 transition-colors"
                  >
                    <OdnixAvatar src={user.avatar} alt={user.username} size="sm" />
                    <div className="text-left">
                      <p className="text-[13px] font-semibold text-foreground">{user.displayName}</p>
                      <p className="text-[11px] text-muted-foreground">@{user.username}</p>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scribes Feed with Suggested Users after 5th scribe */}
        {filteredScribes.map((scribe, i) => (
          <div key={scribe.id}>
            <ScribeCard scribe={scribe} index={i} />
            {i === 4 && !query && (
              <SuggestedUserCard users={suggestedUsers} />
            )}
          </div>
        ))}

        {/* Empty state */}
        {query && filteredScribes.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center h-48 text-muted-foreground"
          >
            <Search className="w-10 h-10 text-muted-foreground/30 mb-3" />
            <p className="text-[14px] font-semibold">No results for "{query}"</p>
            <p className="text-[12px] mt-1 text-muted-foreground/60">Try a different search term</p>
          </motion.div>
        )}
      </div>
    </div>
    </div>
  );
};

export default ExplorePage;
