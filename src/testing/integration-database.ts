import { PrismaPg } from '@prisma/adapter-pg';
import { inject } from 'vitest';
import { PrismaClient } from '@/generated/prisma/client';
import { poolConfig } from '@/infra/database/database-config';

/** A client on the throwaway database of the integration run, built like the site builds its own. */
export function createTestPrisma(): PrismaClient {
  return new PrismaClient({ adapter: new PrismaPg(poolConfig(inject('databaseUrl'))) });
}

/** Empties every application table (keeps the schema and the migrations). */
export async function resetDatabase(prisma: PrismaClient): Promise<void> {
  const tables = await prisma.$queryRaw<{ tablename: string }[]>`
    SELECT tablename FROM pg_tables
    WHERE schemaname = 'public' AND tablename <> '_prisma_migrations'`;
  if (tables.length === 0) return;
  const list = tables.map(({ tablename }) => `"${tablename}"`).join(', ');
  await prisma.$executeRawUnsafe(`TRUNCATE ${list} CASCADE`);
}
