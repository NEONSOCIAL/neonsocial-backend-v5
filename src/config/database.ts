import { PrismaClient } from '@prisma/client';
import { env } from './env';

export const prisma = new PrismaClient({
  log: env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error']
});

export const prismaReplica = new PrismaClient({
  datasources: { db: { url: env.DATABASE_REPLICA_URL || env.DATABASE_URL } },
  log: ['error']
});

process.on('SIGINT', async () => {
  await prisma.$disconnect();
  await prismaReplica.$disconnect();
  process.exit(0);
});
