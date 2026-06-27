import fastify from 'fastify';
import fastifySwagger from '@fastify/swagger';
import fastifySwaggerUI from '@fastify/swagger-ui';
import fastifyMultipart from '@fastify/multipart';
import { env } from './config/env';
import { prisma } from './config/database';
import { producer } from './config/kafka';
import { errorHandler } from './api/middleware/error-handler.middleware';
import authRoutes from './api/routes/auth.routes';
import postRoutes from './api/routes/posts.routes';
import feedRoutes from './api/routes/feed.routes';
import mediaRoutes from './api/routes/media.routes';
import notificationRoutes from './api/routes/notifications.routes';

const app = fastify({
  logger: env.NODE_ENV === 'development'
});

app.register(fastifySwagger, {
  openapi: {
    openapi: '3.0.0',
    info: {
      title: 'NeonSocial API',
      version: '5.0.0',
      description: 'Social network API with feed, posts, and real-time features'
    },
    servers: [{ url: 'http://localhost:3000' }]
  }
});

app.register(fastifySwaggerUI, { routePrefix: '/docs' });
app.register(fastifyMultipart);

app.setErrorHandler(errorHandler);

app.register(authRoutes, { prefix: '/api/v5/auth' });
app.register(postRoutes, { prefix: '/api/v5/posts' });
app.register(feedRoutes, { prefix: '/api/v5/feed' });
app.register(mediaRoutes, { prefix: '/api/v5/media' });
app.register(notificationRoutes, { prefix: '/api/v5/notifications' });

app.get('/health', async () => ({ status: 'ok' }));

async function start() {
  try {
    await prisma.$connect();
    await producer.connect();
    await app.listen({ port: env.PORT, host: '0.0.0.0' });
    console.log(`✅ Server running on port ${env.PORT}`);
  } catch (err) {
    console.error('❌ Failed to start server:', err);
    process.exit(1);
  }
}

start();
