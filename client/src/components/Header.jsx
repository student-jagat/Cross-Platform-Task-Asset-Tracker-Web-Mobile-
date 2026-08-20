import React from 'react';
import { useStore } from '../store/useStore';
import { LayoutGrid, Package, Smartphone, ShieldCheck, Plus, Sparkles } from 'lucide-react';

export const Header = () => {
  const {
    currentUser,
    switchRole,
    activeTab,
    setActiveTab,
    isMobileMode,
    setIsMobileMode,
    setIsTaskModalOpen,
    setIsAssetModalOpen
  } = useStore();

  return (
    <header className="glass-panel" style={{ margin: '1rem 1.5rem', padding: '0.85rem 1.5rem', borderRadius: '16px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        
        {/* Brand Logo & Platform Title */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '42px',
            height: '42px',
            borderRadius: '12px',
            background: 'var(--primary-gradient)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 20px rgba(56, 189, 248, 0.4)',
            transition: 'transform 0.3s ease'
          }}>
            <Sparkles size={24} color="#0f172a" />
          </div>
          <div>
            <h1 style={{ fontSize: '1.25rem', fontWeight: 800, margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
              Tracker<span className="gradient-text">Pro</span>
              <span style={{
                fontSize: '0.65rem',
                background: 'rgba(56, 189, 248, 0.15)',
                color: '#38bdf8',
                padding: '2px 8px',
                borderRadius: '6px',
                border: '1px solid rgba(56, 189, 248, 0.3)'
              }}>Cross-Platform</span>
            </h1>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: 0 }}>
              Task Workflows & Asset Inventory • Sub-100ms Query Response
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(15, 23, 42, 0.6)', padding: '4px', borderRadius: '10px', border: '1px solid var(--border-color)' }}>
          <button
            className="nav-tab-btn"
            onClick={() => { setActiveTab('kanban'); setIsMobileMode(false); }}
            style={{
              background: activeTab === 'kanban' && !isMobileMode ? 'var(--primary-gradient)' : 'transparent',
              color: activeTab === 'kanban' && !isMobileMode ? '#0f172a' : 'var(--text-main)',
              fontWeight: 600,
              border: 'none',
              padding: '8px 16px',
              borderRadius: '8px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <LayoutGrid size={16} /> Task Kanban
          </button>

          <button
            className="nav-tab-btn"
            onClick={() => { setActiveTab('assets'); setIsMobileMode(false); }}
            style={{
              background: activeTab === 'assets' && !isMobileMode ? 'var(--primary-gradient)' : 'transparent',
              color: activeTab === 'assets' && !isMobileMode ? '#0f172a' : 'var(--text-main)',
              fontWeight: 600,
              border: 'none',
              padding: '8px 16px',
              borderRadius: '8px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <Package size={16} /> Asset Catalog
          </button>

          <button
            className="nav-tab-btn"
            onClick={() => { setActiveTab('mobile'); setIsMobileMode(true); }}
            style={{
              background: isMobileMode ? 'linear-gradient(135deg, #c084fc 0%, #38bdf8 100%)' : 'transparent',
              color: isMobileMode ? '#0f172a' : 'var(--text-main)',
              fontWeight: 600,
              border: 'none',
              padding: '8px 16px',
              borderRadius: '8px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <Smartphone size={16} /> Mobile Mode
          </button>
        </div>

        {/* Right Section: Role Switcher & Create Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          
          {/* RBAC Role Switcher */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(30, 41, 59, 0.7)', padding: '6px 12px', borderRadius: '10px', border: '1px solid var(--border-color)', transition: 'border-color 0.2s' }}>
            <ShieldCheck size={16} color="#34d399" />
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Role:</span>
            <select
              value={currentUser.role}
              onChange={(e) => switchRole(e.target.value)}
              style={{
                background: 'transparent',
                color: 'var(--text-main)',
                border: 'none',
                fontWeight: 700,
                fontSize: '0.8rem',
                cursor: 'pointer',
                outline: 'none'
              }}
            >
              <option value="ADMIN" style={{ background: '#0f172a' }}>ADMIN (Full Access)</option>
              <option value="MANAGER" style={{ background: '#0f172a' }}>MANAGER (Manage & Edit)</option>
              <option value="USER" style={{ background: '#0f172a' }}>USER (Update Status)</option>
            </select>
          </div>

          {/* Action Buttons based on RBAC */}
          {currentUser.role !== 'USER' && (
            <button
              className="btn-primary"
              onClick={() => activeTab === 'assets' ? setIsAssetModalOpen(true) : setIsTaskModalOpen(true)}
              style={{ fontSize: '0.85rem' }}
            >
              <Plus size={16} /> {activeTab === 'assets' ? 'Catalog Asset' : 'New Task'}
            </button>
          )}

          {/* User Profile Avatar */}
          <img
            src={currentUser.avatar_url}
            alt={currentUser.full_name}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              border: '2px solid var(--primary)',
              objectFit: 'cover',
              transition: 'transform 0.2s ease, border-color 0.2s ease'
            }}
            title={`${currentUser.full_name} (${currentUser.role})`}
          />
        </div>

      </div>
    </header>
  );
};
