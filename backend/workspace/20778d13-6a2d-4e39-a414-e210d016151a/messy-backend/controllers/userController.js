const mongoose = require('mongoose');
const User = require('../models/User');
const Order = require('../models/Order');

// MESSY: this file opens its OWN connection to mongo, separate from server.js.
// In a real project this should live in one place, e.g. config/db.js.
mongoose
  .connect('mongodb://localhost:27017/messyshop')
  .then(() => console.log('MongoDB connected from userController.js (duplicate connection!)'))
  .catch((err) => console.log(err));

// 1
exports.registerUser = async (req, res) => {
  try {
    const { name, email, password, city, username } = req.body;
    const user = new User({ name, email, password, city, username });
    await user.save();
    res.status(201).json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 2
exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email, password });
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 3
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 4
exports.getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 5
exports.updateUser = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 6
exports.deleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'User deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 7 - O(n^2): compares every user against every other user instead of using a hash map / DB aggregation
exports.findDuplicateEmails = async (req, res) => {
  try {
    const users = await User.find();
    const duplicates = [];
    for (let i = 0; i < users.length; i++) {
      for (let j = i + 1; j < users.length; j++) {
        if (users[i].email === users[j].email) {
          duplicates.push(users[i].email);
        }
      }
    }
    res.json(duplicates);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 8 - inefficient: fetches ALL users then scans with nested loop over search words
exports.searchUsersByName = async (req, res) => {
  try {
    const { q } = req.query;
    const words = q.split(' ');
    const users = await User.find();
    const results = [];
    for (let i = 0; i < users.length; i++) {
      for (let j = 0; j < words.length; j++) {
        if (users[i].name.indexOf(words[j]) !== -1) {
          results.push(users[i]);
          break;
        }
      }
    }
    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 9 - N+1 query problem: fires a separate DB query per user inside a loop
exports.getUsersWithMostOrders = async (req, res) => {
  try {
    const users = await User.find();
    const result = [];
    for (const user of users) {
      const orders = await Order.find({ userId: user._id }); // one query per user!
      result.push({ user: user.name, orderCount: orders.length });
    }
    result.sort((a, b) => b.orderCount - a.orderCount);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 10 - loads every user and loops to check availability instead of a single findOne query
exports.checkUsernameAvailable = async (req, res) => {
  try {
    const { username } = req.params;
    const users = await User.find();
    let taken = false;
    for (let i = 0; i < users.length; i++) {
      if (users[i].username === username) {
        taken = true;
      }
    }
    res.json({ available: !taken });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 11 - O(n^2) dedupe using indexOf inside a loop instead of a Set/Map
exports.mergeUserLists = async (req, res) => {
  try {
    const { listA, listB } = req.body; // arrays of emails
    const merged = [...listA];
    for (let i = 0; i < listB.length; i++) {
      if (merged.indexOf(listB[i]) === -1) {
        merged.push(listB[i]);
      }
    }
    res.json(merged);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 12 - counts users per city with a nested loop instead of using $group aggregation
exports.countUsersByCity = async (req, res) => {
  try {
    const users = await User.find();
    const cities = [];
    const counts = [];
    for (let i = 0; i < users.length; i++) {
      let found = false;
      for (let j = 0; j < cities.length; j++) {
        if (cities[j] === users[i].city) {
          counts[j]++;
          found = true;
          break;
        }
      }
      if (!found) {
        cities.push(users[i].city);
        counts.push(1);
      }
    }
    const result = cities.map((city, idx) => ({ city, count: counts[idx] }));
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
