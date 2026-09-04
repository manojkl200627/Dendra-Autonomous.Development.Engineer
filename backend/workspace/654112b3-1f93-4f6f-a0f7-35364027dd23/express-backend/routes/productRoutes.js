// routes/productRoutes.js

const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const { authenticate, authorize } = require('../middleware/auth');

router.get('/', productController.getProducts);
router.get('/search', productController.searchProduct);
router.get('/featured', productController.getFeatured);
router.get('/:id', productController.getProduct);
router.post('/', authenticate, authorize('admin'), productController.createProduct);
router.put('/:id', authenticate, authorize('admin'), productController.updateProduct);
router.delete('/:id', authenticate, authorize('admin'), productController.deleteProduct);
router.patch('/:id/inventory', authenticate, authorize('admin'), productController.updateInventory);

module.exports = router;
