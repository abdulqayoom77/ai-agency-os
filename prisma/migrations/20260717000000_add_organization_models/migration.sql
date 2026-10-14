-- Idempotent migration for Organization models
-- Safe to run multiple times

-- CreateEnum (only if not exists)
DO $$ BEGIN
    CREATE TYPE "Role" AS ENUM ('OWNER', 'ADMIN', 'MEMBER', 'VIEWER');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- Create Organization table (only if not exists)
CREATE TABLE IF NOT EXISTS "Organization" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "plan" TEXT NOT NULL DEFAULT 'free',
    "settings" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "Organization_pkey" PRIMARY KEY ("id")
);

-- Create Membership table (only if not exists)
CREATE TABLE IF NOT EXISTS "Membership" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "organizationId" TEXT NOT NULL,
    "role" "Role" NOT NULL DEFAULT 'MEMBER',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Membership_pkey" PRIMARY KEY ("id")
);

-- Unique index on Organization.slug (only if not exists)
DO $$ BEGIN
    CREATE UNIQUE INDEX "Organization_slug_key" ON "Organization"("slug");
EXCEPTION
    WHEN duplicate_table THEN null;
END $$;

CREATE INDEX IF NOT EXISTS "Organization_slug_idx" ON "Organization"("slug");

-- Unique index on Membership(userId, organizationId) (only if not exists)
DO $$ BEGIN
    CREATE UNIQUE INDEX "Membership_userId_organizationId_key" ON "Membership"("userId", "organizationId");
EXCEPTION
    WHEN duplicate_table THEN null;
END $$;

CREATE INDEX IF NOT EXISTS "Membership_userId_idx" ON "Membership"("userId");
CREATE INDEX IF NOT EXISTS "Membership_organizationId_idx" ON "Membership"("organizationId");

-- Add organizationId to Client (only if not exists)
DO $$ BEGIN
    ALTER TABLE "Client" ADD COLUMN "organizationId" TEXT;
EXCEPTION
    WHEN duplicate_column THEN null;
END $$;

-- Add organizationId to Project (only if not exists)
DO $$ BEGIN
    ALTER TABLE "Project" ADD COLUMN "organizationId" TEXT;
EXCEPTION
    WHEN duplicate_column THEN null;
END $$;

-- Add organizationId to Task (only if not exists)
DO $$ BEGIN
    ALTER TABLE "Task" ADD COLUMN "organizationId" TEXT;
EXCEPTION
    WHEN duplicate_column THEN null;
END $$;

-- Add organizationId to Note (only if not exists)
DO $$ BEGIN
    ALTER TABLE "Note" ADD COLUMN "organizationId" TEXT;
EXCEPTION
    WHEN duplicate_column THEN null;
END $$;

-- Add organizationId to KnowledgeBase (only if not exists)
DO $$ BEGIN
    ALTER TABLE "KnowledgeBase" ADD COLUMN "organizationId" TEXT;
EXCEPTION
    WHEN duplicate_column THEN null;
END $$;

-- Add organizationId to File (only if not exists)
DO $$ BEGIN
    ALTER TABLE "File" ADD COLUMN "organizationId" TEXT;
EXCEPTION
    WHEN duplicate_column THEN null;
END $$;

-- Add organizationId to PromptTemplate (only if not exists)
DO $$ BEGIN
    ALTER TABLE "PromptTemplate" ADD COLUMN "organizationId" TEXT;
EXCEPTION
    WHEN duplicate_column THEN null;
END $$;

-- Add organizationId to PromptExecution (only if not exists)
DO $$ BEGIN
    ALTER TABLE "PromptExecution" ADD COLUMN "organizationId" TEXT;
EXCEPTION
    WHEN duplicate_column THEN null;
END $$;

-- CreateIndex for organizationId columns (only if not exists)
CREATE INDEX IF NOT EXISTS "Client_organizationId_idx" ON "Client"("organizationId");
CREATE INDEX IF NOT EXISTS "Project_organizationId_idx" ON "Project"("organizationId");
CREATE INDEX IF NOT EXISTS "Task_organizationId_idx" ON "Task"("organizationId");
CREATE INDEX IF NOT EXISTS "Note_organizationId_idx" ON "Note"("organizationId");
CREATE INDEX IF NOT EXISTS "KnowledgeBase_organizationId_idx" ON "KnowledgeBase"("organizationId");
CREATE INDEX IF NOT EXISTS "File_organizationId_idx" ON "File"("organizationId");
CREATE INDEX IF NOT EXISTS "PromptTemplate_organizationId_idx" ON "PromptTemplate"("organizationId");
CREATE INDEX IF NOT EXISTS "PromptExecution_organizationId_idx" ON "PromptExecution"("organizationId");

-- AddForeignKey constraints (only if not exists)
DO $$ BEGIN
    ALTER TABLE "Membership" ADD CONSTRAINT "Membership_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    ALTER TABLE "Membership" ADD CONSTRAINT "Membership_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    ALTER TABLE "Client" ADD CONSTRAINT "Client_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    ALTER TABLE "Project" ADD CONSTRAINT "Project_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    ALTER TABLE "Task" ADD CONSTRAINT "Task_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    ALTER TABLE "Note" ADD CONSTRAINT "Note_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    ALTER TABLE "KnowledgeBase" ADD CONSTRAINT "KnowledgeBase_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    ALTER TABLE "File" ADD CONSTRAINT "File_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    ALTER TABLE "PromptTemplate" ADD CONSTRAINT "PromptTemplate_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    ALTER TABLE "PromptExecution" ADD CONSTRAINT "PromptExecution_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;
