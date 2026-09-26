const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');

router.post('/', orderController.createOrder);
router.get('/', orderController.getAllOrders);
router.get('/revenue', orderController.getTotalRevenue);
router.get('/duplicates', orderController.detectDuplicateOrders);
router.get('/same-items', orderController.findOrdersWithSameItems);
router.get('/history-all-users', orderController.getOrderHistoryForAllUsers);
router.get('/user/:userId', orderController.getOrdersByUser);
router.get('/:id', orderController.getOrderById);
router.get('/:id/total', orderController.calculateOrderTotal);
router.put('/:id/status', orderController.updateOrderStatus);
router.put('/:id/merge-items', orderController.mergeOrderItems);
router.delete('/:id', orderController.deleteOrder);

module.exports = router;
