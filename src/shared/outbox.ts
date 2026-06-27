import { prisma } from '../config/database';
import { publish } from '../config/kafka';

export async function addToOutbox(topic: string, payload: unknown): Promise<void> {
  await prisma.outbox.create({
    data: {
      topic,
      payload: payload as any,
      status: 'PENDING'
    }
  });
}

export async function processOutboxBatch(batchSize = 50): Promise<number> {
  const pending = await prisma.outbox.findMany({
    where: {
      status: 'PENDING',
      attempts: { lt: 5 }
    },
    take: batchSize,
    orderBy: { createdAt: 'asc' }
  });

  let processed = 0;

  for (const item of pending) {
    try {
      await publish(item.topic, item.payload);
      await prisma.outbox.update({
        where: { id: item.id },
        data: {
          status: 'PROCESSED',
          processedAt: new Date()
        }
      });
      processed++;
    } catch (error) {
      console.error(`Failed to process outbox item ${item.id}:`, error);
      await prisma.outbox.update({
        where: { id: item.id },
        data: { attempts: { increment: 1 } }
      });
    }
  }

  return processed;
}

setInterval(() => {
  processOutboxBatch().catch(console.error);
}, 30000);
