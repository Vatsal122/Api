import { Home, Clapperboard, Compass, User, Settings, Plus, FileText, Film } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { cn } from '@/lib/utils';

const tabs = [
  { id: 'home', path: '/', icon: Home, label: 'Home' },
  { id: 'omzo', path: '/omzo', icon: Clapperboard, label: 'Omzo' },
  { id: 'explore', path: '/explore', icon: Compass, label: 'Explore' },
  { id: 'profile', path: '/profile', icon: User, label: 'Profile' },
  { id: 'settings', path: '/settings', icon: Settings, label: 'Settings' },
];

export function DesktopSidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(true);
  return (
    <aside
  onMouseEnter={() => setCollapsed(false)}
  onMouseLeave={() => setCollapsed(true)}
  className={`hidden md:flex flex-col ${collapsed ? 'w-[70px]' : 'w-[240px]'} h-screen sticky top-0 border-r border-border bg-card transition-all duration-300 ease-in-out`}
>
  <div className={`p-3 px-3 flex items-center h-[60px] ${collapsed ? 'justify-center' : ''}`}>
        {collapsed ? (
  <span className="text-[18px] font-bold text-foreground">
    Odnix
  </span>
) : (
  <h1 className="text-[18px] font-bold text-foreground">
    Odnix
  </h1>
)}
      </div>
      <nav className="flex-1 py-2 px-2 lg:px-3 space-y-2">
        {tabs.map((tab) => {
          const isActive = location.pathname === tab.path;
          return (<div className="relative group">
<button
  key={tab.id}
  onClick={() => navigate(tab.path)}
  className={cn(
`w-full flex items-center ${collapsed ? 'justify-center' : 'justify-start'} gap-3 px-2 lg:px-3 py-2.5 rounded-xl transition-all text-[14px]`,
                isActive
                  ? 'bg-primary/15 text-primary font-semibold border border-primary/30 shadow-sm'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted border border-transparent'
              )}
            >
              <tab.icon className="w-5 h-5 flex-shrink-0 mx-auto lg:mx-0" strokeWidth={isActive ? 2.2 : 1.7} />
         <span className={`${collapsed ? 'hidden' : 'block'}`}>{tab.label}</span>
            </button>

{collapsed && (
  <span className="absolute left-[75px] top-1/2 -translate-y-1/2 whitespace-nowrap bg-foreground text-background text-[12px] px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition pointer-events-none z-50 shadow-md">
    {tab.label}
  </span>
)}

</div>
          );
        })}
      </nav>

      {/* Create button */}
      <div className={`p-2 border-t border-border flex ${collapsed ? 'justify-center' : ''}`}>
        <div className="relative group">
<button className={`flex items-center gap-3 px-3 py-2.5 bg-primary text-primary-foreground rounded-lg text-[14px] font-semibold active:scale-95 transition-transform ${collapsed ? 'justify-center w-[44px]' : 'justify-start w-full'}`}>
            <Plus className="w-5 h-5 flex-shrink-0" />
          <span className={`${collapsed ? 'hidden' : 'block'}`}>Create</span>
        </button>

{collapsed && (
  <span className="absolute left-[75px] top-1/2 -translate-y-1/2 whitespace-nowrap bg-foreground text-background text-[12px] px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition pointer-events-none z-50 shadow-md">
    Create
  </span>
)}

</div>
      </div>
    </aside>
  );
}
