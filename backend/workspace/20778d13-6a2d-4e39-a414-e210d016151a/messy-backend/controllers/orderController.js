const Order = require('../models/Order');
const User = require('../models/User');
const Product = require('../models/Product');

// 1
exports.createOrder = async (req, res) => {
  try {
    const order = new Order(req.body);
    await order.save();
    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 2
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find();
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 3
exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ error: 'Order not found' });
    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 4
exports.updateOrderStatus = async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 5
exports.deleteOrder = async (req, res) => {
  try {
    await Order.findByIdAndDelete(req.params.id);
    res.json({ message: 'Order deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 6 - fine complexity-wise, but duplicated math logic that also exists in getTotalRevenue below
exports.calculateOrderTotal = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    let total = 0;
    for (let i = 0; i < order.items.length; i++) {
      total += order.items[i].price * order.items[i].quantity;
    }
    res.json({ total });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 7 - N+1 query: fetches the user separately inside the loop instead of using .populate()
exports.getOrdersByUser = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.params.userId });
    const result = [];
    for (const order of orders) {
      const user = await User.findById(order.userId); // redundant - same user every time!
      result.push({ ...order.toObject(), userName: user ? user.name : null });
    }
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 8 - O(n*m): for every order, loops through order items AND re-scans all products with .find()
exports.getTotalRevenue = async (req, res) => {
  try {
    const orders = await Order.find();
    const products = await Product.find();
    let revenue = 0;
    for (const order of orders) {
      for (const item of order.items) {
        // re-looks-up product price from the in-memory array instead of trusting item.price
        const product = products.find((p) => String(p._id) === String(item.productId));
        if (product) {
          revenue += product.price * item.quantity;
        }
      }
    }
    res.json({ revenue });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 9 - O(n^2): compares every order's item list against every other order's item list
exports.findOrdersWithSameItems = async (req, res) => {
  try {
    const orders = await Order.find();
    const matches = [];
    for (let i = 0; i < orders.length; i++) {
      for (let j = i + 1; j < orders.length; j++) {
        const itemsA = orders[i].items.map((it) => String(it.productId)).sort().join(',');
        const itemsB = orders[j].items.map((it) => String(it.productId)).sort().join(',');
        if (itemsA === itemsB && itemsA !== '') {
          matches.push([orders[i]._id, orders[j]._id]);
        }
      }
    }
    res.json(matches);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 10 - severe N+1: queries Order collection once per user in a loop
exports.getOrderHistoryForAllUsers = async (req, res) => {
  try {
    const users = await User.find();
    const history = [];
    for (const user of users) {
      const orders = await Order.find({ userId: user._id }); // one query per user!
      history.push({ user: user.name, orders });
    }
    res.json(history);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 11 - O(n^2) pairwise comparison to find duplicate orderIds
exports.detectDuplicateOrders = async (req, res) => {
  try {
    const orders = await Order.find();
    const duplicates = [];
    for (let i = 0; i < orders.length; i++) {
      for (let j = i + 1; j < orders.length; j++) {
        if (orders[i].orderId === orders[j].orderId) {
          duplicates.push(orders[i].orderId);
        }
      }
    }
    res.json(duplicates);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 12 - O(n^2) dedupe of order items using indexOf-style nested loop instead of a Map keyed by productId
exports.mergeOrderItems = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    const merged = [];
    for (let i = 0; i < order.items.length; i++) {
      let existingIndex = -1;
      for (let j = 0; j < merged.length; j++) {
        if (String(merged[j].productId) === String(order.items[i].productId)) {
          existingIndex = j;
          break;
        }
      }
      if (existingIndex === -1) {
        merged.push({ ...order.items[i].toObject() });
      } else {
        merged[existingIndex].quantity += order.items[i].quantity;
      }
    }
    order.items = merged;
    await order.save();
    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
