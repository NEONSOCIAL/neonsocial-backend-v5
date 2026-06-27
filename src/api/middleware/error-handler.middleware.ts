import { FastifyReply, FastifyRequest } from 'fastify';
import { AppError } from '../../shared/errors';

export async function errorHandler(error: Error, request: FastifyRequest, reply: FastifyReply) {
  if (error instanceof AppError) {
    return reply.status(error.statusCode).send({
      error: error.message,
      code: error.code
    });
  }

  console.error('Unhandled error:', error);
  return reply.status(500).send({
    error: 'Internal server error'
  });
}
