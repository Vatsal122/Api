import { THEMES, useThemeStore } from '@/stores/themeStore';
import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';

export function ThemeSelector() {
  const { theme, setTheme } = useThemeStore();

  return (
    <div className="grid grid-cols-2 gap-2">
      {THEMES.map((t) => (
        <button
          key={t.id}
          onClick={() => setTheme(t.id)}
          className={cn(
            'flex items-center gap-2.5 px-3 py-2.5 rounded-lg border transition-all text-left active:scale-[0.97]',
            theme === t.id
              ? 'border-primary bg-primary/10 text-primary'
              : 'border-border bg-card hover:bg-muted'
          )}
        >
          <span className="text-base">{t.emoji}</span>
          <span className="text-[13px] font-semibold flex-1">{t.name}</span>
          {theme === t.id && <Check className="w-4 h-4 text-primary" />}
        </button>
      ))}
    </div>
  );
}
