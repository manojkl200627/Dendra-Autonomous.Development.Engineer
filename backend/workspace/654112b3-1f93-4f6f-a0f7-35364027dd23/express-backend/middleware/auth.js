// middleware/auth.js
// Lightweight, dependency-free "auth" layer (demo-grade, not for production).

const crypto = require('crypto');
const SECRET = 'demo-secret-change-me';

/** 1. Hash a plaintext password */
function hashPassword(password) {
  return crypto.createHash('sha256').update(password + SECRET).digest('hex');
}

/** 2. Generate a simple signed token for a user id */
function generateToken(userId) {
  const payload = Buffer.from(JSON.stringify({ userId, ts: Date.now() })).toString('base64');
  const signature = crypto.createHmac('sha256', SECRET).update(payload).digest('hex');
  return `${payload}.${signature}`;
}

/** 3. Verify a token and return its decoded payload, or null if invalid */
function verifyToken(token = '') {
  const [payload, signature] = token.split('.');
  if (!payload || !signature) return null;
  const expected = crypto.createHmac('sha256', SECRET).update(payload).digest('hex');
  if (expected !== signature) return null;
  try {
    return JSON.parse(Buffer.from(payload, 'base64').toString('utf8'));
  } catch {
    return null;
  }
}

/** 4. Express middleware: require a valid Authorization header */
function authenticate(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  const decoded = token ? verifyToken(token) : null;
  if (!decoded) {
    return res.status(401).json({ success: false, message: 'Unauthorized' });
  }
  req.user = decoded;
  next();
}

/** 5. Express middleware factory: require a specific role */
function authorize(role) {
  return (req, res, next) => {
    if (!req.user || req.user.role !== role) {
      return res.status(403).json({ success: false, message: 'Forbidden' });
    }
    next();
  };
}

module.exports = { hashPassword, generateToken, verifyToken, authenticate, authorize };
