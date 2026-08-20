import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { Smartphone, CheckCircle, Clock, Package, ShieldCheck, QrCode, ArrowRight, Bell, User } from 'lucide-react';

export const MobileSimulator = () => {
  const { tasks, assets, updateTaskStatus, currentUser } = useStore();
  const [mobileTab, setMobileTab] = useState('tasks'); // 'tasks', 'assets', 'scan'

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '1rem 0 3rem' }}>
      
      {/* Description Banner */}
      <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <h2 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
          <Smartphone size={20} color="#c084fc" /> React Native Mobile Client Simulator
        </h2>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          Simulating unified cross-platform mobile UI with real-time state synchronization
        </p>
      </div>

      {/* Phone Hardware Container */}
      <div className="phone-frame">
        
        {/* Notch */}
        <div className="phone-notch" />

        {/* Mobile Header Bar */}
        <div style={{ background: 'rgba(15, 23, 42, 0.95)', padding: '12px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '8px', background: 'var(--primary-gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, color: '#0f172a', fontSize: '0.75rem' }}>
              RN
            </div>
            <div>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#f8fafc' }}>Tracker Mobile</div>
              <div style={{ fontSize: '0.62rem', color: '#34d399' }}>● Connected (Sub-100ms API)</div>
            </div>
          </div>
          <Bell size={16} color="var(--text-muted)" />
        </div>

        {/* Mobile Viewport Content Area */}
        <div style={{ flex: 1, padding: '12px', overflowY: 'auto', background: '#090d16' }}>
          
          {mobileTab === 'tasks' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Assigned Workflows ({tasks.length})
              </div>

              {tasks.slice(0, 4).map(task => (
                <div key={task.id} style={{ background: 'rgba(15, 23, 42, 0.9)', padding: '12px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <span className="badge badge-medium" style={{ fontSize: '0.6rem', padding: '2px 6px' }}>{task.priority}</span>
                    <span style={{ fontSize: '0.65rem', color: '#38bdf8' }}>{task.status}</span>
                  </div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#f8fafc', marginBottom: '4px' }}>
                    {task.title}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '8px' }}>
                    <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>{task.assigned_to_name}</span>
                    <button
                      onClick={() => updateTaskStatus(task.id, task.status === 'DONE' ? 'TODO' : 'DONE')}
                      style={{ background: 'rgba(56, 189, 248, 0.15)', color: '#38bdf8', border: '1px solid rgba(56, 189, 248, 0.3)', borderRadius: '6px', padding: '3px 8px', fontSize: '0.65rem', fontWeight: 600, cursor: 'pointer' }}
                    >
                      {task.status === 'DONE' ? 'Reopen' : 'Complete'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {mobileTab === 'assets' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                Nearby Hardware Assets
              </div>
              {assets.map(asset => (
                <div key={asset.id} style={{ background: 'rgba(15, 23, 42, 0.9)', padding: '10px 12px', borderRadius: '12px', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#f8fafc' }}>{asset.name}</div>
                    <div style={{ fontSize: '0.65rem', color: 'var(--primary)' }}>{asset.asset_tag}</div>
                  </div>
                  <span className="badge badge-done" style={{ fontSize: '0.58rem' }}>${asset.estimated_value}</span>
                </div>
              ))}
            </div>
          )}

          {mobileTab === 'scan' && (
            <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
              <div style={{ width: '120px', height: '120px', margin: '0 auto 1rem', border: '2px dashed var(--primary)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(56, 189, 248, 0.05)' }}>
                <QrCode size={64} color="#38bdf8" />
              </div>
              <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#f8fafc' }}>QR / Barcode Scanner</div>
              <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                Point camera at asset tag barcode for instant sub-100ms lookup
              </p>
            </div>
          )}

        </div>

        {/* Mobile Bottom Navigation Bar */}
        <div style={{ background: '#0f172a', borderTop: '1px solid var(--border-color)', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', padding: '8px 0' }}>
          <button
            onClick={() => setMobileTab('tasks')}
            style={{ background: 'transparent', border: 'none', color: mobileTab === 'tasks' ? '#38bdf8' : 'var(--text-muted)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px', fontSize: '0.65rem', cursor: 'pointer' }}
          >
            <Clock size={18} /> Workflows
          </button>
          <button
            onClick={() => setMobileTab('scan')}
            style={{ background: 'transparent', border: 'none', color: mobileTab === 'scan' ? '#38bdf8' : 'var(--text-muted)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px', fontSize: '0.65rem', cursor: 'pointer' }}
          >
            <QrCode size={18} /> Scan Tag
          </button>
          <button
            onClick={() => setMobileTab('assets')}
            style={{ background: 'transparent', border: 'none', color: mobileTab === 'assets' ? '#38bdf8' : 'var(--text-muted)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px', fontSize: '0.65rem', cursor: 'pointer' }}
          >
            <Package size={18} /> Assets
          </button>
        </div>

      </div>

    </div>
  );
};
