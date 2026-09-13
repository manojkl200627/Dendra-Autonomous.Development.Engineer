function updateProduct(req, res) {
  const { id } = req.params;
  const updates = {};

  if (req.body && typeof req.body === 'object') {
    for (const [key, value] of Object.entries(req.body)) {
      if (key === 'id' || key === '__proto__' || key === 'constructor' || key === 'prototype') {
        continue;
      }
      updates[key] = typeof value === 'string' ? sanitizeInput(value) : value;
    }
  }

  const product = productModel.updateProduct(id, updates);
  if (!product) {
    return res.status(404).json(formatError('Product not found'));
  }

  return res.json(formatResponse(product, 'Product updated'));
}