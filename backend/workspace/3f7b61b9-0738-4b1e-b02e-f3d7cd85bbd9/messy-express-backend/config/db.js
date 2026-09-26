const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// TODO: the actual mongoose.connect() call ended up in middleware/auth.js by mistake.
// This file was supposed to own the DB connection but instead has auth helpers.

function generateToken(user) {
  return jwt.sign(
    { id: user._id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
}

async function hashPassword(plainPassword) {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(plainPassword, salt);
}

async function comparePassword(plainPassword, hashedPassword) {
  return bcrypt.compare(plainPassword, hashedPassword);
}

module.exports = { generateToken, hashPassword, comparePassword };
