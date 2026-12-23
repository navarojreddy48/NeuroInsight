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
      <WelcomeSection />
      <RecentAnalysesTable />
      <StatisticsCards />
      <ApproachStrip />
      <div className="grid lg:grid-cols-2 gap-6 items-start">
        <CohortDistributionChart />
        <ModelPerformanceCard />
      </div>
      <MultimodalOverview />
      <div className="grid lg:grid-cols-2 gap-6 items-start">
        <ModelOverview />
        <QuickActions />
      </div>
      <DashboardFooter />
    </AppLayout>
  );
}
