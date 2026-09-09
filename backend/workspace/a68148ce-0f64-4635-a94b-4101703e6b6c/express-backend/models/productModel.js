// models/productModel.js
// In-memory "Product" data layer.

const { generateId } = require('../utils/helpers');

const products = [];

/** 1. Create a new product */
function createProduct({ name, price, description = '', stock = 0 }) {
  const product = {
    id: generateId('prod'),
    name,
    price,
    description,
    stock,
    createdAt: new Date().toISOString(),
  };
  products.push(product);
  return product;
}

/** 2. Find a product by ID */
function findProductById(id) {
  return products.find((p) => p.id === id) || null;
}

/** 3. Return all products */
function findAllProducts() {
  return products;
}

/** 4. Update a product */
function updateProduct(id, updates) {
  const product = findProductById(id);
  if (!product) return null;
  Object.assign(product, updates, { updatedAt: new Date().toISOString() });
  return product;
}

/** 5. Delete a product */
function deleteProduct(id) {
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) return false;
  products.splice(index, 1);
  return true;
}

/** 6. Search products by name (case-insensitive substring match) */
function searchProducts(query = '') {
  const q = query.toLowerCase();
  return products.filter((p) => p.name.toLowerCase().includes(q));
}

/** 7. Count total products */
function countProducts() {
  return products.length;
}

/** 8. Adjust stock level for a product (delta can be negative) */
function updateStock(id, delta) {
  const product = findProductById(id);
  if (!product) return null;
  product.stock = Math.max(0, product.stock + delta);
  return product;
}

module.exports = {
  createProduct,
  findProductById,
  findAllProducts,
  updateProduct,
  deleteProduct,
  searchProducts,
  countProducts,
  updateStock,
};
