const axios = require('axios');
const logger = require('./logger');

const WORKER_URL = process.env.NOTIFICATION_SERVICE_URL || 'http://worker:5001/notify';
const disableDispatch = process.env.NODE_ENV === 'test';

async function dispatchOrderConfirmation(order) {
  if (disableDispatch) {
    logger.info('Skipping order confirmation dispatch in test mode', { orderId: order._id });
    return;
  }
  try {
    await axios.post(WORKER_URL, {
      orderId: order._id,
      userId: order.userId,
      total: order.total,
    });
    logger.info('Queued order confirmation task', { orderId: order._id });
  } catch (error) {
    logger.error('Failed to dispatch order confirmation', { error: error.message });
  }
}

module.exports = { dispatchOrderConfirmation };

