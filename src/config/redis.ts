import Redis from 'ioredis';
import { env } from './env';

const baseConfig = {
  connectionName: 'neon-social-v5',
  lazyConnect: true,
  retryStrategy: (times: number) => Math.min(times * 50, 2000),
  enableReadyCheck: true,
  enableOfflineQueue: true
};

export const redis = new Redis(env.REDIS_URL, { ...baseConfig, db: 0, keyPrefix: 'neon:' });
export const redisSocial = new Redis(env.REDIS_URL, { ...baseConfig, db: 1, keyPrefix: 'neon:' });
export const redisFeed = new Redis(env.REDIS_URL, { ...baseConfig, db: 2, keyPrefix: 'neon:' });
export const redisFeatures = new Redis(env.REDIS_URL, { ...baseConfig, db: 3, keyPrefix: 'neon:' });
export const redisEvents = new Redis(env.REDIS_URL, { ...baseConfig, db: 4, keyPrefix: 'neon:' });
export const redisBloom = new Redis(env.REDIS_URL, { ...baseConfig, db: 5, keyPrefix: 'neon:' });
export const redisML = new Redis(env.REDIS_URL, { ...baseConfig, db: 6, keyPrefix: 'neon:' });
export const redisSearch = new Redis(env.REDIS_URL, { ...baseConfig, db: 7, keyPrefix: 'neon:' });
export const redisNotifications = new Redis(env.REDIS_URL, { ...baseConfig, db: 8, keyPrefix: 'neon:' });
export const redisQueue = new Redis(env.REDIS_URL, { ...baseConfig, db: 9, keyPrefix: 'neon:' });

process.on('SIGINT', async () => {
  await redis.quit();
  await redisSocial.quit();
  await redisFeed.quit();
  await redisFeatures.quit();
  await redisEvents.quit();
  await redisBloom.quit();
  await redisML.quit();
  await redisSearch.quit();
  await redisNotifications.quit();
  await redisQueue.quit();
  process.exit(0);
});
