-- CreateTable
CREATE TABLE "UserSettings" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "language" "Language" NOT NULL,
    "dailyLimit" INTEGER NOT NULL DEFAULT 10,
    "minNewPerDay" INTEGER NOT NULL DEFAULT 3,
    "leechThreshold" INTEGER NOT NULL DEFAULT 4,
    "desiredRetention" DOUBLE PRECISION NOT NULL DEFAULT 0.9,

    CONSTRAINT "UserSettings_pkey" PRIMARY KEY ("id")
);

INSERT INTO "UserSettings" ("userId", "language", "id", "desiredRetention") SELECT "id", "language", gen_random_uuid(), "desiredRetention" FROM "User";

-- AlterTable
ALTER TABLE "User" DROP COLUMN "desiredRetention",
DROP COLUMN "language";

-- CreateIndex
CREATE UNIQUE INDEX "UserSettings_userId_key" ON "UserSettings"("userId");

-- AddForeignKey
ALTER TABLE "UserSettings" ADD CONSTRAINT "UserSettings_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
