-- Expand the letter workflow statuses while preserving existing REVIEWED rows.
ALTER TABLE `LetterRequest`
    MODIFY `status` ENUM(
        'SUBMITTED',
        'REVIEWED',
        'UNDER_REVIEW',
        'REVISION_REQUIRED',
        'APPROVED',
        'REJECTED',
        'SIGNED',
        'COMPLETED',
        'REVOKED'
    ) NOT NULL DEFAULT 'SUBMITTED';

UPDATE `LetterRequest`
SET `status` = 'UNDER_REVIEW'
WHERE `status` = 'REVIEWED';

ALTER TABLE `LetterRequest`
    MODIFY `status` ENUM(
        'SUBMITTED',
        'UNDER_REVIEW',
        'REVISION_REQUIRED',
        'APPROVED',
        'REJECTED',
        'SIGNED',
        'COMPLETED',
        'REVOKED'
    ) NOT NULL DEFAULT 'SUBMITTED',
    ADD COLUMN `finalFileAssetId` VARCHAR(191) NULL,
    ADD COLUMN `signerProfileId` VARCHAR(191) NULL,
    ADD COLUMN `submittedByUserId` VARCHAR(191) NOT NULL DEFAULT 'system-migration',
    ADD COLUMN `reviewedByUserId` VARCHAR(191) NULL,
    ADD COLUMN `approvedByUserId` VARCHAR(191) NULL,
    ADD COLUMN `signedByUserId` VARCHAR(191) NULL,
    ADD COLUMN `officialLetterNumber` VARCHAR(191) NULL,
    ADD COLUMN `verificationToken` VARCHAR(191) NULL,
    ADD COLUMN `downloadToken` VARCHAR(191) NULL,
    ADD COLUMN `documentHash` VARCHAR(191) NULL,
    ADD COLUMN `templateVersion` INTEGER NOT NULL DEFAULT 1,
    ADD COLUMN `revisionNotes` VARCHAR(191) NULL,
    ADD COLUMN `rejectionReason` VARCHAR(191) NULL,
    ADD COLUMN `revocationReason` VARCHAR(191) NULL,
    ADD COLUMN `approvedAt` DATETIME(3) NULL,
    ADD COLUMN `signedAt` DATETIME(3) NULL,
    ADD COLUMN `completedAt` DATETIME(3) NULL,
    ADD COLUMN `revokedAt` DATETIME(3) NULL;

ALTER TABLE `LetterRequest`
    ALTER COLUMN `submittedByUserId` DROP DEFAULT;

ALTER TABLE `LetterType`
    ADD COLUMN `code` VARCHAR(191) NULL;

CREATE TABLE `LetterRequestHistory` (
    `id` VARCHAR(191) NOT NULL,
    `letterRequestId` VARCHAR(191) NOT NULL,
    `status` ENUM(
        'SUBMITTED',
        'UNDER_REVIEW',
        'REVISION_REQUIRED',
        'APPROVED',
        'REJECTED',
        'SIGNED',
        'COMPLETED',
        'REVOKED'
    ) NOT NULL,
    `notes` VARCHAR(191) NULL,
    `actorUserId` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `LetterRequestHistory_letterRequestId_createdAt_idx`(`letterRequestId`, `createdAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE `LetterSignerProfile` (
    `id` VARCHAR(191) NOT NULL,
    `tenantId` VARCHAR(191) NOT NULL,
    `rtId` VARCHAR(191) NOT NULL,
    `userId` VARCHAR(191) NOT NULL,
    `fullName` VARCHAR(191) NOT NULL,
    `position` VARCHAR(191) NOT NULL DEFAULT 'Ketua RT',
    `signatureFileAssetId` VARCHAR(191) NULL,
    `verificationToken` VARCHAR(191) NOT NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `LetterSignerProfile_verificationToken_key`(`verificationToken`),
    INDEX `LetterSignerProfile_userId_idx`(`userId`),
    UNIQUE INDEX `LetterSignerProfile_tenantId_rtId_key`(`tenantId`, `rtId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE `Notification` (
    `id` VARCHAR(191) NOT NULL,
    `tenantId` VARCHAR(191) NOT NULL,
    `userId` VARCHAR(191) NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `message` VARCHAR(191) NOT NULL,
    `type` VARCHAR(191) NOT NULL,
    `link` VARCHAR(191) NULL,
    `readAt` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `Notification_tenantId_userId_readAt_createdAt_idx`(`tenantId`, `userId`, `readAt`, `createdAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE UNIQUE INDEX `LetterType_tenantId_code_key`
    ON `LetterType`(`tenantId`, `code`);

CREATE UNIQUE INDEX `LetterRequest_verificationToken_key`
    ON `LetterRequest`(`verificationToken`);

CREATE UNIQUE INDEX `LetterRequest_downloadToken_key`
    ON `LetterRequest`(`downloadToken`);

CREATE UNIQUE INDEX `LetterRequest_tenantId_officialLetterNumber_key`
    ON `LetterRequest`(`tenantId`, `officialLetterNumber`);

CREATE INDEX `LetterRequest_citizenId_createdAt_idx`
    ON `LetterRequest`(`citizenId`, `createdAt`);

ALTER TABLE `LetterRequest`
    ADD CONSTRAINT `LetterRequest_finalFileAssetId_fkey`
        FOREIGN KEY (`finalFileAssetId`) REFERENCES `FileAsset`(`id`)
        ON DELETE SET NULL ON UPDATE CASCADE,
    ADD CONSTRAINT `LetterRequest_signerProfileId_fkey`
        FOREIGN KEY (`signerProfileId`) REFERENCES `LetterSignerProfile`(`id`)
        ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE `LetterRequestHistory`
    ADD CONSTRAINT `LetterRequestHistory_letterRequestId_fkey`
        FOREIGN KEY (`letterRequestId`) REFERENCES `LetterRequest`(`id`)
        ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `LetterSignerProfile`
    ADD CONSTRAINT `LetterSignerProfile_rtId_fkey`
        FOREIGN KEY (`rtId`) REFERENCES `RT`(`id`)
        ON DELETE RESTRICT ON UPDATE CASCADE,
    ADD CONSTRAINT `LetterSignerProfile_userId_fkey`
        FOREIGN KEY (`userId`) REFERENCES `User`(`id`)
        ON DELETE RESTRICT ON UPDATE CASCADE,
    ADD CONSTRAINT `LetterSignerProfile_signatureFileAssetId_fkey`
        FOREIGN KEY (`signatureFileAssetId`) REFERENCES `FileAsset`(`id`)
        ON DELETE SET NULL ON UPDATE CASCADE;
