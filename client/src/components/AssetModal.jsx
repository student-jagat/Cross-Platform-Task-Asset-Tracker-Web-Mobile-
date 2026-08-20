import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { X, Plus, Package } from 'lucide-react';

export const AssetModal = () => {
  const { isAssetModalOpen, setIsAssetModalOpen, addAsset } = useStore();
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Hardware');
  const [serialNumber, setSerialNumber] = useState('');
  const [value, setValue] = useState('1499.00');
  const [location, setLocation] = useState('San Francisco HQ - Desk 2B');

  if (!isAssetModalOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    addAsset({
      name,
      category,
      serial_number: serialNumber || `SN-${Math.floor(Math.random() * 900000)}`,
      estimated_value: parseFloat(value) || 0.0,
      location,
      assigned_to: 'Unassigned'
    });

    setName('');
    setIsAssetModalOpen(false);
  };

  return (
    <div className="modal-overlay">
      <div className="glass-panel modal-content" style={{ width: '100%', maxWidth: '480px', padding: '1.5rem', background: '#0f172a' }}>
        
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Package size={18} color="#34d399" /> Catalog New Asset
          </h3>
          <button onClick={() => setIsAssetModalOpen(false)} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', transition: 'color 0.2s' }}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '4px', display: 'block' }}>Asset Title / Device Name *</label>
            <input
              type="text"
              required
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="e.g. MacBook Air M2 15 inch"
              style={{ width: '100%', background: 'rgba(30, 41, 59, 0.8)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '8px 12px', color: 'var(--text-main)', outline: 'none', transition: 'border-color 0.2s' }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '4px', display: 'block' }}>Category</label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value)}
                style={{ width: '100%', background: 'rgba(30, 41, 59, 0.8)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '8px 12px', color: 'var(--text-main)', outline: 'none' }}
              >
                <option value="Hardware">Hardware</option>
                <option value="Peripherals">Peripherals</option>
                <option value="Infrastructure">Infrastructure</option>
                <option value="Mobile Devices">Mobile Devices</option>
                <option value="Networking">Networking</option>
              </select>
            </div>

            <div>
              <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '4px', display: 'block' }}>Est. Value ($)</label>
              <input
                type="number"
                step="0.01"
                value={value}
                onChange={e => setValue(e.target.value)}
                style={{ width: '100%', background: 'rgba(30, 41, 59, 0.8)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '8px 12px', color: 'var(--text-main)', outline: 'none', transition: 'border-color 0.2s' }}
              />
            </div>
          </div>

          <div>
            <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '4px', display: 'block' }}>Serial Number</label>
            <input
              type="text"
              value={serialNumber}
              onChange={e => setSerialNumber(e.target.value)}
              placeholder="SN-APL-12345"
              style={{ width: '100%', background: 'rgba(30, 41, 59, 0.8)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '8px 12px', color: 'var(--text-main)', outline: 'none', transition: 'border-color 0.2s' }}
            />
          </div>

          <div>
            <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '4px', display: 'block' }}>Location</label>
            <input
              type="text"
              value={location}
              onChange={e => setLocation(e.target.value)}
              placeholder="Server Room Rack C-1"
              style={{ width: '100%', background: 'rgba(30, 41, 59, 0.8)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '8px 12px', color: 'var(--text-main)', outline: 'none', transition: 'border-color 0.2s' }}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '8px' }}>
            <button type="button" className="btn-secondary" onClick={() => setIsAssetModalOpen(false)}>Cancel</button>
            <button type="submit" className="btn-primary"><Plus size={16} /> Catalog Asset</button>
          </div>
        </form>

      </div>
    </div>
  );
};
