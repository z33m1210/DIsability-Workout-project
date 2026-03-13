const cache = {
  async get(key) { return null; },
  async set(key, value, ttlSeconds = 3600) {},
  async del(key) {},
  async delPattern(pattern) {},
};

module.exports = { redis: null, cache };
