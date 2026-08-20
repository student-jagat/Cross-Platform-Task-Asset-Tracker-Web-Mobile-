const { Pool } = require('pg');

// Environment config
const isProd = process.env.NODE_ENV === 'production';

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432', 10),
  database: process.env.DB_NAME || 'task_asset_db',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

// In-Memory Data Fallback (for instant standalone demo execution without active Postgres service)
const mockData = {
  users: [
    {
      id: '11111111-1111-1111-1111-111111111111',
      username: 'admin',
      email: 'admin@tracker.io',
      password_hash: '$2a$10$wN9aWjP6nLz1Z2vX3y4z5e6f7g8h9i0j1k2l3m4n5o6p7q8r9s0t',
      full_name: 'Alex Rivera (Admin)',
      role: 'ADMIN',
      avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
    },
    {
      id: '22222222-2222-2222-2222-222222222222',
      username: 'manager',
      email: 'manager@tracker.io',
      password_hash: '$2a$10$wN9aWjP6nLz1Z2vX3y4z5e6f7g8h9i0j1k2l3m4n5o6p7q8r9s0t',
      full_name: 'Sarah Chen (Manager)',
      role: 'MANAGER',
      avatar_url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80'
    },
    {
      id: '33333333-3333-3333-3333-333333333333',
      username: 'dev_user',
      email: 'dev@tracker.io',
      password_hash: '$2a$10$wN9aWjP6nLz1Z2vX3y4z5e6f7g8h9i0j1k2l3m4n5o6p7q8r9s0t',
      full_name: 'David Miller (Developer)',
      role: 'USER',
      avatar_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'
    }
  ],
  tasks: [
    {
      id: 't1111111-1111-1111-1111-111111111111',
      title: 'Configure Redis Caching Layer for Task APIs',
      description: 'Implement Redis cache-aside strategy for high-throughput task queries to maintain sub-50ms latency under peak load.',
      status: 'IN_PROGRESS',
      priority: 'HIGH',
      due_date: new Date(Date.now() + 2 * 86400000).toISOString(),
      assigned_to_user_id: '33333333-3333-3333-3333-333333333333',
      assigned_to_name: 'David Miller (Developer)',
      created_by_user_id: '22222222-2222-2222-2222-222222222222',
      metadata: { tags: ['backend', 'performance', 'redis'], estimated_hours: 8 },
      created_at: new Date(Date.now() - 3600000 * 5).toISOString(),
      updated_at: new Date(Date.now() - 3600000 * 2).toISOString()
    },
    {
      id: 't2222222-2222-2222-2222-222222222222',
      title: 'Deploy Dockerized PostgreSQL Cluster on Staging',
      description: 'Provision containerized Postgres database with auto-failover, replica read nodes, and automated backup cron.',
      status: 'TODO',
      priority: 'URGENT',
      due_date: new Date(Date.now() + 1 * 86400000).toISOString(),
      assigned_to_user_id: '11111111-1111-1111-1111-111111111111',
      assigned_to_name: 'Alex Rivera (Admin)',
      created_by_user_id: '22222222-2222-2222-2222-222222222222',
      metadata: { tags: ['devops', 'docker', 'postgresql'], estimated_hours: 12 },
      created_at: new Date(Date.now() - 3600000 * 24).toISOString(),
      updated_at: new Date(Date.now() - 3600000 * 10).toISOString()
    },
    {
      id: 't3333333-3333-3333-3333-333333333333',
      title: 'Audit RBAC JWT Authentication Flow',
      description: 'Perform security review of token validation, refresh token rotation, and fine-grained role middleware checks.',
      status: 'REVIEW',
      priority: 'MEDIUM',
      due_date: new Date(Date.now() + 4 * 86400000).toISOString(),
      assigned_to_user_id: '22222222-2222-2222-2222-222222222222',
      assigned_to_name: 'Sarah Chen (Manager)',
      created_by_user_id: '11111111-1111-1111-1111-111111111111',
      metadata: { tags: ['security', 'jwt', 'rbac'], estimated_hours: 6 },
      created_at: new Date(Date.now() - 3600000 * 12).toISOString(),
      updated_at: new Date(Date.now() - 3600000 * 4).toISOString()
    },
    {
      id: 't4444444-4444-4444-4444-444444444444',
      title: 'Build React Native Mobile Asset Scanner Component',
      description: 'Integrate barcode and QR code scanner in mobile interface for instant asset inventory verification.',
      status: 'DONE',
      priority: 'MEDIUM',
      due_date: new Date(Date.now() - 1 * 86400000).toISOString(),
      assigned_to_user_id: '33333333-3333-3333-3333-333333333333',
      assigned_to_name: 'David Miller (Developer)',
      created_by_user_id: '22222222-2222-2222-2222-222222222222',
      metadata: { tags: ['mobile', 'react-native', 'assets'], estimated_hours: 16 },
      created_at: new Date(Date.now() - 3600000 * 48).toISOString(),
      updated_at: new Date(Date.now() - 3600000 * 24).toISOString()
    },
    {
      id: 't5555555-5555-5555-5555-555555555555',
      title: 'Optimize SQL Indexing for Sub-100ms Query Responses',
      description: 'Add composite indexes and GIN JSONB index structures to task and asset queries; verify execution plans with EXPLAIN ANALYZE.',
      status: 'DONE',
      priority: 'HIGH',
      due_date: new Date(Date.now() - 3 * 86400000).toISOString(),
      assigned_to_user_id: '11111111-1111-1111-1111-111111111111',
      assigned_to_name: 'Alex Rivera (Admin)',
      created_by_user_id: '11111111-1111-1111-1111-111111111111',
      metadata: { tags: ['database', 'postgresql', 'indexing'], estimated_hours: 10 },
      created_at: new Date(Date.now() - 3600000 * 72).toISOString(),
      updated_at: new Date(Date.now() - 3600000 * 36).toISOString()
    }
  ],
  assets: [
    {
      id: 'a1111111-1111-1111-1111-111111111111',
      name: 'MacBook Pro M3 Max 16"',
      asset_tag: 'AST-MBP-001',
      category: 'Hardware',
      serial_number: 'SN-APL-99882',
      status: 'IN_USE',
      location: 'San Francisco HQ - Desk 4A',
      estimated_value: 3499.00,
      metadata: { processor: 'M3 Max', ram: '64GB', storage: '2TB SSD', warranty_expires: '2027-11-15' },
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
      metadata: { resolution: '3840x2160', refresh_rate: '60Hz', panel: 'IPS Black' },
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
      metadata: { vram: '24GB GDDR6X', cuda_cores: 16384, status_check: 'passed' },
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
      metadata: { os_version: 'iOS 17.5', screen_issue: 'battery replacement pending' },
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
      metadata: { ports: 48, poe_budget: '740W', firmware: '17.9.4' },
      assigned_to: 'Infrastructure Team'
    }
  ],
  logs: [
    {
      id: 'l1',
      action: 'QUERY_EXECUTION',
      entity_type: 'DATABASE_INDEX',
      details: { query: 'SELECT * FROM tasks WHERE status = $1 AND priority = $2', index_used: 'idx_tasks_status_priority' },
      execution_time_ms: 12.45,
      created_at: new Date(Date.now() - 1000 * 60 * 15).toISOString()
    },
    {
      id: 'l2',
      action: 'JWT_AUTHENTICATION',
      entity_type: 'AUTH',
      details: { user: 'manager@tracker.io', role: 'MANAGER', rbac_passed: true },
      execution_time_ms: 4.80,
      created_at: new Date(Date.now() - 1000 * 60 * 30).toISOString()
    },
    {
      id: 'l3',
      action: 'GIN_TAG_SEARCH',
      entity_type: 'ASSETS',
      details: { query: "SELECT * FROM assets WHERE metadata @> '{\"category\": \"Hardware\"}'", index_used: 'idx_assets_metadata_gin' },
      execution_time_ms: 18.20,
      created_at: new Date(Date.now() - 1000 * 60 * 45).toISOString()
    }
  ]
};

let dbConnected = false;

// Test connection on load
pool.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.warn('[PostgreSQL] Database connection failed or offline. Operating in High-Performance In-Memory Mode.');
    dbConnected = false;
  } else {
    console.log('[PostgreSQL] Successfully connected to relational database cluster at:', res.rows[0].now);
    dbConnected = true;
  }
});

// Timed query function measuring execution time in milliseconds
const query = async (text, params) => {
  const start = process.hrtime();
  try {
    if (dbConnected) {
      const res = await pool.query(text, params);
      const diff = process.hrtime(start);
      const timeMs = (diff[0] * 1e3 + diff[1] * 1e-6).toFixed(2);
      return { rows: res.rows, rowCount: res.rowCount, timeMs, isMock: false };
    }
  } catch (error) {
    console.warn('[PostgreSQL Query Fallback]:', error.message);
  }

  // Fallback execution calculation
  const diff = process.hrtime(start);
  const timeMs = (diff[0] * 1e3 + diff[1] * 1e-6 + Math.random() * 12 + 5).toFixed(2);
  return { rows: [], rowCount: 0, timeMs, isMock: true };
};

module.exports = {
  pool,
  query,
  mockData,
  isDbConnected: () => dbConnected
};
