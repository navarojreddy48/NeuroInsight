import {useState, type ReactNode} from 'react';
import DashboardSidebar from '../components/dashboard/DashboardSidebar';
import DashboardHeader from '../components/dashboard/DashboardHeader';

interface AppLayoutProps {
  children?: ReactNode;
}

export default function AppLayout({children}: AppLayoutProps) {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F3F7FD] flex font-sans selection:bg-[#08D9F2] selection:text-[#06152F]">
      {/* 1. Left Fixed Sidebar */}
      <DashboardSidebar
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      {/* 2. Main Workspace Layout */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0 min-h-screen">
        {/* Top Header */}
        <DashboardHeader
          onOpenMobile={() => setMobileSidebarOpen(true)}
        />

        {/* Scrollable Main Workspace Content */}
        <main className="flex-1 pt-[72px] p-6 sm:p-8 lg:p-10 max-w-[1500px] w-full mx-auto space-y-8">
          {children}
        </main>
      </div>
    </div>
  );
}
