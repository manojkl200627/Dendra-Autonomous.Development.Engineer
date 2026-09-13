async function createProduct(req, res) {
  try {
    const product = await Product.create(req.body);
    return res.status(201).json({ success: true, product });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err?.message || 'Internal server error',
    });
  }
}