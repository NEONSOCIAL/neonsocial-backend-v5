import { FastifyInstance } from 'fastify';
import { authMiddleware } from '../middleware/auth.middleware';
import { uploadMediaToS3 } from '../../services/media.service';
import { env } from '../../config/env';
import { ValidationError } from '../../shared/errors';

export default async function mediaRoutes(app: FastifyInstance) {
  app.addHook('preHandler', authMiddleware);

  app.post('/upload', async (req, reply) => {
    const data = await req.file();
    if (!data) throw new ValidationError('No file provided');

    const userId = (req as any).user.sub;
    const fileName = `${userId}/${Date.now()}-${data.filename}`;

    const buffer = await data.toBuffer();
    const url = await uploadMediaToS3(fileName, buffer, env.S3_BUCKET_RAW);

    return reply.status(201).send({ url });
  });
}
