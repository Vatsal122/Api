import { Home, Clapperboard, Compass, User, Plus, X, FileText, Film } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ScribeCreator } from './ScribeCreator';

const tabs = [
  { id: 'home', path: '/', icon: Home, label: 'Home' },
  { id: 'omzo', path: '/omzo', icon: Clapperboard, label: 'Omzo' },
  { id: 'create', path: '', icon: Plus, label: 'Create' },
  { id: 'explore', path: '/explore', icon: Compass, label: 'Explore' },
  { id: 'profile', path: '/profile', icon: User, label: 'Profile' },
];

export function BottomNavbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [showCreate, setShowCreate] = useState(false);
  const [showScribeCreator, setShowScribeCreator] = useState(false);

  if (location.pathname.startsWith('/chat/') || location.pathname.startsWith('/call/')) return null;

  return (
    <>
      {/* Create Menu — centered modal */}
      <AnimatePresence>
        {showCreate && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 z-50 md:hidden" onClick={() => setShowCreate(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed inset-0 z-50 md:hidden p-4 flex items-center justify-center"
            >
              <div
                className="bg-card border border-border rounded-2xl overflow-hidden shadow-lg w-full max-w-[340px]"
                onClick={(e) => e.stopPropagation()}
              >
              <div className="flex items-center justify-between px-4 py-3 border-b border-border">
                <h3 className="font-bold text-[15px]">Create</h3>
                <button onClick={() => setShowCreate(false)} className="w-7 h-7 rounded-full border border-border flex items-center justify-center hover:bg-muted">
                  <X className="w-3.5 h-3.5 text-muted-foreground" />
                </button>
              </div>
              <button
                onClick={() => { setShowCreate(false); setShowScribeCreator(true); }}
                className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-muted transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-primary" />
                </div>
                <div className="text-left">
                  <p className="font-semibold text-[14px]">New Scribe</p>
                  <p className="text-[12px] text-muted-foreground">Text, image, or code snippet</p>
                </div>
              </button>
              <button
                onClick={() => { setShowCreate(false); navigate('/omzo'); }}
                className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-muted transition-colors border-t border-border"
              >
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                  <Film className="w-5 h-5 text-accent-foreground" />
                </div>
                <div className="text-left">
                  <p className="font-semibold text-[14px]">New Omzo</p>
                  <p className="text-[12px] text-muted-foreground">Record or upload a short video</p>
                </div>
              </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Scribe Creator */}
      <AnimatePresence>
        {showScribeCreator && <ScribeCreator onClose={() => setShowScribeCreator(false)} />}
      </AnimatePresence>

      <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-card border-t border-border" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
        <div className="flex items-center justify-around h-[56px]">
          {tabs.map((tab) => {
            const isCreate = tab.id === 'create';
            const isActive = !isCreate && location.pathname === tab.path;

            if (isCreate) {
              return (
                <button
                  key={tab.id}
                  onClick={() => setShowCreate(!showCreate)}
                  className="flex items-center justify-center -mt-3"
                >
                  <div className={cn(
                    'w-11 h-11 rounded-xl flex items-center justify-center transition-all active:scale-95',
                    showCreate ? 'bg-muted border border-border rotate-45' : 'bg-primary'
                  )}>
                    <Plus className={cn('w-6 h-6', showCreate ? 'text-foreground' : 'text-primary-foreground')} strokeWidth={2.2} />
                  </div>
                </button>
              );
            }

            return (
              <button
                key={tab.id}
                onClick={() => navigate(tab.path)}
                className="flex flex-col items-center justify-center gap-0.5 flex-1 h-full active:scale-95 transition-all"
              >
                <tab.icon className={cn(
                  'w-[22px] h-[22px] transition-colors',
                  isActive ? 'text-primary' : 'text-muted-foreground'
                )} strokeWidth={isActive ? 2.2 : 1.7} />
                <span className={cn(
                  'text-[10px] transition-colors',
                  isActive ? 'text-primary font-bold' : 'text-muted-foreground'
                )}>
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
