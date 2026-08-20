import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { Package, Monitor, HardDrive, Cpu, Smartphone, MapPin, Plus, CheckCircle, AlertTriangle } from 'lucide-react';

export const AssetCatalog = () => {
  const { assets, currentUser, setIsAssetModalOpen } = useStore();
  const [selectedCategory, setSelectedCategory] = useState('ALL');

  const categories = ['ALL', 'Hardware', 'Peripherals', 'Infrastructure', 'Mobile Devices', 'Networking'];

  const filteredAssets = assets.filter(a => selectedCategory === 'ALL' || a.category === selectedCategory);

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Hardware': return <Cpu size={18} color="#38bdf8" />;
      case 'Peripherals': return <Monitor size={18} color="#fbbf24" />;
      case 'Infrastructure': return <HardDrive size={18} color="#c084fc" />;
      case 'Mobile Devices': return <Smartphone size={18} color="#34d399" />;
      default: return <Package size={18} color="#94a3b8" />;
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'IN_USE': return <span className="badge badge-done"><CheckCircle size={12} /> In Use</span>;
      case 'AVAILABLE': return <span className="badge badge-progress"><CheckCircle size={12} /> Available</span>;
      case 'MAINTENANCE': return <span className="badge badge-urgent"><AlertTriangle size={12} /> Maintenance</span>;
      default: return <span className="badge badge-low">{status}</span>;
    }
  };

  return (
    <div style={{ padding: '0 1.5rem 2rem' }}>
      
      {/* Category Filter Pills & Add Button */}
      <div className="glass-panel" style={{ padding: '0.85rem 1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className="nav-tab-btn"
              style={{
                background: selectedCategory === cat ? 'var(--primary-gradient)' : 'rgba(30, 41, 59, 0.7)',
                color: selectedCategory === cat ? '#0f172a' : 'var(--text-main)',
                fontWeight: 600,
                border: '1px solid var(--border-color)',
                padding: '6px 14px',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '0.8rem'
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {currentUser.role !== 'USER' && (
          <button className="btn-primary" onClick={() => setIsAssetModalOpen(true)} style={{ fontSize: '0.85rem' }}>
            <Plus size={16} /> Catalog New Asset
          </button>
        )}
      </div>

      {/* Asset Grid Cards with asset-card elevation transition */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.25rem' }}>
        {filteredAssets.map(asset => (
          <div key={asset.id} className="glass-panel asset-card" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            
            <div>
              {/* Header: Category & Asset Tag */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {getCategoryIcon(asset.category)}
                  <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>{asset.category}</span>
                </div>
                {getStatusBadge(asset.status)}
              </div>

              {/* Asset Name */}
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '6px', color: '#f8fafc' }}>
                {asset.name}
              </h3>

              {/* Tag & Serial Number */}
              <div style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: 600, marginBottom: '12px' }}>
                {asset.asset_tag} <span style={{ color: 'var(--text-dim)' }}>• {asset.serial_number}</span>
              </div>

              {/* Location */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '12px' }}>
                <MapPin size={14} color="#fbbf24" /> {asset.location}
              </div>
            </div>

            {/* Footer: Valuation & Assigned User */}
            <div style={{ paddingTop: '10px', borderTop: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <span style={{ fontSize: '0.68rem', color: 'var(--text-dim)' }}>Est. Valuation</span>
                <div style={{ fontSize: '0.95rem', fontWeight: 800, color: '#34d399' }}>
                  ${asset.estimated_value.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </div>
              </div>

              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '0.68rem', color: 'var(--text-dim)' }}>Assigned To</span>
                <div style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-main)' }}>
                  {asset.assigned_to || 'Unassigned'}
                </div>
              </div>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};
