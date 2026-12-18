import { Module } from '@nestjs/common';
import { WordsModule } from '../words/words.module';
import { FsrsModule } from '../fsrs/fsrs.module';
import { PrismaModule } from '../prisma/prisma.module';
import { AuthModule } from '../auth/auth.module';

@Module({
    imports: [AuthModule, PrismaModule, FsrsModule, WordsModule],
    
})
export class StudyModule {}