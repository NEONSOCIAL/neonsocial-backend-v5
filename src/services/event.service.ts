import { prisma } from '../config/database';
import { publish, TOPICS } from '../config/kafka';
import { addToOutbox } from '../shared/outbox';
import { UserEventPayload } from '../shared/types';

export async function logUserEvent(data: UserEventPayload): Promise<void> {
  await prisma.userEvent.create({
    data
  });

  await addToOutbox(TOPICS.USER_EVENTS, data);
}

export async function logContentEvent(data: {
  postId: string;
  userId: string;
  sessionId: string;
  type: string;
  value?: number;
}): Promise<void> {
  await prisma.contentEvent.create({
    data: { ...data, value: data.value || 0 }
  });

  await addToOutbox(TOPICS.CONTENT_EVENTS, data);
}
