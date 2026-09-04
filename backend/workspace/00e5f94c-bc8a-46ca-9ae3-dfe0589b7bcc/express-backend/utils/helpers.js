// utils/helpers.js
// Generic helper functions used across the backend.

let idCounter = 1000;

/** 1. Standard success response shape */
function formatResponse(data, message = 'OK') {
  return { success: true, message, data };
}

/** 2. Standard error response shape */
function formatError(message, code = 500) {
  return { success: false, message, code };
}

/** 3. Simple pagination helper */
function paginate(array, page = 1, limit = 10) {
  const start = (page - 1) * limit;
  const end = start + limit;
  return {
    total: array.length,
    page: Number(page),
    limit: Number(limit),
    results: array.slice(start, end),
  };
}

/** 4. Strip dangerous characters from a string */
function sanitizeInput(str = '') {
  return String(str).replace(/[<>$]/g, '').trim();
}

/** 5. Generate a pseudo-unique ID */
function generateId(prefix = 'id') {
  idCounter += 1;
  return `${prefix}_${Date.now()}_${idCounter}`;
}

/** 6. Validate an email address format */
function validateEmail(email = '') {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/** 7. Validate password strength (min 8 chars, letter + number) */
function validatePassword(password = '') {
  return /^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(password);
}

/** 8. Async sleep utility, useful for simulating latency */
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

module.exports = {
  formatResponse,
  formatError,
  paginate,
  sanitizeInput,
  generateId,
  validateEmail,
  validatePassword,
  sleep,
};
