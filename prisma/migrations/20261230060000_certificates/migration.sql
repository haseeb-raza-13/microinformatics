-- AlterTable
ALTER TABLE `Certificate` DROP COLUMN `certificateUrl`,
    ADD COLUMN `changedById` VARCHAR(191) NULL,
    ADD COLUMN `courseTitle` VARCHAR(191) NOT NULL,
    ADD COLUMN `number` VARCHAR(191) NOT NULL,
    ADD COLUMN `recipientName` VARCHAR(191) NOT NULL,
    ADD COLUMN `revokedAt` DATETIME(3) NULL,
    ADD COLUMN `revokedReason` TEXT NULL;

-- CreateIndex
CREATE UNIQUE INDEX `Certificate_number_key` ON `Certificate`(`number`);
