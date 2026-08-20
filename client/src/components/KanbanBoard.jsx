import React from 'react';
import { useStore } from '../store/useStore';
import { Search, Filter, ArrowRight, UserCheck, Calendar } from 'lucide-react';

const COLUMNS = [
  { id: 'TODO', title: 'To Do', color: '#38bdf8' },
  { id: 'IN_PROGRESS', title: 'In Progress', color: '#fbbf24' },
  { id: 'REVIEW', title: 'Under Review', color: '#c084fc' },
  { id: 'DONE', title: 'Completed', color: '#34d399' }
];

export const KanbanBoard = () => {
  const {
    tasks,
    updateTaskStatus,
    searchQuery,
    setSearchQuery,
    statusFilter,
    priorityFilter,
    setPriorityFilter
  } = useStore();

  // Filter tasks based on search & filters
  const filteredTasks = tasks.filter(t => {
    const matchesSearch = !searchQuery || t.title.toLowerCase().includes(searchQuery.toLowerCase()) || t.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'ALL' || t.status === statusFilter;
    const matchesPriority = priorityFilter === 'ALL' || t.priority === priorityFilter;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  const getPriorityBadgeClass = (priority) => {
    switch (priority) {
      case 'URGENT': return 'badge-urgent';
      case 'HIGH': return 'badge-high';
      case 'MEDIUM': return 'badge-medium';
      default: return 'badge-low';
    }
  };

  const getNextStatus = (currentStatus) => {
    const sequence = ['TODO', 'IN_PROGRESS', 'REVIEW', 'DONE'];
    const idx = sequence.indexOf(currentStatus);
    return idx < sequence.length - 1 ? sequence[idx + 1] : sequence[0];
  };

  return (
    <div style={{ padding: '0 1.5rem 2rem' }}>
      
      {/* Controls Bar: Search & Priority Filter */}
      <div className="glass-panel" style={{ padding: '0.85rem 1.25rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        
        {/* Search Input */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(15, 23, 42, 0.7)', padding: '6px 12px', borderRadius: '10px', border: '1px solid var(--border-color)', minWidth: '260px', transition: 'border-color 0.2s ease' }}>
          <Search size={16} color="var(--text-muted)" />
          <input
            type="text"
            placeholder="Search tasks, tags, or description..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ background: 'transparent', border: 'none', color: 'var(--text-main)', width: '100%', outline: 'none', fontSize: '0.85rem' }}
          />
        </div>

        {/* Priority Filter */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            <Filter size={14} /> Priority:
          </div>
          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            style={{ background: 'rgba(30, 41, 59, 0.8)', color: 'var(--text-main)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '6px 10px', fontSize: '0.8rem', outline: 'none', cursor: 'pointer', transition: 'border-color 0.2s ease' }}
          >
            <option value="ALL">All Priorities</option>
            <option value="URGENT">Urgent</option>
            <option value="HIGH">High</option>
            <option value="MEDIUM">Medium</option>
            <option value="LOW">Low</option>
          </select>
        </div>

      </div>

      {/* Kanban Board Columns Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
        {COLUMNS.map(col => {
          const colTasks = filteredTasks.filter(t => t.status === col.id);

          return (
            <div key={col.id} className="glass-panel" style={{ padding: '1rem', background: 'rgba(15, 23, 42, 0.4)', minHeight: '520px', display: 'flex', flexDirection: 'column' }}>
              
              {/* Column Header */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border-color)', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: col.color, boxShadow: `0 0 10px ${col.color}` }} />
                  <h3 style={{ fontSize: '0.95rem', fontWeight: 700 }}>{col.title}</h3>
                </div>
                <span style={{ fontSize: '0.75rem', background: 'rgba(30, 41, 59, 0.8)', color: 'var(--text-muted)', padding: '2px 8px', borderRadius: '12px', fontWeight: 600, transition: 'all 0.2s' }}>
                  {colTasks.length}
                </span>
              </div>

              {/* Task Cards with task-card dynamic hover elevation */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1 }}>
                {colTasks.map(task => (
                  <div
                    key={task.id}
                    className="glass-panel task-card"
                    style={{
                      padding: '1rem',
                      background: 'rgba(15, 23, 42, 0.85)',
                      borderLeft: `4px solid ${col.color}`,
                      position: 'relative'
                    }}
                  >
                    {/* Header: Priority Badge */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                      <span className={`badge ${getPriorityBadgeClass(task.priority)}`}>
                        {task.priority}
                      </span>
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-dim)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Calendar size={12} /> {task.due_date ? new Date(task.due_date).toLocaleDateString() : 'No date'}
                      </span>
                    </div>

                    {/* Task Title & Description */}
                    <h4 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '6px', color: '#f8fafc', lineHeight: 1.3 }}>
                      {task.title}
                    </h4>
                    <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '12px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {task.description}
                    </p>

                    {/* Task Metadata Tags */}
                    {task.metadata?.tags && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginBottom: '12px' }}>
                        {task.metadata.tags.map((tag, i) => (
                          <span key={i} style={{ fontSize: '0.65rem', background: 'rgba(56, 189, 248, 0.1)', color: '#38bdf8', padding: '2px 6px', borderRadius: '4px', transition: 'all 0.2s' }}>
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Card Footer: Assignee & Workflow Transition */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '8px', borderTop: '1px solid rgba(255, 255, 255, 0.05)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                        <UserCheck size={14} color="#34d399" /> {task.assigned_to_name || 'Assigned'}
                      </div>

                      <button
                        onClick={() => updateTaskStatus(task.id, getNextStatus(task.status))}
                        className="btn-secondary"
                        style={{ padding: '4px 8px', fontSize: '0.7rem' }}
                        title="Move to Next Workflow Stage"
                      >
                        Move <ArrowRight size={12} />
                      </button>
                    </div>

                  </div>
                ))}

                {colTasks.length === 0 && (
                  <div style={{ textAlign: 'center', padding: '2rem 1rem', color: 'var(--text-dim)', fontSize: '0.8rem', fontStyle: 'italic' }}>
                    No tasks in {col.title}
                  </div>
                )}
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
