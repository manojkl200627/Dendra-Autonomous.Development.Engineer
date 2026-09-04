// controllers/userController.js

const userModel = require('../models/userModel');
const { generateToken } = require('../middleware/auth');
const { formatResponse, formatError, validateEmail, validatePassword, paginate } = require('../utils/helpers');

/** 1. Register a new user */
function register(req, res) {
  const { name, email, password } = req.body || {};
  if (!name || !validateEmail(email) || !validatePassword(password)) {
    return res.status(400).json(formatError('Invalid registration data'));
  }
  if (userModel.findUserByEmail(email)) {
    return res.status(409).json(formatError('Email already registered'));
  }
  const user = userModel.createUser({ name, email, password });
  const token = generateToken(user.id);
  return res.status(201).json(formatResponse({ user: safeUser(user), token }, 'User registered'));
}

/** 2. Log a user in */
function login(req, res) {
  const { email, password } = req.body || {};
  const user = userModel.findUserByEmail(email);
  if (!user || !userModel.comparePassword(password, user.passwordHash)) {
    return res.status(401).json(formatError('Invalid credentials'));
  }
  const token = generateToken(user.id);
  return res.json(formatResponse({ user: safeUser(user), token }, 'Login successful'));
}

/** 3. Get the logged-in user's profile */
function getProfile(req, res) {
  const user = userModel.findUserById(req.user.userId);
  if (!user) return res.status(404).json(formatError('User not found'));
  return res.json(formatResponse(safeUser(user)));
}

/** 4. Update the logged-in user's profile */
function updateProfile(req, res) {
  const updated = userModel.updateUser(req.user.userId, req.body || {});
  if (!updated) return res.status(404).json(formatError('User not found'));
  return res.json(formatResponse(safeUser(updated), 'Profile updated'));
}

/** 5. Delete the logged-in user's account */
function deleteAccount(req, res) {
  const ok = userModel.deleteUser(req.user.userId);
  if (!ok) return res.status(404).json(formatError('User not found'));
  return res.json(formatResponse(null, 'Account deleted'));
}

/** 6. List all users (paginated) */
function getAllUsers(req, res) {
  const { page = 1, limit = 10 } = req.query;
  const all = userModel.listUsers().map(safeUser);
  return res.json(formatResponse(paginate(all, page, limit)));
}

/** 7. Get a single user by ID (admin) */
function getUserById(req, res) {
  const user = userModel.findUserById(req.params.id);
  if (!user) return res.status(404).json(formatError('User not found'));
  return res.json(formatResponse(safeUser(user)));
}

/** 8. Change the logged-in user's password */
function changePassword(req, res) {
  const { oldPassword, newPassword } = req.body || {};
  const user = userModel.findUserById(req.user.userId);
  if (!user || !userModel.comparePassword(oldPassword, user.passwordHash)) {
    return res.status(401).json(formatError('Old password incorrect'));
  }
  if (!validatePassword(newPassword)) {
    return res.status(400).json(formatError('New password too weak'));
  }
  const { hashPassword } = require('../middleware/auth');
  userModel.updateUser(user.id, { passwordHash: hashPassword(newPassword) });
  return res.json(formatResponse(null, 'Password changed'));
}

/** Helper (not routed): strip sensitive fields before sending a user out */
function safeUser(user) {
  const { passwordHash, ...rest } = user;
  return rest;
}

module.exports = {
  register,
  login,
  getProfile,
  updateProfile,
  deleteAccount,
  getAllUsers,
  getUserById,
  changePassword,
};
