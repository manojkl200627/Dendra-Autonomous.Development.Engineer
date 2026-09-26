const mongoose = require('mongoose');
const Product = require('../models/Product');
const Order = require('../models/Order');

// MESSY: yet another independent connection attempt, third one in the project.
mongoose
  .connect('mongodb://localhost:27017/messyshop')
  .then(() => console.log('MongoDB connected from productController.js (duplicate connection!)'))
  .catch((err) => console.log(err));

// 1
exports.createProduct = async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 2
exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 3
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 4
exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 5
exports.deleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Product deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 6 - O(n^2) pairwise comparison to find duplicate SKUs
exports.findDuplicateProducts = async (req, res) => {
  try {
    const products = await Product.find();
    const duplicates = [];
    for (let i = 0; i < products.length; i++) {
      for (let j = i + 1; j < products.length; j++) {
        if (products[i].sku === products[j].sku) {
          duplicates.push(products[i].sku);
        }
      }
    }
    res.json(duplicates);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 7 - nested loop over every product x every keyword, using indexOf
exports.searchProductsByKeyword = async (req, res) => {
  try {
    const { q } = req.query;
    const keywords = q.split(' ');
    const products = await Product.find();
    const matches = [];
    for (let i = 0; i < products.length; i++) {
      for (let j = 0; j < keywords.length; j++) {
        if (products[i].name.indexOf(keywords[j]) !== -1) {
          matches.push(products[i]);
          break;
        }
      }
    }
    res.json(matches);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 8 - N+1 query: queries Order collection once per product instead of one aggregation
exports.getTopSellingProducts = async (req, res) => {
  try {
    const products = await Product.find();
    const results = [];
    for (const product of products) {
      const orders = await Order.find({ 'items.productId': product._id }); // one query per product!
      let totalSold = 0;
      for (const order of orders) {
        for (const item of order.items) {
          if (String(item.productId) === String(product._id)) {
            totalSold += item.quantity;
          }
        }
      }
      results.push({ product: product.name, totalSold });
    }
    results.sort((a, b) => b.totalSold - a.totalSold);
    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 9
exports.checkStockAvailability = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    res.json({ available: product.stock > 0, stock: product.stock });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 10 - bubble sort O(n^2) instead of Array.prototype.sort() or a DB sort
exports.sortProductsByPriceBubble = async (req, res) => {
  try {
    const products = await Product.find();
    const arr = [...products];
    for (let i = 0; i < arr.length; i++) {
      for (let j = 0; j < arr.length - i - 1; j++) {
        if (arr[j].price > arr[j + 1].price) {
          const temp = arr[j];
          arr[j] = arr[j + 1];
          arr[j + 1] = temp;
        }
      }
    }
    res.json(arr);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 11
exports.findCheapestProduct = async (req, res) => {
  try {
    const products = await Product.find();
    let cheapest = products[0];
    for (let i = 1; i < products.length; i++) {
      if (products[i].price < cheapest.price) {
        cheapest = products[i];
      }
    }
    res.json(cheapest);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 12 - O(n^2) dedupe of categories using indexOf instead of a Set
exports.removeDuplicateCategories = async (req, res) => {
  try {
    const products = await Product.find();
    const unique = [];
    for (let i = 0; i < products.length; i++) {
      let exists = false;
      for (let j = 0; j < unique.length; j++) {
        if (unique[j] === products[i].category) {
          exists = true;
          break;
        }
      }
      if (!exists) unique.push(products[i].category);
    }
    res.json(unique);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
