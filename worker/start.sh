#!/bin/sh
set -e
celery -A tasks.celery_app worker --loglevel=info &
CELERY_PID=$!
uvicorn producer_server:app --host 0.0.0.0 --port 5001 --log-level info &
UVICORN_PID=$!
wait $CELERY_PID $UVICORN_PID
