import { Kafka, CompressionTypes, Producer, Consumer } from 'kafkajs';
import { env } from './env';

const kafka = new Kafka({
  brokers: env.KAFKA_BROKERS.split(','),
  clientId: 'neonsocial-backend-v5',
  retry: { retries: 15, initialRetryTime: 300 }
});

export const producer: Producer = kafka.producer({
  idempotent: true,
  acks: -1,
  compression: CompressionTypes.GZIP
});

export const consumer: Consumer = kafka.consumer({
  groupId: 'neon-consumer-group-v5',
  sessionTimeout: 45000,
  heartbeatInterval: 15000
});

export const TOPICS = {
  USER_EVENTS: 'user-events-v5',
  CONTENT_EVENTS: 'content-events-v5',
  FEATURES_STREAM: 'features-stream-v5',
  FEEDBACK_LOOP: 'feedback-loop-v5',
  MEDIA_JOBS: 'media-jobs-v5',
  MODERATION: 'moderation-v5',
  NOTIFICATIONS: 'notifications-v5',
  INTERACTIONS: 'interactions-v5',
  TRENDS: 'trends-v5',
  SEARCH: 'search-v5'
};

export async function publish(topic: string, payload: unknown, key?: string): Promise<void> {
  try {
    await producer.send({
      topic,
      messages: [{ key, value: JSON.stringify(payload) }]
    });
  } catch (error) {
    console.error(`Failed to publish to ${topic}:`, error);
    throw error;
  }
}

export async function subscribe(topic: string, handler: (data: unknown) => Promise<void>): Promise<void> {
  await consumer.subscribe({ topic, fromBeginning: false });
  await consumer.run({
    eachMessage: async ({ message }) => {
      if (!message.value) return;
      try {
        const data = JSON.parse(message.value.toString());
        await handler(data);
      } catch (error) {
        console.error(`Error processing message from ${topic}:`, error);
      }
    }
  });
}
