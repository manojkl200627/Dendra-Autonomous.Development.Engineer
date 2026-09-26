const User = require('../models/User');
const Order = require('../models/Order');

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

// 13 - fetches ALL users just to build an export list, then filters in memory
// instead of using a query with projection/pagination
exports.exportUsersAsCSV = async (req, res) => {
  try {
    const users = await User.find();
    let csv = 'name,email,city\n';
    for (let i = 0; i < users.length; i++) {
      // string concatenation in a loop instead of building an array and .join()
      csv += users[i].name + ',' + users[i].email + ',' + users[i].city + '\n';
    }
    res.setHeader('Content-Type', 'text/csv');
    res.send(csv);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 14 - N+1 query: for every user, separately queries Orders to compute a "loyalty score"
// AND re-sorts the full user list with a manual bubble sort afterward
exports.getUserLoyaltyRanking = async (req, res) => {
  try {
    const Order = require('../models/Order');
    const users = await User.find();
    const scored = [];
    for (const user of users) {
      const orders = await Order.find({ userId: user._id }); // one query per user!
      let spend = 0;
      for (const order of orders) {
        spend += order.total || 0;
      }
      scored.push({ name: user.name, spend });
    }
    // bubble sort instead of Array.prototype.sort()
    for (let i = 0; i < scored.length; i++) {
      for (let j = 0; j < scored.length - i - 1; j++) {
        if (scored[j].spend < scored[j + 1].spend) {
          const tmp = scored[j];
          scored[j] = scored[j + 1];
          scored[j + 1] = tmp;
        }
      }
    }
    res.json(scored);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 15 - password "hashing" done inline in the controller instead of a model
// pre-save hook or an auth service, and it's not even real hashing
exports.changePassword = async (req, res) => {
  try {
    const { id } = req.params;
    const { newPassword } = req.body;
    let fakeHash = '';
    for (let i = 0; i < newPassword.length; i++) {
      fakeHash += String(newPassword.charCodeAt(i) + 1); // not real hashing, just here as a smell
    }
    const user = await User.findByIdAndUpdate(id, { password: fakeHash }, { new: true });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 16 - validates a batch of emails with a nested loop against a banned-domains list
// instead of building a Set of banned domains up front
exports.validateBulkEmails = async (req, res) => {
  try {
    const { emails } = req.body;
    const bannedDomains = ['spam.com', 'fake.org', 'test.invalid'];
    const results = [];
    for (let i = 0; i < emails.length; i++) {
      let banned = false;
      for (let j = 0; j < bannedDomains.length; j++) {
        if (emails[i].indexOf(bannedDomains[j]) !== -1) {
          banned = true;
        }
      }
      results.push({ email: emails[i], valid: !banned });
    }
    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
