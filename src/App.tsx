import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { SettingsModal } from './components/layout/SettingsModal';
import { LandingPage } from './pages/LandingPage';
import { WorkspaceDashboard } from './pages/WorkspaceDashboard';
import { TemplatesPage } from './pages/TemplatesPage';
import { DocsPage } from './pages/DocsPage';
import { PricingPage } from './pages/PricingPage';
import { AdminPage } from './pages/AdminPage';

export function App() {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  return (
    <Router>
      <div className="min-h-screen bg-[#08090e] text-slate-100 font-sans selection:bg-indigo-500 selection:text-white">
        <Navbar onOpenSettings={() => setIsSettingsOpen(true)} />

        <main>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/dashboard" element={<WorkspaceDashboard />} />
            <Route path="/templates" element={<TemplatesPage />} />
            <Route path="/docs" element={<DocsPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/admin" element={<AdminPage />} />
          </Routes>
        </main>

        <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
      </div>
    </Router>
  );
}

export default App;
