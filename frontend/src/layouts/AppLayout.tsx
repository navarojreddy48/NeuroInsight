import {useEffect, useState, type ReactNode} from 'react';
import DashboardSidebar from '../components/dashboard/DashboardSidebar';
import {Backdrop} from '../components/Shell';
import DashboardHeader from '../components/dashboard/DashboardHeader';

interface AppLayoutProps {
  children?: ReactNode;
}

export default function AppLayout({children}: AppLayoutProps) {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({top: 0, behavior: 'instant'});
  }, []);

  return (
    <div className="min-h-screen print:bg-white">
      <Backdrop />
      <DashboardHeader onOpenMobile={() => setMobileSidebarOpen(true)} />
      <DashboardSidebar mobileOpen={mobileSidebarOpen} onCloseMobile={() => setMobileSidebarOpen(false)} />
      <div className="lg:pl-[17.5rem] pt-[5.75rem] print:p-0">
        <main className="px-3 sm:px-6 lg:px-8 pt-4 pb-14 max-w-[1500px] mx-auto space-y-6">{children}</main>
      </div>
    </div>
  );
}
