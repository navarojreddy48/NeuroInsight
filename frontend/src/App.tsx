import {HashRouter, Routes, Route, Navigate} from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Dashboard from './pages/Dashboard';
import Predict from './pages/Predict';
import Result from './pages/Result';
import History from './pages/History';
import DataManagement from './pages/DataManagement';
import ResearchMethodology from './pages/ResearchMethodology';
import Reports from './pages/Reports';

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/predict" element={<Predict />} />
        <Route path="/analysis" element={<Navigate to="/predict" replace />} />
        <Route path="/predictions/:id" element={<Result />} />
        <Route path="/results/:id" element={<Result />} />
        <Route path="/results" element={<Navigate to="/dashboard" replace />} />
        <Route path="/history" element={<History />} />
        <Route path="/data-management" element={<DataManagement />} />
        <Route path="/data" element={<Navigate to="/data-management" replace />} />
        <Route path="/research-methodology" element={<ResearchMethodology />} />
        <Route path="/research" element={<Navigate to="/research-methodology" replace />} />
        <Route path="/methodology" element={<Navigate to="/research-methodology" replace />} />
        <Route path="/reports" element={<Reports />} />
        {/* Wildcard redirects back to Landing Page */}
        <Route path="*" element={<Home />} />
      </Routes>
    </HashRouter>
  );
}
