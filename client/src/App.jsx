import React from 'react';
import { StoreProvider, useStore } from './store/useStore';
import { Header } from './components/Header';
import { MetricsBar } from './components/MetricsBar';
import { KanbanBoard } from './components/KanbanBoard';
import { AssetCatalog } from './components/AssetCatalog';
import { MobileSimulator } from './components/MobileSimulator';
import { TaskModal } from './components/TaskModal';
import { AssetModal } from './components/AssetModal';

const AppContent = () => {
  const { activeTab, isMobileMode } = useStore();

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
      <MetricsBar />

      <main key={`${activeTab}-${isMobileMode}`} className="page-transition" style={{ flex: 1 }}>
        {isMobileMode || activeTab === 'mobile' ? (
          <MobileSimulator />
        ) : activeTab === 'assets' ? (
          <AssetCatalog />
        ) : (
          <KanbanBoard />
        )}
      </main>

      <TaskModal />
      <AssetModal />

      {/* Footer */}
      <footer style={{ textAlign: 'center', padding: '1rem', borderTop: '1px solid var(--border-color)', color: 'var(--text-dim)', fontSize: '0.75rem' }}>
        ⚡ Cross-Platform Task & Asset Tracker • Unified ReactJS & React Native • Express REST API & RBAC • PostgreSQL Sub-100ms Query Response SLA
      </footer>
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <AppContent />
    </StoreProvider>
  );
}
