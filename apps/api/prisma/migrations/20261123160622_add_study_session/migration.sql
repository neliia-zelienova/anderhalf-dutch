-- AlterTable
ALTER TABLE "UserSettings" ADD COLUMN     "timezone" TEXT NOT NULL DEFAULT 'Europe/Amsterdam';

-- CreateTable
CREATE TABLE "StudySession" (
    "id" TEXT NOT NULL,
    "date" DATE NOT NULL,
    "userId" TEXT NOT NULL,
    "startedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "StudySession_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_StudySessionToUserWord" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_StudySessionToUserWord_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE UNIQUE INDEX "StudySession_userId_date_key" ON "StudySession"("userId", "date");

-- CreateIndex
CREATE INDEX "_StudySessionToUserWord_B_index" ON "_StudySessionToUserWord"("B");

-- AddForeignKey
ALTER TABLE "StudySession" ADD CONSTRAINT "StudySession_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_StudySessionToUserWord" ADD CONSTRAINT "_StudySessionToUserWord_A_fkey" FOREIGN KEY ("A") REFERENCES "StudySession"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_StudySessionToUserWord" ADD CONSTRAINT "_StudySessionToUserWord_B_fkey" FOREIGN KEY ("B") REFERENCES "UserWord"("id") ON DELETE CASCADE ON UPDATE CASCADE;
