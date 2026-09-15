// NOTE: validateEmail ended up in models/Order.js and sendEmail ended up in
// models/User.js. Both belong here instead.

function formatResponse(success, data = null, message = '') {
  return { success, data, message };
}

function logger(label, payload) {
  console.log(`[${new Date().toISOString()}] ${label}:`, payload);
}

function errorHandler(err, req, res, next) {
  console.error(err.stack);
  res.status(err.status || 500).json({ success: false, message: err.message || 'Server error' });
}

module.exports = { formatResponse, logger, errorHandler };
