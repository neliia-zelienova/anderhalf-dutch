import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.ts';
import { Prisma } from '../generated/client';
import { Language } from '@anderhalf/contracts/word';
import { User, UserRole } from '@anderhalf/contracts/user';

type UserRow = Prisma.UserGetPayload<{ include: { settings: true } }>;
@Injectable()
export class UsersRepository {
  constructor(private readonly prismaService: PrismaService) {}

  async create(
    email: string,
    { emailVerified = false, timezone, language }: { emailVerified?: boolean; timezone?: string; language?: Language } = {},
  ): Promise<User> {
    const user = await this.prismaService.user.create({
      data: {
        email: normalize(email),
        emailVerified,
        role: 'user',
        settings: {
          create: {
            language: language ?? Language.en,
            timezone: timezone ?? "Europe/Amsterdam"
          }
        }
      },
      include: {
        settings: true,
      }
    });
    return toUser(user);
  }

  async findById(id: string): Promise<User | null> {
    const user = await this.prismaService.user.findUnique({
      where: { id },
      include: {
        settings: true,
      }
    });
    return user ? toUser(user) : null;
  }

  async findByEmail(email: string): Promise<User | null> {
    const user = await this.prismaService.user.findUnique({
      where: { email: normalize(email) },
      include: {
        settings: true,
      }
    });
    return user ? toUser(user) : null;
  }

  /** Only if `email` is still the user's address: a link sent to an old one verifies nothing. */
  async markEmailVerified(id: string, email: string): Promise<boolean> {
    const user = await this.prismaService.user.findUnique({
      where: { id },
    });
    if (!user || user.email !== normalize(email)) {
      return false;
    }
    await this.prismaService.user.update({
      where: { id },
      data: { emailVerified: true },
    });
    return true;
  }
}

// As the package passes addresses to handlers: an accent typed as two code points matches the stored one.
const normalize = (email: string) =>
  email.trim().normalize('NFC').toLowerCase();
const toUser = ({
  id,
  email,
  emailVerified,
  role,
  settings,
}: UserRow): User => ({
  id,
  email,
  emailVerified,
  role: role as UserRole,
  settings: settings ? {
    ...settings,
    language: settings.language as Language,
  } : undefined
});
