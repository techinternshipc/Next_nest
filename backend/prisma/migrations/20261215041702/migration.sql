-- AlterTable
ALTER TABLE `product` ADD COLUMN `images` JSON NULL,
    ADD COLUMN `pdfUrl` VARCHAR(191) NULL,
    ADD COLUMN `videoUrl` VARCHAR(191) NULL,
    MODIFY `imageUrl` VARCHAR(191) NULL;
