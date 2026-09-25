const Order = require('../models/Order');

async function createOrder(userId, items) {
  const totalAmount = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const order = new Order({ user: userId, items, totalAmount, status: 'pending' });
  return order.save();
}

module.exports = { createOrder };
