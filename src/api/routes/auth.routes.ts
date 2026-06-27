import { FastifyInstance } from 'fastify';
import { register, login } from '../../services/auth.service';
import { ValidationError } from '../../shared/errors';

export default async function authRoutes(app: FastifyInstance) {
  app.post('/register', async (req, reply) => {
    const { username, email, password, fullName } = req.body as any;

    if (!username || !email || !password) {
      throw new ValidationError('Missing required fields');
    }

    const user = await register({ username, email, password, fullName });
    return reply.status(201).send(user);
  });

  app.post('/login', async (req, reply) => {
    const { email, password } = req.body as any;

    if (!email || !password) {
      throw new ValidationError('Missing credentials');
    }

    const result = await login(email, password);
    return reply.send(result);
  });

  app.post('/logout', async (req, reply) => {
    return reply.send({ success: true });
  });
}
