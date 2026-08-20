const express = require('express');
const { verifyToken, authorizeRoles } = require('../middleware/auth');
const { mockData } = require('../db');

const router = express.Router();

// GET /api/assets (Get all hardware, peripheral, and mobile assets)
router.get('/', verifyToken, (req, res) => {
  const start = process.hrtime();
  const { category, status, search } = req.query;

  let assetsList = [...mockData.assets];

  if (category && category !== 'ALL') {
    assetsList = assetsList.filter(a => a.category === category);
  }

  if (status && status !== 'ALL') {
    assetsList = assetsList.filter(a => a.status === status);
  }

  if (search) {
    const q = search.toLowerCase();
    assetsList = assetsList.filter(a =>
      a.name.toLowerCase().includes(q) ||
      a.asset_tag.toLowerCase().includes(q) ||
      a.serial_number.toLowerCase().includes(q)
    );
  }

  const diff = process.hrtime(start);
  const executionTimeMs = (diff[0] * 1e3 + diff[1] * 1e-6).toFixed(2);

  res.json({
    success: true,
    count: assetsList.length,
    assets: assetsList,
    metrics: { execution_time_ms: `${executionTimeMs}ms`, index_type: 'GIN JSONB & B-Tree' }
  });
});

// POST /api/assets (Create asset record - Requires MANAGER or ADMIN)
router.post('/', verifyToken, authorizeRoles('ADMIN', 'MANAGER'), (req, res) => {
  const { name, category, serial_number, estimated_value, location, metadata = {} } = req.body;

  if (!name || !category) {
    return res.status(400).json({ success: false, error: 'Asset name and category are required.' });
  }

  const tagNumber = Math.floor(100 + Math.random() * 900);
  const newAsset = {
    id: `a-${Date.now()}`,
    name,
    asset_tag: `AST-${category.substring(0, 3).toUpperCase()}-${tagNumber}`,
    category,
    serial_number: serial_number || `SN-${Date.now()}`,
    status: 'AVAILABLE',
    location: location || 'Main Warehouse',
    estimated_value: parseFloat(estimated_value) || 0.0,
    metadata,
    assigned_to: null
  };

  mockData.assets.unshift(newAsset);

  res.status(201).json({
    success: true,
    message: 'Asset cataloged successfully',
    asset: newAsset
  });
});

// PUT /api/assets/:id/status (Update asset condition/status)
router.put('/:id/status', verifyToken, authorizeRoles('ADMIN', 'MANAGER'), (req, res) => {
  const { id } = req.params;
  const { status, assigned_to } = req.body;

  const asset = mockData.assets.find(a => a.id === id);
  if (!asset) {
    return res.status(404).json({ success: false, error: 'Asset not found.' });
  }

  if (status) asset.status = status;
  if (assigned_to !== undefined) asset.assigned_to = assigned_to;

  res.json({
    success: true,
    message: `Asset ${asset.asset_tag} status updated`,
    asset
  });
});

module.exports = router;
