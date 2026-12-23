import { existsSync, readdirSync } from 'node:fs';
import { basename, dirname, join, relative } from 'node:path';
import { describe, expect, it } from 'vitest';

/**
 * Test rule: a component lives in its own folder with its spec (`<name>/<name>.tsx` +
 * `<name>.spec.tsx`), and every route file has a spec next to it.
 */
const SRC = join(process.cwd(), 'src');

function files(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return files(path);
    return /\.tsx?$/.test(entry.name) && !/\.spec\.tsx?$/.test(entry.name) ? [path] : [];
  });
}
const hasSpec = (file: string) =>
  ['.spec.ts', '.spec.tsx'].some((end) => existsSync(file.replace(/\.tsx?$/, end)));
const names = (paths: string[]) => paths.map((path) => relative(SRC, path));

describe('Spec conventions', () => {
  const components = files(join(SRC, 'components'));
  const routes = files(join(SRC, 'app'));

  it('keeps each component in a folder of its own name, under an atomic level', () => {
    const misplaced = components.filter((file) => {
      const [level, folder, name, ...rest] = relative(join(SRC, 'components'), file).split('/');
      return (
        !['atoms', 'molecules', 'organisms', 'templates'].includes(level ?? '') ||
        rest.length > 0 ||
        basename(name ?? '').replace(/\.tsx?$/, '') !== folder
      );
    });

    expect(components.length).toBeGreaterThan(0);
    expect(names(misplaced)).toEqual([]);
  });

  it('tests every component next to it', () => {
    expect(names(components.filter((file) => !hasSpec(file)))).toEqual([]);
  });

  it('tests every route file next to it', () => {
    expect(routes.length).toBeGreaterThan(0);
    expect(names(routes.filter((file) => !hasSpec(file)))).toEqual([]);
    expect(routes.every((file) => dirname(file).startsWith(SRC))).toBe(true);
  });
});
