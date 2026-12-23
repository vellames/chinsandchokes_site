import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export interface PrismaField {
  name: string;
  /** Type as written, e.g. `String`, `Int?`, `Article[]`. */
  type: string;
  /** Everything after the type, e.g. `@id @db.Uuid`. */
  attributes: string;
}

export interface PrismaModel {
  name: string;
  /** Model-level attributes, e.g. `@@id([articleId, tagId])`. */
  blockAttributes: string[];
  fields: PrismaField[];
}

/** Vitest runs from the project folder. */
export function readSchema(): string {
  return readFileSync(join(process.cwd(), 'prisma', 'schema.prisma'), 'utf8');
}

export function parseModels(schema: string): PrismaModel[] {
  return [...schema.matchAll(/^model\s+(\w+)\s*\{([\s\S]*?)^\}/gm)].map(
    ([, name = '', body = '']) => {
      const lines = body
        .split('\n')
        .map((line) => line.trim())
        .filter((line) => line && !line.startsWith('//'));
      return {
        name,
        blockAttributes: lines.filter((line) => line.startsWith('@@')),
        fields: lines
          .filter((line) => !line.startsWith('@@'))
          .map((line) => {
            const [fieldName = '', type = '', ...rest] = line.split(/\s+/);
            return { name: fieldName, type, attributes: rest.join(' ') };
          }),
      };
    },
  );
}
