// controllers/productController.js

const productModel = require('../models/productModel');
const { formatResponse, formatError, paginate, sanitizeInput } = require('../utils/helpers');

/** 1. Create a new product */
function createProduct(req, res) {
  const { name, price, description, stock } = req.body || {};
  if (!name || typeof price !== 'number') {
    return res.status(400).json(formatError('name and numeric price are required'));
  }
  const product = productModel.createProduct({
    name: sanitizeInput(name),
    price,
    description: sanitizeInput(description),
    stock,
  });
  return res.status(201).json(formatResponse(product, 'Product created'));
}

/** 2. List products (paginated) */
function getProducts(req, res) {
  const { page = 1, limit = 10 } = req.query;
  return res.json(formatResponse(paginate(productModel.findAllProducts(), page, limit)));
}

/** 3. Get a single product */
function getProduct(req, res) {
  const product = productModel.findProductById(req.params.id);
  if (!product) return res.status(404).json(formatError('Product not found'));
  return res.json(formatResponse(product));
}

/** 4. Update a product */
function updateProduct(req, res) {
  const product = productModel.updateProduct(req.params.id, req.body || {});
  if (!product) return res.status(404).json(formatError('Product not found'));
  return res.json(formatResponse(product, 'Product updated'));
}

/** 5. Delete a product */
function deleteProduct(req, res) {
  const ok = productModel.deleteProduct(req.params.id);
  if (!ok) return res.status(404).json(formatError('Product not found'));
  return res.json(formatResponse(null, 'Product deleted'));
}

/** 6. Search products by query string */
function searchProduct(req, res) {
  const { q = '' } = req.query;
  return res.json(formatResponse(productModel.searchProducts(q)));
}

/** 7. Get "featured" products (simple heuristic: highest stock) */
function getFeatured(req, res) {
  const featured = [...productModel.findAllProducts()]
    .sort((a, b) => b.stock - a.stock)
    .slice(0, 5);
  return res.json(formatResponse(featured));
}

/** 8. Adjust inventory for a product */
function updateInventory(req, res) {
  const { delta } = req.body || {};
  if (typeof delta !== 'number') {
    return res.status(400).json(formatError('delta must be a number'));
  }
  const product = productModel.updateStock(req.params.id, delta);
  if (!product) return res.status(404).json(formatError('Product not found'));
  return res.json(formatResponse(product, 'Inventory updated'));
}

module.exports = {
  createProduct,
  getProducts,
  getProduct,
  updateProduct,
  deleteProduct,
  searchProduct,
  getFeatured,
  updateInventory,
};
