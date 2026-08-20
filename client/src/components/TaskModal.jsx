import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { X, Plus, Sparkles } from 'lucide-react';

export const TaskModal = () => {
  const { isTaskModalOpen, setIsTaskModalOpen, addTask } = useStore();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('MEDIUM');
  const [assignedTo, setAssignedTo] = useState('David Miller (Developer)');
  const [tagInput, setTagInput] = useState('backend, performance');

  if (!isTaskModalOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    addTask({
      title,
      description,
      priority,
      assigned_to_name: assignedTo,
      metadata: { tags: tagInput.split(',').map(t => t.trim()).filter(Boolean) }
    });

    setTitle('');
    setDescription('');
    setIsTaskModalOpen(false);
  };

  return (
    <div className="modal-overlay">
      <div className="glass-panel modal-content" style={{ width: '100%', maxWidth: '480px', padding: '1.5rem', background: '#0f172a' }}>
        
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sparkles size={18} color="#38bdf8" /> Create New Task Workflow
          </h3>
          <button onClick={() => setIsTaskModalOpen(false)} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', transition: 'color 0.2s' }}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '4px', display: 'block' }}>Task Title *</label>
            <input
              type="text"
              required
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="e.g. Implement WebSocket Real-time Task Sync"
              style={{ width: '100%', background: 'rgba(30, 41, 59, 0.8)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '8px 12px', color: 'var(--text-main)', outline: 'none', transition: 'border-color 0.2s' }}
            />
          </div>

          <div>
            <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '4px', display: 'block' }}>Description</label>
            <textarea
              rows={3}
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Workflow execution details, acceptance criteria..."
              style={{ width: '100%', background: 'rgba(30, 41, 59, 0.8)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '8px 12px', color: 'var(--text-main)', outline: 'none', transition: 'border-color 0.2s' }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '4px', display: 'block' }}>Priority</label>
              <select
                value={priority}
                onChange={e => setPriority(e.target.value)}
                style={{ width: '100%', background: 'rgba(30, 41, 59, 0.8)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '8px 12px', color: 'var(--text-main)', outline: 'none' }}
              >
                <option value="URGENT">Urgent</option>
                <option value="HIGH">High</option>
                <option value="MEDIUM">Medium</option>
                <option value="LOW">Low</option>
              </select>
            </div>

            <div>
              <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '4px', display: 'block' }}>Assignee</label>
              <select
                value={assignedTo}
                onChange={e => setAssignedTo(e.target.value)}
                style={{ width: '100%', background: 'rgba(30, 41, 59, 0.8)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '8px 12px', color: 'var(--text-main)', outline: 'none' }}
              >
                <option value="David Miller (Developer)">David Miller (Developer)</option>
                <option value="Sarah Chen (Manager)">Sarah Chen (Manager)</option>
                <option value="Alex Rivera (Admin)">Alex Rivera (Admin)</option>
              </select>
            </div>
          </div>

          <div>
            <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '4px', display: 'block' }}>Tags (comma-separated)</label>
            <input
              type="text"
              value={tagInput}
              onChange={e => setTagInput(e.target.value)}
              placeholder="api, postgresql, container"
              style={{ width: '100%', background: 'rgba(30, 41, 59, 0.8)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '8px 12px', color: 'var(--text-main)', outline: 'none', transition: 'border-color 0.2s' }}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '8px' }}>
            <button type="button" className="btn-secondary" onClick={() => setIsTaskModalOpen(false)}>Cancel</button>
            <button type="submit" className="btn-primary"><Plus size={16} /> Create Task</button>
          </div>
        </form>

      </div>
    </div>
  );
};
