const { getCache, setCache } = require('../utils/cache');

function cacheMiddleware(keyBuilder, ttl = 60) {
  return async (req, res, next) => {
    try {
      const key = keyBuilder(req);
      const cached = await getCache(key);
      if (cached) {
        return res.json(cached);
      }
      const originalJson = res.json.bind(res);
      res.json = (data) => {
        setCache(key, data, ttl).catch(() => {});
        return originalJson(data);
      };
      return next();
    } catch (_error) {
      return next();
    }
  };
}

module.exports = cacheMiddleware;

