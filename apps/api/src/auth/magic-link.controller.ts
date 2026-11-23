import type { Response } from 'express';
import { HttpAdapterHost } from '@nestjs/core';
import { Body, Controller, HttpCode, Post, Res } from '@nestjs/common';
import { SignInService } from './sign-in.service.ts';
import {
  SESSION_TTL,
  SESSION_COOKIE_OPTIONS,
} from '../constants/auth.constants.ts';
import { EmailDto } from './dto/email.dto.ts';
import { SignInWithTokenDto } from './dto/sign-in-with-token.dto.ts';
import { Language } from '@anderhalf/contracts/word';

@Controller('auth/magic-link')
export class MagicLinkController {
  constructor(
    private readonly signInService: SignInService,
    private readonly adapterHost: HttpAdapterHost,
  ) {}
  @Post()
  @HttpCode(202)
  async magicLinkLogin(@Body() body: EmailDto) {
    await this.signInService.createMagicLink(body.email);
  }

  @Post('consume')
  @HttpCode(200)
  async consumeMagicLink(
    @Body() body: SignInWithTokenDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const { token, timezone, language } = body;
    const sessionToken = await this.signInService.signInWithMagicLink(token, timezone, language);
    this.adapterHost.httpAdapter.setCookie(res, 'session', sessionToken, {
      ...SESSION_COOKIE_OPTIONS,
      maxAge: SESSION_TTL,
    });
  }
}
