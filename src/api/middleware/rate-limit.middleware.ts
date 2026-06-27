import { FastifyRequest, FastifyReply } from 'fastify';
import { redis } from '../../config/redis';
import { env } from '../../config/env';

export async function rateLimitMiddleware(req: FastifyRequest, reply: FastifyReply) {
  const userId = (req as any).user?.sub || req.ip;
  const key = `rate:${userId}:${req.url}`;
  const limit = env.RATE_LIMIT.GLOBAL;

  const current = await redis.incr(key);
  if (current === 1) await redis.expire(key, 60);

  if (current > limit) {
    throw new Error('Too many requests');
  }
}
