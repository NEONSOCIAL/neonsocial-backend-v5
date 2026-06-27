import { FastifyRequest, FastifyReply } from 'fastify';
import { verifyToken } from '../../services/auth.service';
import { UnauthorizedError } from '../../shared/errors';

export async function authMiddleware(req: FastifyRequest, reply: FastifyReply) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new UnauthorizedError('Token not provided');
  }

  try {
    const token = authHeader.split(' ')[1];
    const payload = verifyToken(token);
    (req as any).user = payload;
  } catch (error) {
    throw new UnauthorizedError('Invalid or expired token');
  }
}
