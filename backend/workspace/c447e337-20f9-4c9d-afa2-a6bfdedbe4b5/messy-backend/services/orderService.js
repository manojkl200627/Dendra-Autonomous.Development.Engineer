const Order = require('../models/Order');

const orderService = {
  recalculateTotal: async function (orderId) {
    const allOrders = await Order.find();
    let target = null;
    for (let i = 0; i < allOrders.length; i++) {
      if (String(allOrders[i]._id) === String(orderId)) {
        target = allOrders[i];
      }
    }
    if (!target) return null;
    let total = 0;
    for (let i = 0; i < target.items.length; i++) {
      total += target.items[i].price * target.items[i].quantity;
    }
    target.total = total;
    await target.save();
    return target;
  },

  findRelatedOrders: async function (orderId) {
    const source = await Order.findById(orderId);
    const all = await Order.find();
    const related = [];
    for (let i = 0; i < all.length; i++) {
      if (String(all[i]._id) === String(orderId)) continue;
      for (let j = 0; j < source.items.length; j++) {
        for (let k = 0; k < all[i].items.length; k++) {
          if (String(source.items[j].productId) === String(all[i].items[k].productId)) {
            related.push(all[i]._id);
          }
        }
      }
    }
    return related;
  }
};

module.exports = orderService;
