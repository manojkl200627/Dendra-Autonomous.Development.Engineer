const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

router.post('/register', userController.registerUser);
router.post('/login', userController.loginUser);
router.get('/', userController.getAllUsers);
router.get('/duplicates', userController.findDuplicateEmails);
router.get('/search', userController.searchUsersByName);
router.get('/most-orders', userController.getUsersWithMostOrders);
router.get('/check-username/:username', userController.checkUsernameAvailable);
router.get('/count-by-city', userController.countUsersByCity);
router.post('/merge', userController.mergeUserLists);
router.get('/:id', userController.getUserById);
router.put('/:id', userController.updateUser);
router.delete('/:id', userController.deleteUser);

module.exports = router;
