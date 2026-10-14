import { PrismaClient } from "@/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { assertNotDemo } from "@/lib/demo/guard";

const WRITE_OPERATIONS = new Set([
  "create",
  "createMany",
  "createManyAndReturn",
  "update",
  "updateMany",
  "updateManyAndReturn",
  "upsert",
  "delete",
  "deleteMany",
]);

// Rate-limit bookkeeping is the one write the read-only demo account may perform.
const DEMO_WRITABLE_MODELS = new Set(["RateLimit"]);

function createPrismaClient() {
  const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL!,
    max: 5,
    connectionTimeoutMillis: 8000,
  });
  return new PrismaClient({ adapter }).$extends({
    query: {
      $allModels: {
        async $allOperations({ model, operation, args, query }) {
          // Safety net for the public demo: the demo account can never write,
          // whatever the UI or a server action attempts.
          if (WRITE_OPERATIONS.has(operation) && !DEMO_WRITABLE_MODELS.has(model)) {
            await assertNotDemo();
          }
          return query(args);
        },
      },
    },
  });
}

type ExtendedPrismaClient = ReturnType<typeof createPrismaClient>;

const globalForPrisma = globalThis as unknown as {
  prisma: ExtendedPrismaClient | undefined;
};

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
