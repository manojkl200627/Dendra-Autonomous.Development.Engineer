// models/userModel.js
// In-memory "User" data layer.

const { generateId } = require('../utils/helpers');
const { hashPassword } = require('../middleware/auth');

const users = [];

/** 1. Create a new user */
function createUser({ name, email, password, role = 'user' }) {
  const user = {
    id: generateId('user'),
    name,
    email,
    passwordHash: hashPassword(password),
    role,
    createdAt: new Date().toISOString(),
  };
  users.push(user);
  return user;
}

/** 2. Find a user by ID */
function findUserById(id) {
  return users.find((u) => u.id === id) || null;
}

/** 3. Find a user by email */
function findUserByEmail(email) {
  return users.find((u) => u.email === email) || null;
}

/** 4. Update a user's fields */
function updateUser(id, updates) {
  const user = findUserById(id);
  if (!user) return null;
  Object.assign(user, updates, { updatedAt: new Date().toISOString() });
  return user;
}

/** 5. Delete a user */
function deleteUser(id) {
  const index = users.findIndex((u) => u.id === id);
  if (index === -1) return false;
  users.splice(index, 1);
  return true;
}

/** 6. List all users */
function listUsers() {
  return users;
}

/** 7. Count total users */
function countUsers() {
  return users.length;
}

/** 8. Compare a plaintext password against a stored hash */
function comparePassword(password, hash) {
  return hashPassword(password) === hash;
}

module.exports = {
  createUser,
  findUserById,
  findUserByEmail,
  updateUser,
  deleteUser,
  listUsers,
  countUsers,
  comparePassword,
};
