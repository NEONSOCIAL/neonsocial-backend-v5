import { prisma } from '../config/database';
import { NotificationPayload } from '../shared/types';
import { notificationQueue } from '../config/queue';

export async function createNotification(data: NotificationPayload) {
  const notification = await prisma.notification.create({
    data: {
      userId: data.userId,
      type: data.type,
      message: data.message
    }
  });

  await notificationQueue.add('send', { notificationId: notification.id }, { delay: 100 });
  return notification;
}

export async function getNotifications(userId: string, limit = 20) {
  return prisma.notification.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' },
    take: limit
  });
}

export async function markAsRead(notificationId: string) {
  return prisma.notification.update({
    where: { id: notificationId },
    data: { read: true }
  });
}
