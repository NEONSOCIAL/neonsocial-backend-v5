import { prisma, prismaReplica } from '../config/database';
import { NotFoundError } from '../shared/errors';

export async function createPost(userId: string, data: { caption?: string; mediaUrl?: string; visibility?: string }) {
  return prisma.post.create({
    data: {
      userId,
      ...data,
      status: 'ACTIVE'
    },
    select: { id: true, userId: true, caption: true, createdAt: true }
  });
}

export async function getPostById(postId: string) {
  const post = await prismaReplica.post.findUnique({
    where: { id: postId },
    include: {
      user: {
        select: { id: true, username: true, avatarUrl: true, verified: true }
      },
      likes: { select: { userId: true } },
      comments: { select: { id: true } }
    }
  });

  if (!post) throw new NotFoundError('Post not found');
  return post;
}

export async function updatePostRankingScore(postId: string, score: number) {
  return prisma.post.update({
    where: { id: postId },
    data: { rankingScore: score }
  });
}

export async function deletePost(postId: string, userId: string) {
  const post = await prisma.post.findUnique({ where: { id: postId } });
  if (!post) throw new NotFoundError('Post not found');
  if (post.userId !== userId) throw new Error('Unauthorized');

  return prisma.post.delete({ where: { id: postId } });
}
