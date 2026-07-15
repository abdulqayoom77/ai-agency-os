-- AlterTable: Add new columns to File table (additive, no destructive changes)
ALTER TABLE "File" ADD COLUMN "resourceType" TEXT NOT NULL DEFAULT 'raw';
ALTER TABLE "File" ADD COLUMN "format" TEXT NOT NULL DEFAULT '';
ALTER TABLE "File" ADD COLUMN "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- Backfill resourceType from existing type column
UPDATE "File" SET "resourceType" = 'image' WHERE "type" = 'image';
UPDATE "File" SET "resourceType" = 'raw' WHERE "type" = 'document';

-- Backfill format from mimeType (extract extension)
UPDATE "File" SET "format" = CASE
  WHEN "mimeType" = 'image/jpeg' THEN 'jpg'
  WHEN "mimeType" = 'image/png' THEN 'png'
  WHEN "mimeType" = 'image/gif' THEN 'gif'
  WHEN "mimeType" = 'image/webp' THEN 'webp'
  WHEN "mimeType" = 'image/svg+xml' THEN 'svg'
  WHEN "mimeType" = 'application/pdf' THEN 'pdf'
  WHEN "mimeType" = 'application/msword' THEN 'doc'
  WHEN "mimeType" = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' THEN 'docx'
  WHEN "mimeType" = 'text/plain' THEN 'txt'
  WHEN "mimeType" = 'text/csv' THEN 'csv'
  ELSE ''
END WHERE "format" = '';

-- Backfill format for PDFs uploaded as raw (fix existing bug)
UPDATE "File" SET "resourceType" = 'image', "format" = 'pdf'
WHERE "mimeType" = 'application/pdf' AND "resourceType" = 'raw';

-- CreateIndex
CREATE INDEX "File_resourceType_idx" ON "File"("resourceType");
