import { Injectable } from '@nestjs/common';
import { SessionsService } from './sessions.service.ts';
import { UsersRepository } from '../users/users.repository.ts';
import { MagicLinkService } from './magic-link.service.ts';
import { Language } from '@anderhalf/contracts/word';

@Injectable()
export class SignInService {
  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly sessionService: SessionsService,
    private readonly magicLinkService: MagicLinkService,
  ) {}

  private async signIn(email: string, { emailVerified = false, timezone, language }: { emailVerified?: boolean; timezone?: string; language?: Language }) {
    let user = await this.usersRepository.findByEmail(email);
    if (!user) {
      // Create a new user if not found
      user = await this.usersRepository.create(email, { emailVerified, timezone, language });
    }
    return this.sessionService.create(user.id);
  }

  async logout(session: string) {
    await this.sessionService.delete(session);
  }

  async createMagicLink(email: string) {
    await this.magicLinkService.sendMagicLink(email);
  }

  async signInWithMagicLink(token: string, timezone?: string, language?: Language) {
    const email = await this.magicLinkService.consumeMagicLink(token);
    return this.signIn(email, { emailVerified: true, timezone, language });
  }
}
