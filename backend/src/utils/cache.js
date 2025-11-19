const Redis = require('ioredis');
const logger = require('./logger');

const DEFAULT_TTL = 60;
const useInMemoryCache = process.env.NODE_ENV === 'test' || process.env.REDIS_DISABLED === 'true';
const memoryStore = new Map();

const redisUrl = process.env.REDIS_URL || 'redis://localhost:6379/0';
const redisClient = useInMemoryCache ? null : new Redis(redisUrl);

if (redisClient) {
  redisClient.on('connect', () => logger.info('Redis connected'));
  redisClient.on('error', (err) => logger.error('Redis error', { err: err.message }));
}

async function getCache(key) {
  if (useInMemoryCache) {
    return memoryStore.get(key) || null;
  }
  const data = await redisClient.get(key);
  return data ? JSON.parse(data) : null;
}

async function setCache(key, value, ttl = DEFAULT_TTL) {
  if (useInMemoryCache) {
    memoryStore.set(key, value);
    setTimeout(() => memoryStore.delete(key), ttl * 1000).unref?.();
    return;
  }
  await redisClient.set(key, JSON.stringify(value), 'EX', ttl);
}

async function deleteCache(pattern) {
  if (useInMemoryCache) {
    [...memoryStore.keys()].forEach((key) => {
      if (key.startsWith(pattern.replace('*', ''))) {
        memoryStore.delete(key);
      }
    });
    return;
  }
  const keys = await redisClient.keys(pattern);
  if (keys.length) {
    await redisClient.del(keys);
  }
}

module.exports = { redisClient, getCache, setCache, deleteCache };

