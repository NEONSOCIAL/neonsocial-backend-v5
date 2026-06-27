import { Queue, Worker, QueueScheduler } from 'bullmq';
import { redisQueue } from './redis';

const connection = { redis: redisQueue };

export const feedQueue = new Queue('feed-precompute-v5', { connection });
export const mediaQueue = new Queue('media-processing-v5', { connection });
export const moderationQueue = new Queue('moderation-v5', { connection });
export const feedbackQueue = new Queue('feedback-loop-v5', { connection });
export const notificationQueue = new Queue('notifications-v5', { connection });
export const trendQueue = new Queue('trends-calculation-v5', { connection });
export const adQueue = new Queue('ads-delivery-v5', { connection });
export const searchQueue = new Queue('search-indexing-v5', { connection });

export const feedScheduler = new QueueScheduler('feed-precompute-v5', { connection });
export const trendScheduler = new QueueScheduler('trends-calculation-v5', { connection });
