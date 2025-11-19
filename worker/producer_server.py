import os
from fastapi import FastAPI
from pydantic import BaseModel
from tasks import send_order_confirmation

app = FastAPI(title='SmartEats Worker')


class NotificationRequest(BaseModel):
  orderId: str
  userId: str | None = None
  total: float


@app.get('/health')
def health():
  return {'status': 'ok'}


@app.post('/notify', status_code=202)
def enqueue_notification(payload: NotificationRequest):
  send_order_confirmation.delay(payload.orderId, payload.userId, payload.total)
  return {'status': 'queued'}

