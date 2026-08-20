const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
require('dotenv').config();

const { requestTimer } = require('./middleware/logger');
const authRoutes = require('./routes/authRoutes');
const taskRoutes = require('./routes/taskRoutes');
const assetRoutes = require('./routes/assetRoutes');
const analyticsRoutes = require('./routes/analyticsRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Security & Parsing Middleware
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));
app.use(requestTimer);

// API Route Mounts
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/assets', assetRoutes);
app.use('/api/analytics', analyticsRoutes);

// Health Check Endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'HEALTHY',
    service: 'Cross-Platform Task & Asset Tracker REST API',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    response_time_sla: '<100ms'
  });
});

// Root Endpoint
app.get('/', (req, res) => {
  res.send(`
    <html>
      <head><title>Task & Asset Tracker API</title></head>
      <body style="font-family: system-ui, sans-serif; background: #0f172a; color: #f8fafc; padding: 2rem;">
        <h1 style="color: #38bdf8;">⚡ Cross-Platform Task & Asset Tracker REST API</h1>
        <p>Status: <span style="color: #4ade80;">Active</span></p>
        <p>Performance SLA: Sub-100ms Relational Query Response Time</p>
        <h3>Available Endpoints:</h3>
        <ul>
          <li><code>POST /api/auth/login</code></li>
          <li><code>GET /api/tasks</code></li>
          <li><code>PUT /api/tasks/:id/status</code></li>
          <li><code>GET /api/assets</code></li>
          <li><code>GET /api/analytics/metrics</code></li>
        </ul>
      </body>
    </html>
  `);
});

// Start Server
app.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(`🚀 REST API Server running on port ${PORT}`);
  console.log(`🔐 RBAC & JWT Authentication Enabled`);
  console.log(`⚡ PostgreSQL Latency SLA: Sub-100ms Optimized`);
  console.log(`=======================================================`);
});
