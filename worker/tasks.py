import os
import logging
from datetime import datetime
from celery import Celery
from pymongo import MongoClient

logging.basicConfig(level=logging.INFO)

broker_url = os.getenv('CELERY_BROKER_URL', 'redis://localhost:6379/1')
backend_url = os.getenv('CELERY_BACKEND_URL', 'redis://localhost:6379/2')
mongo_uri = os.getenv('MONGO_URI', 'mongodb://mongo:27017/smarteats')

celery_app = Celery('smarteats', broker=broker_url, backend=backend_url)

mongo_client = MongoClient(mongo_uri)
notifications_collection = mongo_client.smarteats.notifications


@celery_app.task(name='tasks.send_order_confirmation')
def send_order_confirmation(order_id, user_id, total):
  """Simulate sending an order confirmation via email/SMS."""
  payload = {
    'orderId': str(order_id),
    'userId': str(user_id),
    'total': total,
    'message': 'Order confirmed! Thanks for using SmartEats.',
    'createdAt': datetime.utcnow(),
  }
  notifications_collection.insert_one(payload)
  logging.info('Dispatched confirmation for order %s', order_id)
  return payload

