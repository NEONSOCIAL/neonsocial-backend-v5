import { prisma, prismaReplica } from '../config/database';
import { NotFoundError } from '../shared/errors';

export async function getUserById(userId: string) {
  const user = await prismaReplica.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      username: true,
      email: true,
      fullName: true,
      bio: true,
      avatarUrl: true,
      verified: true,
      privateProfile: true,
      reputationScore: true,
      createdAt: true
    }
  });

  if (!user) throw new NotFoundError('User not found');
  return user;
}

export async function getUserByUsername(username: string) {
  const user = await prismaReplica.user.findUnique({
    where: { username },
    select: {
      id: true,
      username: true,
      fullName: true,
      bio: true,
      avatarUrl: true,
      verified: true,
      reputationScore: true
    }
  });

  if (!user) throw new NotFoundError('User not found');
  return user;
}

export async function updateUser(userId: string, data: Partial<{ fullName: string; bio: string; avatarUrl: string }>) {
  return prisma.user.update({
    where: { id: userId },
    data,
    select: {
      id: true,
      username: true,
      fullName: true,
      bio: true,
      avatarUrl: true
    }
  });
}
