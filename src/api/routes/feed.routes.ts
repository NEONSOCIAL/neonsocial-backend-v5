import { FastifyInstance } from 'fastify';
import { authMiddleware } from '../middleware/auth.middleware';
import { prismaReplica } from '../../config/database';

export default async function feedRoutes(app: FastifyInstance) {
  app.addHook('preHandler', authMiddleware);

  app.get('/home', async (req, reply) => {
    const { page = 1, limit = 20 } = req.query as any;
    const skip = (Number(page) - 1) * Number(limit);

    const posts = await prismaReplica.post.findMany({
      where: { status: 'ACTIVE', visibility: 'PUBLIC' },
      orderBy: { rankingScore: 'desc' },
      skip,
      take: Number(limit),
      include: {
        user: { select: { id: true, username: true, avatarUrl: true, verified: true } }
      }
    });

    const total = await prismaReplica.post.count({
      where: { status: 'ACTIVE', visibility: 'PUBLIC' }
    });

    return reply.send({
      data: posts,
      pagination: { page: Number(page), limit: Number(limit), total }
    });
  });
}
