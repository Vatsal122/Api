import { OdnixAvatar } from './OdnixAvatar';
import type { Story } from '@/stores/appStore';
import { Plus } from 'lucide-react';

interface StoryItemProps {
  story: Story;
  isOwn?: boolean;
  onClick?: () => void;
  onAddStory?: () => void;
}

export function StoryItem({ story, isOwn, onClick, onAddStory }: StoryItemProps) {
  return (
    <button onClick={onClick} className="flex flex-col items-center gap-1.5 min-w-[64px] group active:scale-95 transition-transform">
      <div className="relative">
        <OdnixAvatar
          src={story.avatar}
          alt={story.username}
          size="lg"
          hasStory
          storySeen={story.seen}
        />
        {isOwn && onAddStory && (
          <span
            onClick={(e) => { e.stopPropagation(); onAddStory(); }}
            className="absolute -bottom-0.5 -right-0.5 w-[20px] h-[20px] bg-primary text-primary-foreground rounded-lg flex items-center justify-center border-2 border-background cursor-pointer"
          >
            <Plus className="w-2.5 h-2.5" strokeWidth={3} />
          </span>
        )}
      </div>
      <span className="text-[11px] text-muted-foreground truncate max-w-[60px] font-medium group-hover:text-foreground transition-colors leading-tight">
        {isOwn ? 'Your story' : story.username}
      </span>
    </button>
  );
}
