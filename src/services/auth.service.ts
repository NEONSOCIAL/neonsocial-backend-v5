import jwt from 'jsonwebtoken';
import bcryptjs from 'bcryptjs';
import { prisma } from '../config/database';
import { env } from '../config/env';
import { JWTPayload } from '../shared/types';
import { UnauthorizedError, ValidationError } from '../shared/errors';

export async function hashPassword(password: string): Promise<string> {
  if (password.length < 8) {
    throw new ValidationError('Password must be at least 8 characters');
  }
  return bcryptjs.hash(password, 12);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcryptjs.compare(password, hash);
}

export function generateAccessToken(payload: JWTPayload): string {
  return jwt.sign(payload, env.JWT_SECRET, { expiresIn: env.JWT_EXPIRES_IN });
}

export function generateRefreshToken(payload: JWTPayload): string {
  return jwt.sign(payload, env.JWT_SECRET, { expiresIn: env.REFRESH_TOKEN_EXPIRES_IN });
}

export function verifyToken(token: string): JWTPayload {
  try {
    return jwt.verify(token, env.JWT_SECRET) as JWTPayload;
  } catch (error) {
    throw new UnauthorizedError('Invalid or expired token');
  }
}

export async function register(data: { username: string; email: string; password: string; fullName?: string }) {
  const passwordHash = await hashPassword(data.password);

  const user = await prisma.user.create({
    data: {
      ...data,
      passwordHash
    },
    select: { id: true, username: true, email: true }
  });

  return user;
}

export async function login(email: string, password: string) {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    throw new UnauthorizedError('Invalid credentials');
  }

  const isPasswordValid = await verifyPassword(password, user.passwordHash);
  if (!isPasswordValid) {
    throw new UnauthorizedError('Invalid credentials');
  }

  const accessToken = generateAccessToken({ sub: user.id, email: user.email });
  const refreshToken = generateRefreshToken({ sub: user.id, email: user.email });

  await prisma.user.update({
    where: { id: user.id },
    data: { refreshToken }
  });

  return { accessToken, refreshToken, user: { id: user.id, username: user.username, email: user.email } };
}
