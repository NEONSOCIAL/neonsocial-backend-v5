import { FastifyInstance } from 'fastify';
import { authMiddleware } from '../middleware/auth.middleware';
import { createPost, getPostById, deletePost } from '../../services/post.service';
import { logContentEvent } from '../../services/event.service';
import { ValidationError, NotFoundError } from '../../shared/errors';

export default async function postRoutes(app: FastifyInstance) {
  app.addHook('preHandler', authMiddleware);

  app.post('/', async (req, reply) => {
    const { caption, mediaUrl, visibility } = req.body as any;
    const userId = (req as any).user.sub;

    const post = await createPost(userId, { caption, mediaUrl, visibility });
    return reply.status(201).send(post);
  });

  app.get('/:postId', async (req, reply) => {
    const { postId } = req.params as any;
    const userId = (req as any).user.sub;

    const post = await getPostById(postId);
    await logContentEvent({
      postId,
      userId,
      sessionId: 'web',
      type: 'VIEW',
      value: 1
    });

    return reply.send(post);
  });

  app.delete('/:postId', async (req, reply) => {
    const { postId } = req.params as any;
    const userId = (req as any).user.sub;

    await deletePost(postId, userId);
    return reply.send({ success: true });
  });
}
