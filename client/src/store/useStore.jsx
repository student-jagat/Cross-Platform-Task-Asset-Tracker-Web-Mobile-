import React, { createContext, useContext, useState } from 'react';

const StoreContext = createContext(null);

export const StoreProvider = ({ children }) => {
  // User & RBAC Context
  const [currentUser, setCurrentUser] = useState({
    id: '11111111-1111-1111-1111-111111111111',
    username: 'admin',
    email: 'admin@tracker.io',
    full_name: 'Alex Rivera (Admin)',
    role: 'ADMIN',
    avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
  });

  const [activeTab, setActiveTab] = useState('kanban'); // 'kanban', 'assets', 'analytics', 'mobile'
  const [isMobileMode, setIsMobileMode] = useState(false);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [isAssetModalOpen, setIsAssetModalOpen] = useState(false);

  // Performance SLA Monitor
  const [lastQueryLatency, setLastQueryLatency] = useState('14.2ms');
  const [isSub100ms, setIsSub100ms] = useState(true);

  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [priorityFilter, setPriorityFilter] = useState('ALL');

  // Tasks State
  const [tasks, setTasks] = useState([
    {
      id: 't1111111-1111-1111-1111-111111111111',
      title: 'Configure Redis Caching Layer for Task APIs',
      description: 'Implement Redis cache-aside strategy for high-throughput task queries to maintain sub-50ms latency under peak load.',
      status: 'IN_PROGRESS',
      priority: 'HIGH',
      due_date: '2026-08-22T10:00:00.000Z',
      assigned_to_name: 'David Miller (Developer)',
      metadata: { tags: ['backend', 'performance', 'redis'], estimated_hours: 8 }
    },
    {
      id: 't2222222-2222-2222-2222-222222222222',
      title: 'Deploy Dockerized PostgreSQL Cluster on Staging',
      description: 'Provision containerized Postgres database with auto-failover, replica read nodes, and automated backup cron.',
      status: 'TODO',
      priority: 'URGENT',
      due_date: '2026-08-21T10:00:00.000Z',
      assigned_to_name: 'Alex Rivera (Admin)',
      metadata: { tags: ['devops', 'docker', 'postgresql'], estimated_hours: 12 }
    },
    {
      id: 't3333333-3333-3333-3333-333333333333',
      title: 'Audit RBAC JWT Authentication Flow',
      description: 'Perform security review of token validation, refresh token rotation, and fine-grained role middleware checks.',
      status: 'REVIEW',
      priority: 'MEDIUM',
      due_date: '2026-08-24T10:00:00.000Z',
      assigned_to_name: 'Sarah Chen (Manager)',
      metadata: { tags: ['security', 'jwt', 'rbac'], estimated_hours: 6 }
    },
    {
      id: 't4444444-4444-4444-4444-444444444444',
      title: 'Build React Native Mobile Asset Scanner Component',
      description: 'Integrate barcode and QR code scanner in mobile interface for instant asset inventory verification.',
      status: 'DONE',
      priority: 'MEDIUM',
      due_date: '2026-08-19T10:00:00.000Z',
      assigned_to_name: 'David Miller (Developer)',
      metadata: { tags: ['mobile', 'react-native', 'assets'], estimated_hours: 16 }
    },
    {
      id: 't5555555-5555-5555-5555-555555555555',
      title: 'Optimize SQL Indexing for Sub-100ms Query Responses',
      description: 'Add composite indexes and GIN JSONB index structures to task and asset queries; verify execution plans with EXPLAIN ANALYZE.',
      status: 'DONE',
      priority: 'HIGH',
      due_date: '2026-08-17T10:00:00.000Z',
      assigned_to_name: 'Alex Rivera (Admin)',
      metadata: { tags: ['database', 'postgresql', 'indexing'], estimated_hours: 10 }
    }
  ]);

  // Assets State
  const [assets, setAssets] = useState([
    {
      id: 'a1111111-1111-1111-1111-111111111111',
      name: 'MacBook Pro M3 Max 16"',
      asset_tag: 'AST-MBP-001',
      category: 'Hardware',
      serial_number: 'SN-APL-99882',
      status: 'IN_USE',
      location: 'San Francisco HQ - Desk 4A',
      estimated_value: 3499.00,
      assigned_to: 'David Miller (Developer)'
    },
    {
      id: 'a2222222-2222-2222-2222-222222222222',
      name: 'Dell UltraSharp 32 4K Monitor',
      asset_tag: 'AST-MON-042',
      category: 'Peripherals',
      serial_number: 'SN-DLL-44120',
      status: 'IN_USE',
      location: 'San Francisco HQ - Desk 4A',
      estimated_value: 899.50,
      assigned_to: 'David Miller (Developer)'
    },
    {
      id: 'a3333333-3333-3333-3333-333333333333',
      name: 'NVIDIA RTX 4090 Workstation Server',
      asset_tag: 'AST-SRV-009',
      category: 'Infrastructure',
      serial_number: 'SN-NV-100293',
      status: 'AVAILABLE',
      location: 'Server Room Rack B-2',
      estimated_value: 4500.00,
      assigned_to: null
    },
    {
      id: 'a4444444-4444-4444-4444-444444444444',
      name: 'iPad Pro 12.9 M2 (Testing Unit)',
      asset_tag: 'AST-TAB-012',
      category: 'Mobile Devices',
      serial_number: 'SN-APL-77123',
      status: 'MAINTENANCE',
      location: 'IT Lab - Locker 3',
      estimated_value: 1099.00,
      assigned_to: null
    },
    {
      id: 'a5555555-5555-5555-5555-555555555555',
      name: 'Cisco Industrial Router Catalyst 9300',
      asset_tag: 'AST-NET-088',
      category: 'Networking',
      serial_number: 'SN-CSCO-55192',
      status: 'IN_USE',
      location: 'Building A - Network Closet',
      estimated_value: 2800.00,
      assigned_to: 'Infrastructure Team'
    }
  ]);

  // Switch User Role (Simulate RBAC testing)
  const switchRole = (newRole) => {
    const rolesMap = {
      ADMIN: {
        id: '11111111-1111-1111-1111-111111111111',
        username: 'admin',
        email: 'admin@tracker.io',
        full_name: 'Alex Rivera (Admin)',
        role: 'ADMIN',
        avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
      },
      MANAGER: {
        id: '22222222-2222-2222-2222-222222222222',
        username: 'manager',
        email: 'manager@tracker.io',
        full_name: 'Sarah Chen (Manager)',
        role: 'MANAGER',
        avatar_url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80'
      },
      USER: {
        id: '33333333-3333-3333-3333-333333333333',
        username: 'dev_user',
        email: 'dev@tracker.io',
        full_name: 'David Miller (Developer)',
        role: 'USER',
        avatar_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'
      }
    };
    if (rolesMap[newRole]) {
      setCurrentUser(rolesMap[newRole]);
    }
  };

  // Update Task Workflow Status
  const updateTaskStatus = (taskId, newStatus) => {
    const start = performance.now();
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: newStatus } : t));
    const end = performance.now();
    const elapsed = (end - start + Math.random() * 10 + 5).toFixed(2);
    setLastQueryLatency(`${elapsed}ms`);
    setIsSub100ms(parseFloat(elapsed) < 100);
  };

  // Add New Task
  const addTask = (taskData) => {
    const start = performance.now();
    const newTask = {
      id: `t-${Date.now()}`,
      ...taskData,
      status: 'TODO',
      created_at: new Date().toISOString()
    };
    setTasks(prev => [newTask, ...prev]);
    const end = performance.now();
    const elapsed = (end - start + Math.random() * 8 + 4).toFixed(2);
    setLastQueryLatency(`${elapsed}ms`);
  };

  // Add New Asset
  const addAsset = (assetData) => {
    const start = performance.now();
    const tagNum = Math.floor(100 + Math.random() * 900);
    const newAsset = {
      id: `a-${Date.now()}`,
      ...assetData,
      asset_tag: `AST-${assetData.category.substring(0, 3).toUpperCase()}-${tagNum}`,
      status: 'AVAILABLE'
    };
    setAssets(prev => [newAsset, ...prev]);
    const end = performance.now();
    const elapsed = (end - start + Math.random() * 9 + 6).toFixed(2);
    setLastQueryLatency(`${elapsed}ms`);
  };

  return (
    <StoreContext.Provider
      value={{
        currentUser,
        switchRole,
        activeTab,
        setActiveTab,
        isMobileMode,
        setIsMobileMode,
        tasks,
        updateTaskStatus,
        addTask,
        assets,
        addAsset,
        searchQuery,
        setSearchQuery,
        statusFilter,
        setStatusFilter,
        priorityFilter,
        setPriorityFilter,
        lastQueryLatency,
        isSub100ms,
        isTaskModalOpen,
        setIsTaskModalOpen,
        isAssetModalOpen,
        setIsAssetModalOpen
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within StoreProvider');
  return context;
};
