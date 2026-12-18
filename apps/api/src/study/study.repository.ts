import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { User } from "@anderhalf/contracts/user";

@Injectable()
export class StudyRepository {
    constructor(
        private readonly prismaService: PrismaService
    ) {}

    async getSession(userId: string, date: Date) {
        return await this.prismaService.studySession.findUnique({
            where: {
                userId_date: {
                    userId,
                    date
                }
            },
            include: {
                words: true,
            }
        });
    }

    async createSession(userId: string, date: Date) {
        return await this.prismaService.studySession.create({
            data: {
                userId,
                date
            },
            include: {
                words: true,
            }
        });
    }
}