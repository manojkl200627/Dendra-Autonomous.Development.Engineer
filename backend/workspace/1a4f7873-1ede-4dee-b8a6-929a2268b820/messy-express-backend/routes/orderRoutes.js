const express = require('express');
const router = express.Router();
const { getOrders, getOrderById, updateOrderStatus } = require('../controllers/orderController');
const { createOrder } = require('../models/User'); // NOTE: order-creation logic living in the User model
const { cancelOrder } = require('../controllers/productController'); // NOTE: living in the wrong controller
const { verifyToken, isAdmin } = require('../middleware/auth');

router.get('/', verifyToken, getOrders);
router.get('/:id', verifyToken, getOrderById);

router.post('/', verifyToken, async (req, res) => {
  try {
    const order = await createOrder(req.user.id, req.body.items);
    res.status(201).json({ success: true, order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.put('/:id/status', verifyToken, isAdmin, updateOrderStatus);
router.put('/:orderId/cancel', verifyToken, cancelOrder);

module.exports = router;
