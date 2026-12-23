import {useEffect} from 'react';
import AppLayout from '../layouts/AppLayout';
import WelcomeSection from '../components/dashboard/WelcomeSection';
import StatisticsCards from '../components/dashboard/StatisticsCards';
import CohortDistributionChart from '../components/dashboard/CohortDistributionChart';
import ModelPerformanceCard from '../components/dashboard/ModelPerformanceCard';
import MultimodalOverview from '../components/dashboard/MultimodalOverview';
import RecentAnalysesTable from '../components/dashboard/RecentAnalysesTable';
import ModelOverview from '../components/dashboard/ModelOverview';
import QuickActions from '../components/dashboard/QuickActions';
import DashboardFooter from '../components/dashboard/DashboardFooter';
import ApproachStrip from '../components/approach/ApproachStrip';

export default function Dashboard() {
  useEffect(() => {
    window.scrollTo({top: 0, behavior: 'instant'});
  }, []);

  return (
    <AppLayout>
      {/* 1. Welcome Section */}
      <WelcomeSection />

      {/* 2. Research Statistics KPI Cards */}
      <StatisticsCards />

      {/* 2b. The pipeline every analysis follows */}
      <ApproachStrip />

      {/* 3. Workflow & AI Inference Specifications Side-by-Side */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CohortDistributionChart />
        <ModelPerformanceCard />
      </div>

      {/* 4. Multimodal Research Overview */}
      <MultimodalOverview />

      {/* 5. Full-Width Recent Analyses History Table */}
      <RecentAnalysesTable />

      {/* 6. AI Model Overview and Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5">
          <ModelOverview />
        </div>
        <div className="lg:col-span-7">
          <QuickActions />
        </div>
      </div>

      {/* 7. Footer / Disclaimer */}
      <DashboardFooter />
    </AppLayout>
  );
}

