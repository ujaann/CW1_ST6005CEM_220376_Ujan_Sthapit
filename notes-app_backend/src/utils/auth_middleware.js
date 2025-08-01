const { verifyAccessToken } = require('../utils/token_utils');

function authenticateToken(req, res, next) {
  // 1. Get token from Authorization header
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (token) {
    try {
      const user = verifyAccessToken(token);
      req.user = user;
      return next();
    } catch (err) {
      
      return res.sendStatus(401);
    }
  }

  // If JWT not present or invalid, check session
  if (req.session && req.session.userId) {
    req.user = {
      id: req.session.userId,
      role: req.session.role
    };
    return next();
  }

  // Neither JWT nor session found
  return res.sendStatus(401);
}

// Role-based middleware
function requireRole(role) {
  return (req, res, next) => {
    if (!req.user) return res.sendStatus(401);
    if (req.user.role !== role) return res.sendStatus(403);
    next();
  };
}

// New session-specific middleware
function requireSession(req, res, next) {
  if (!req.session || !req.session.userId) {
    return res.sendStatus(401);
  }
  next();
}

module.exports = {
  authenticateToken,
  requireRole,
  requireSession,
};