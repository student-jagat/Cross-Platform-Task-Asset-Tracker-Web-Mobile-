import React from 'react';
import { useStore } from '../store/useStore';
import { Zap, CheckCircle2, Clock, DollarSign, Database, ShieldAlert } from 'lucide-react';

export const MetricsBar = () => {
  const { tasks, assets, lastQueryLatency, isSub100ms, currentUser } = useStore();

  const totalTasks = tasks.length;
  const activeTasks = tasks.filter(t => t.status === 'IN_PROGRESS' || t.status === 'TODO').length;
  const completedTasks = tasks.filter(t => t.status === 'DONE').length;

  const totalAssetValue = assets.reduce((sum, a) => sum + (parseFloat(a.estimated_value) || 0), 0);
  const totalAssets = assets.length;

  return (
    <div style={{ padding: '0 1.5rem', marginBottom: '1.5rem' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
        
        {/* Card 1: Sub-100ms Response Time SLA */}
        <div className="glass-panel" style={{ padding: '1rem 1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Zap size={14} color="#38bdf8" /> Query Latency SLA
            </div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, marginTop: '4px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span className="gradient-text">{lastQueryLatency}</span>
              <div className="pulse-indicator" title="Sub-100ms Latency Compliant" />
            </div>
            <div style={{ fontSize: '0.68rem', color: '#34d399', marginTop: '2px', fontWeight: 600 }}>
              Indexed PostgreSQL Target: &lt;100ms
            </div>
          </div>
          <div style={{ padding: '10px', background: 'rgba(56, 189, 248, 0.1)', borderRadius: '12px' }}>
            <Database size={24} color="#38bdf8" />
          </div>
        </div>

        {/* Card 2: Active Task Workflows */}
        <div className="glass-panel" style={{ padding: '1rem 1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Clock size={14} color="#fbbf24" /> Active Workflows
            </div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, marginTop: '4px', color: '#f8fafc' }}>
              {activeTasks} <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 500 }}>/ {totalTasks} Tasks</span>
            </div>
            <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', marginTop: '2px' }}>
              {completedTasks} tasks completed
            </div>
          </div>
          <div style={{ padding: '10px', background: 'rgba(251, 191, 36, 0.1)', borderRadius: '12px' }}>
            <Clock size={24} color="#fbbf24" />
          </div>
        </div>

        {/* Card 3: Asset Inventory Valuation */}
        <div className="glass-panel" style={{ padding: '1rem 1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <DollarSign size={14} color="#34d399" /> Asset Inventory
            </div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, marginTop: '4px', color: '#34d399' }}>
              ${totalAssetValue.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </div>
            <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', marginTop: '2px' }}>
              {totalAssets} tracked hardware & mobile assets
            </div>
          </div>
          <div style={{ padding: '10px', background: 'rgba(52, 211, 153, 0.1)', borderRadius: '12px' }}>
            <CheckCircle2 size={24} color="#34d399" />
          </div>
        </div>

        {/* Card 4: Security & RBAC Status */}
        <div className="glass-panel" style={{ padding: '1rem 1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <ShieldAlert size={14} color="#c084fc" /> RBAC Security Status
            </div>
            <div style={{ fontSize: '1.1rem', fontWeight: 800, marginTop: '4px', color: '#c084fc' }}>
              {currentUser.role} ROLE
            </div>
            <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', marginTop: '2px' }}>
              JWT Bearer Auth • Express Middleware
            </div>
          </div>
          <div style={{ padding: '10px', background: 'rgba(192, 132, 252, 0.1)', borderRadius: '12px' }}>
            <ShieldAlert size={24} color="#c084fc" />
          </div>
        </div>

      </div>
    </div>
  );
};
