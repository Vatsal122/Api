import { cn } from '@/lib/utils';

interface OdnixAvatarProps {
  src: string;
  alt?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  online?: boolean;
  className?: string;
  hasStory?: boolean;
  storySeen?: boolean;
}

const sizeMap = {
  xs: 'w-8 h-8',
  sm: 'w-10 h-10',
  md: 'w-[46px] h-[46px]',
  lg: 'w-[52px] h-[52px]',
  xl: 'w-[72px] h-[72px]',
};

const onlineDotSize = {
  xs: 'w-2.5 h-2.5 border-[1.5px]',
  sm: 'w-3 h-3 border-2',
  md: 'w-3 h-3 border-2',
  lg: 'w-3.5 h-3.5 border-2',
  xl: 'w-4 h-4 border-[2.5px]',
};

export function OdnixAvatar({ src, alt = '', size = 'md', online, className, hasStory, storySeen }: OdnixAvatarProps) {
  return (
    <div className={cn('relative inline-block flex-shrink-0', className)}>
      {hasStory ? (
        <div className={cn(
          'p-[2.5px] rounded-[calc(var(--avatar-radius)+4px)]',
          storySeen ? 'bg-border' : 'story-ring'
        )}>
          <img
            src={src}
            alt={alt}
            className={cn(sizeMap[size], 'rounded-[var(--avatar-radius)] object-cover border-[2.5px] border-background')}
          />
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          className={cn(sizeMap[size], 'rounded-[var(--avatar-radius)] object-cover')}
        />
      )}
      {online && (
        <span className={cn(
          onlineDotSize[size],
          'absolute bottom-0.5 right-0.5 bg-online rounded-full border-background'
        )} />
      )}
    </div>
  );
}
