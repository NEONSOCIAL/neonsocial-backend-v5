import { redis } from '../config/redis';

const IDEMPOTENCY_TTL = 86400;

export async function setIdempotencyKey(key: string, result: unknown): Promise<void> {
  await redis.setex(`idempotency:${key}`, IDEMPOTENCY_TTL, JSON.stringify(result));
}

export async function getIdempotencyKey(key: string): Promise<unknown | null> {
  const result = await redis.get(`idempotency:${key}`);
  if (!result) return null;
  return JSON.parse(result);
}
