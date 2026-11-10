import {useState, type ReactNode} from 'react';
import DashboardSidebar from '../components/dashboard/DashboardSidebar';
import DashboardHeader from '../components/dashboard/DashboardHeader';

interface AppLayoutProps {
  children?: ReactNode;
}

export default function AppLayout({children}: AppLayoutProps) {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F3F8FF] flex flex-col font-sans selection:bg-[#08D9F2] selection:text-[#06152F]">
      {/* 1. Full-Width Top Header */}
      <DashboardHeader
        onOpenMobile={() => setMobileSidebarOpen(true)}
      />

      <div className="flex flex-1 pt-16">
        {/* 2. Left Fixed Sidebar */}
        <DashboardSidebar
          mobileOpen={mobileSidebarOpen}
          onCloseMobile={() => setMobileSidebarOpen(false)}
        />

        {/* 3. Main Workspace Area */}
        <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
          <main className="flex-1 p-5 sm:p-7 lg:p-8 max-w-[1600px] w-full mx-auto space-y-6">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
