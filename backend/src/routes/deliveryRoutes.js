const express = require('express');
const auth = require('../middleware/auth');
const deliveryController = require('../controllers/deliveryController');

const router = express.Router();

router.get('/available', auth(['delivery_agent']), deliveryController.listAvailable);
router.post('/:orderId/accept', auth(['delivery_agent']), deliveryController.acceptOrder);

module.exports = router;

