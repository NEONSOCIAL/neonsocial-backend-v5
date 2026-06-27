import { FastifyInstance } from 'fastify';
import { authMiddleware } from '../middleware/auth.middleware';
import { getNotifications, markAsRead } from '../../services/notification.service';

export default async function notificationRoutes(app: FastifyInstance) {
  app.addHook('preHandler', authMiddleware);

  app.get('/', async (req, reply) => {
    const userId = (req as any).user.sub;
    const { limit = 20 } = req.query as any;

    const notifications = await getNotifications(userId, Number(limit));
    return reply.send(notifications);
  });

  app.post('/:id/read', async (req, reply) => {
    const { id } = req.params as any;

    await markAsRead(id);
    return reply.send({ success: true });
  });
}
