function createProduct(req, res) {
  const { name, price, description, stock } = req?.body ?? {};

  if (!name || !Number.isFinite(price)) {
    return res.status(400).json(formatError('name and numeric price are required'));
  }

  const product = productModel.createProduct({
    name: sanitizeInput(name),
    price,
    description: description ? sanitizeInput(description) : description,
    stock,
  });

  return res.status(201).json(formatResponse(product, 'Product created'));
}