import { Injectable } from "@nestjs/common";
import { StudyRepository } from "./study.repository";
import type { User } from '@anderhalf/contracts/user';
import { Prisma } from '../generated/client.ts';


@Injectable()
export class StudyService {
    constructor(
        private readonly studyRepository: StudyRepository
    ) {}

    async getOrCreateStudy(user: User) {
        const now = Date.now();
        const options = {
            timeZone: user.settings?.timezone ?? "Europe/Amsterdam"
        }
        // Use en-CA to get date in format YYYY-MM-DD
        const date = new Intl.DateTimeFormat('en-CA', options).format(now);
        let session = await this.studyRepository.getSession(user.id, new Date(date));
        if (!session) {
            
            try {
                session = await this.studyRepository.createSession(user.id, new Date(date));
            } catch (e) {
                if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === 'P2002') { // Unique constraint failed

                }
            }
        }
        
        return session;
    }
}