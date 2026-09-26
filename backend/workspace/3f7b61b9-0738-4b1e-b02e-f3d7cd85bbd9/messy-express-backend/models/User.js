const mongoose = require('mongoose');
const nodemailer = require('nodemailer');
const Order = require('./Order');

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
  },
  { timestamps: true }
);

// MISPLACED: generic email utility, should live in utils/helpers.js
async function sendEmail(to, subject, text) {
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
  });
  return transporter.sendMail({ from: process.env.EMAIL_USER, to, subject, text });
}

// MISPLACED: order business logic, should live in controllers/orderController.js
async function createOrder(userId, items) {
  const totalAmount = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const order = new Order({ user: userId, items, totalAmount, status: 'pending' });
  return order.save();
}

const User = mongoose.model('User', userSchema);

module.exports = User;
module.exports.sendEmail = sendEmail;
module.exports.createOrder = createOrder;
