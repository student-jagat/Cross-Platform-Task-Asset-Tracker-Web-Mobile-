-- Seed Data for Task & Asset Tracker

-- Roles
INSERT INTO roles (id, name, description) VALUES
(1, 'ADMIN', 'Full system access, role management, audit logging access'),
(2, 'MANAGER', 'Can manage tasks, assign assets, edit records, view reports'),
(3, 'USER', 'Standard team member, can update assigned task status')
ON CONFLICT (id) DO NOTHING;

-- Demo Users (Passwords hashed for 'password123')
INSERT INTO users (id, username, email, password_hash, full_name, avatar_url) VALUES
('11111111-1111-1111-1111-111111111111', 'admin', 'admin@tracker.io', '$2a$10$wN9aWjP6nLz1Z2vX3y4z5e6f7g8h9i0j1k2l3m4n5o6p7q8r9s0t', 'Alex Rivera (Admin)', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'),
('22222222-2222-2222-2222-222222222222', 'manager', 'manager@tracker.io', '$2a$10$wN9aWjP6nLz1Z2vX3y4z5e6f7g8h9i0j1k2l3m4n5o6p7q8r9s0t', 'Sarah Chen (Manager)', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80'),
('33333333-3333-3333-3333-333333333333', 'dev_user', 'dev@tracker.io', '$2a$10$wN9aWjP6nLz1Z2vX3y4z5e6f7g8h9i0j1k2l3m4n5o6p7q8r9s0t', 'David Miller (Developer)', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80')
ON CONFLICT (id) DO NOTHING;

-- User Roles Mapping
INSERT INTO user_roles (user_id, role_id) VALUES
('11111111-1111-1111-1111-111111111111', 1),
('22222222-2222-2222-2222-222222222222', 2),
('33333333-3333-3333-3333-333333333333', 3)
ON CONFLICT DO NOTHING;

-- Assets
INSERT INTO assets (id, name, asset_tag, category, serial_number, status, location, estimated_value, metadata) VALUES
('a1111111-1111-1111-1111-111111111111', 'MacBook Pro M3 Max 16"', 'AST-MBP-001', 'Hardware', 'SN-APL-99882', 'IN_USE', 'San Francisco HQ - Desk 4A', 3499.00, '{"processor": "M3 Max", "ram": "64GB", "storage": "2TB SSD", "warranty_expires": "2027-11-15"}'),
('a2222222-2222-2222-2222-222222222222', 'Dell UltraSharp 32 4K Monitor', 'AST-MON-042', 'Peripherals', 'SN-DLL-44120', 'IN_USE', 'San Francisco HQ - Desk 4A', 899.50, '{"resolution": "3840x2160", "refresh_rate": "60Hz", "panel": "IPS Black"}'),
('a3333333-3333-3333-3333-333333333333', 'NVIDIA RTX 4090 Workstation Server', 'AST-SRV-009', 'Infrastructure', 'SN-NV-100293', 'AVAILABLE', 'Server Room Rack B-2', 4500.00, '{"vram": "24GB GDDR6X", "cuda_cores": "16384", "status_check": "passed"}'),
('a4444444-4444-4444-4444-444444444444', 'iPad Pro 12.9 M2 (Testing Unit)', 'AST-TAB-012', 'Mobile Devices', 'SN-APL-77123', 'MAINTENANCE', 'IT Lab - Locker 3', 1099.00, '{"os_version": "iOS 17.5", "screen_issue": "battery replacement pending"}'),
('a5555555-5555-5555-5555-555555555555', 'Cisco Industrial Router Catalyst 9300', 'AST-NET-088', 'Networking', 'SN-CSCO-55192', 'IN_USE', 'Building A - Network Closet', 2800.00, '{"ports": 48, "poe_budget": "740W", "firmware": "17.9.4"}')
ON CONFLICT (id) DO NOTHING;

-- Tasks
INSERT INTO tasks (id, title, description, status, priority, due_date, assigned_to_user_id, created_by_user_id, metadata) VALUES
('t1111111-1111-1111-1111-111111111111', 'Configure Redis Caching Layer for Task APIs', 'Implement Redis cache-aside strategy for high-throughput task queries to maintain sub-50ms latency under peak load.', 'IN_PROGRESS', 'HIGH', NOW() + INTERVAL '2 days', '33333333-3333-3333-3333-333333333333', '22222222-2222-2222-2222-222222222222', '{"tags": ["backend", "performance", "redis"], "estimated_hours": 8}'),
('t2222222-2222-2222-2222-222222222222', 'Deploy Dockerized PostgreSQL Cluster on Staging', 'Provision containerized Postgres database with auto-failover, replica read nodes, and automated backup cron.', 'TODO', 'URGENT', NOW() + INTERVAL '1 day', '11111111-1111-1111-1111-111111111111', '22222222-2222-2222-2222-222222222222', '{"tags": ["devops", "docker", "postgresql"], "estimated_hours": 12}'),
('t3333333-3333-3333-3333-333333333333', 'Audit RBAC JWT Authentication Flow', 'Perform security review of token validation, refresh token rotation, and fine-grained role middleware checks.', 'REVIEW', 'MEDIUM', NOW() + INTERVAL '4 days', '22222222-2222-2222-2222-222222222222', '11111111-1111-1111-1111-111111111111', '{"tags": ["security", "jwt", "rbac"], "estimated_hours": 6}'),
('t4444444-4444-4444-4444-444444444444', 'Build React Native Mobile Asset Scanner Component', 'Integrate barcode and QR code scanner in mobile interface for instant asset inventory verification.', 'DONE', 'MEDIUM', NOW() - INTERVAL '1 day', '33333333-3333-3333-3333-333333333333', '22222222-2222-2222-2222-222222222222', '{"tags": ["mobile", "react-native", "assets"], "estimated_hours": 16}'),
('t5555555-5555-5555-5555-555555555555', 'Optimize SQL Indexing for Sub-100ms Query Responses', 'Add composite indexes and GIN JSONB index structures to task and asset queries; verify execution plans with EXPLAIN ANALYZE.', 'DONE', 'HIGH', NOW() - INTERVAL '3 days', '11111111-1111-1111-1111-111111111111', '11111111-1111-1111-1111-111111111111', '{"tags": ["database", "postgresql", "indexing"], "estimated_hours": 10}')
ON CONFLICT (id) DO NOTHING;

-- Task Assets Link
INSERT INTO task_assets (task_id, asset_id, notes) VALUES
('t1111111-1111-1111-1111-111111111111', 'a1111111-1111-1111-1111-111111111111', 'Primary dev workstation used for Redis benchmarking'),
('t2222222-2222-2222-2222-222222222222', 'a3333333-3333-3333-3333-333333333333', 'Workstation server assigned for database cluster deployment'),
('t4444444-4444-4444-4444-444444444444', 'a4444444-4444-4444-4444-444444444444', 'Mobile test unit used to validate camera scan rates')
ON CONFLICT DO NOTHING;

-- Activity Logs
INSERT INTO activity_logs (user_id, action, entity_type, entity_id, details, execution_time_ms) VALUES
('11111111-1111-1111-1111-111111111111', 'CREATE_INDEX', 'DATABASE', 'idx_tasks_status_priority', '{"statement": "CREATE INDEX idx_tasks_status_priority ON tasks(status, priority)"}', 4.12),
('22222222-2222-2222-2222-222222222222', 'CREATE_TASK', 'TASK', 't1111111-1111-1111-1111-111111111111', '{"title": "Configure Redis Caching Layer"}', 12.40),
('33333333-3333-3333-3333-333333333333', 'UPDATE_TASK_STATUS', 'TASK', 't4444444-4444-4444-4444-444444444444', '{"old_status": "REVIEW", "new_status": "DONE"}', 8.95)
ON CONFLICT DO NOTHING;
