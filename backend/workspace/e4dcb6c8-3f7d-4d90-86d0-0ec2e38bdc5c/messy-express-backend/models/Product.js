async function searchProducts(query) {
  if (typeof query !== 'string' || !query.trim()) {
    return [];
  }

  const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, '\\const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String },
    price: { type: Number, required: true },
    stock: { type: Number, default: 0 },
    category: { type: String },
  },
  { timestamps: true }
);

const Product = mongoose.model('Product', productSchema);

// MISPLACED: this is controller-level logic, should live in controllers/productController.js
async function searchProducts(query) {
  return Product.find({
    $or: [
      { name: { $regex: query, $options: 'i' } },
      { category: { $regex: query, $options: 'i' } },
    ],
  });
}

module.exports = Product;
module.exports.searchProducts = searchProducts;
');

  return Product.find({
    $or: [
      { name: { $regex: escapedQuery, $options: 'i' } },
      { category: { $regex: escapedQuery, $options: 'i' } },
    ],
  }).lean();
}