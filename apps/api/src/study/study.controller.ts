import { Controller, Get, UseGuards } from '@nestjs/common';
import { StudyService } from './study.service';
import { SessionsGuard } from '../auth/sessions.guard';
import { CurrentUser } from '../auth/current-user.decorator';
import type { User } from '@anderhalf/contracts/user';

@Controller('study')
@UseGuards(SessionsGuard)
export class StudyController {

    constructor(
        private readonly studyService: StudyService
    ) {

    }

    @Get()
    async getOrCreateStudy(@CurrentUser() user: User) {
        return await this.studyService.getOrCreateStudy(user)
    }
}