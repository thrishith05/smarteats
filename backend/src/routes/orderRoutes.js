const express = require('express');
const { body } = require('express-validator');
const auth = require('../middleware/auth');
const orderController = require('../controllers/orderController');

const router = express.Router();

router.post(
  '/',
  auth(['customer']),
  [
    body('restaurantId').notEmpty(),
    body('items').isArray({ min: 1 }),
    body('items.*.menuItemId').notEmpty(),
    body('items.*.qty').isInt({ min: 1 }),
    body('deliveryAddress').notEmpty(),
  ],
  orderController.createOrder
);

router.get('/user/:userId', auth(), orderController.listUserOrders);
router.get('/:id', auth(), orderController.getOrder);

module.exports = router;

