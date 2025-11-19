const { validationResult } = require('express-validator');
const Restaurant = require('../models/Restaurant');
const Order = require('../models/Order');
const { dispatchOrderConfirmation } = require('../utils/taskDispatcher');

exports.createOrder = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  const { restaurantId, items, deliveryAddress } = req.body;
  const restaurant = await Restaurant.findById(restaurantId);
  if (!restaurant) {
    return res.status(404).json({ message: 'Restaurant not found' });
  }
  let orderItems;
  try {
    orderItems = items.map((item) => {
      const menuItem = restaurant.menu.id(item.menuItemId);
      if (!menuItem) throw new Error(`Menu item ${item.menuItemId} not found`);
      return {
        menuItemId: menuItem._id,
        name: menuItem.name,
        qty: item.qty,
        price: menuItem.price,
      };
    });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
  const total = orderItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const order = await Order.create({
    userId: req.user.sub,
    restaurantId,
    items: orderItems,
    total,
    deliveryAddress,
    history: [{ status: 'pending' }],
  });
  dispatchOrderConfirmation(order);
  return res.status(201).json(order);
};

exports.getOrder = async (req, res) => {
  const order = await Order.findById(req.params.id).populate('restaurantId').populate('assignedTo', 'name');
  if (!order) {
    return res.status(404).json({ message: 'Order not found' });
  }
  if (order.userId.toString() !== req.user.sub && req.user.role !== 'delivery_agent') {
    return res.status(403).json({ message: 'Forbidden' });
  }
  return res.json(order);
};

exports.listUserOrders = async (req, res) => {
  if (req.user.sub !== req.params.userId) {
    return res.status(403).json({ message: 'Forbidden' });
  }
  const orders = await Order.find({ userId: req.params.userId }).sort({ createdAt: -1 });
  return res.json(orders);
};

