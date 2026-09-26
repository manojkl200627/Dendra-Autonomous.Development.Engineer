// This file is intentionally empty/unused right now.
//
// In a clean project, ALL mongoose.connect() logic should live here,
// and every other file (server.js, userController.js, productController.js)
// should just `require('../config/db')` and call `connectDB()` once.
//
// Currently three different files independently call mongoose.connect():
//   - server.js
//   - controllers/userController.js
//   - controllers/productController.js
//
// One of your refactor tasks: centralize the connection here and remove
// the duplicated calls.

const mongoose = require('mongoose');

async function connectDB() {
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/messyshop');
  console.log('MongoDB connected');
}

module.exports = connectDB;
