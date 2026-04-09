import { Outlet } from 'react-router-dom';
import { BottomNavbar } from './BottomNavbar';
import { DesktopSidebar } from './DesktopSidebar';
import { useLocation } from 'react-router-dom';

export function MainLayout() {
  const location = useLocation();
  const path = location.pathname;

const getMaxWidth = () => {
  if (path.startsWith('/explore')) return 'max-w-[600px]';
  if (path.startsWith('/profile')) return 'max-w-[600px]';
  if (path.startsWith('/settings')) return 'max-w-[600px]';
  if (path.startsWith('/omzo')) return 'max-w-[900px]';
  return 'max-w-[1000px]';
};

  return (
    <div className="flex min-h-screen w-full bg-background">

      <DesktopSidebar />

 <main className={`hidden md:block flex-1 min-h-screen pb-[52px] md:pb-0 mx-auto w-full border-x border-border/50 ${getMaxWidth()}`}>
        <Outlet/>
      </main>

      {/* Mobile Layout */}
      <div className="flex flex-col h-screen w-full md:hidden">
        <div className="flex-1 overflow-hidden">
          <Outlet />
        </div>
        <BottomNavbar />
      </div>

    </div>
  );
}