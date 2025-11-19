const Order = require('../models/Order');

exports.listAvailable = async (req, res) => {
  const orders = await Order.find({ status: { $in: ['pending', 'confirmed'] }, assignedTo: null });
  res.json(orders);
};

exports.acceptOrder = async (req, res) => {
  const order = await Order.findById(req.params.orderId);
  if (!order) {
    return res.status(404).json({ message: 'Order not found' });
  }
  if (order.assignedTo && order.assignedTo.toString() !== req.user.sub) {
    return res.status(409).json({ message: 'Order already assigned' });
  }
  order.assignedTo = req.user.sub;
  order.status = 'out_for_delivery';
  order.history.push({ status: 'out_for_delivery' });
  await order.save();
  return res.json(order);
};

