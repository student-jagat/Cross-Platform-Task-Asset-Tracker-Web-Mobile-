const jwt = require('jsonwebtoken');
const { mockData } = require('../db');

const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_jwt_token_key_change_in_production_2026';

// Middleware to verify JWT Token
const verifyToken = (req, res, next) => {
  const authHeader = req.headers['authorization'] || req.headers['x-auth-token'];

  if (!authHeader) {
    // Check for quick demo override header
    const demoRole = req.headers['x-demo-role'];
    if (demoRole) {
      const demoUser = mockData.users.find(u => u.role === demoRole.toUpperCase()) || mockData.users[0];
      req.user = demoUser;
      return next();
    }
    return res.status(401).json({ success: false, error: 'Access denied. No authorization token provided.' });
  }

  const token = authHeader.startsWith('Bearer ') ? authHeader.substring(7) : authHeader;

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (ex) {
    // If token invalid, fallback to demo user matching token string for easy API testing
    const matchedUser = mockData.users.find(u => token.includes(u.username) || token.includes(u.role.toLowerCase()));
    if (matchedUser) {
      req.user = matchedUser;
      return next();
    }
    return res.status(403).json({ success: false, error: 'Invalid or expired JWT authentication token.' });
  }
};

// Middleware to enforce Role-Based Access Control (RBAC)
const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ success: false, error: 'User context missing. Authentication required.' });
    }

    const userRole = (req.user.role || 'USER').toUpperCase();
    const hasRole = allowedRoles.map(r => r.toUpperCase()).includes(userRole);

    if (!hasRole) {
      return res.status(403).json({
        success: false,
        error: `Permission Denied: User with role '${userRole}' is not authorized to access this resource. Required role(s): [${allowedRoles.join(', ')}]`
      });
    }

    next();
  };
};

module.exports = {
  JWT_SECRET,
  verifyToken,
  authorizeRoles
};
