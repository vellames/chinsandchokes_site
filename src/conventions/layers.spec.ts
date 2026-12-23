import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { describe, expect, it } from 'vitest';

/**
 * Layer rules (Clean Architecture): the domain and the shared kernel in `src/core` are pure and
 * synchronous. Anything asynchronous talks to the outside world, so it is a port owned by the use
 * cases: `src/application/ports` (shared) or `src/modules/<feature>/application/ports`.
 * ESLint (`eslint.config.mjs`) checks the imports; these tests check what an import cannot show.
 */
const SRC = join(process.cwd(), 'src');

function sourceFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return entry.name === 'generated' ? [] : sourceFiles(path);
    return /\.tsx?$/.test(entry.name) && !/\.spec\.tsx?$/.test(entry.name) ? [path] : [];
  });
}

const modules = readdirSync(join(SRC, 'modules'));
const domainDirs = [
  join(SRC, 'core'),
  ...modules.map((name) => join(SRC, 'modules', name, 'domain')).filter((dir) => existsSync(dir)),
];
const useCases = sourceFiles(SRC).filter((file) => file.endsWith('.use-case.ts'));

describe('Layer conventions', () => {
  it('keeps the domain and the shared kernel free of asynchronous contracts (ports)', () => {
    const offenders = domainDirs
      .flatMap(sourceFiles)
      .filter((file) => /Promise<|\basync\b/.test(readFileSync(file, 'utf8')))
      .map((file) => relative(SRC, file));

    expect(offenders).toEqual([]);
  });

  it('keeps ports in application/ports', () => {
    const misplaced = sourceFiles(SRC)
      .filter((file) => /\.(repository|importer)\.ts$/.test(file))
      .map((file) => relative(SRC, file))
      .filter((file) => !/(^|\/)application\/ports\//.test(file));

    expect(misplaced).toEqual([]);
  });

  it('keeps use cases in the application layer', () => {
    const misplaced = useCases
      .map((file) => relative(SRC, file))
      .filter((file) => !/^modules\/[^/]+\/application\/[^/]+\.use-case\.ts$/.test(file));

    expect(useCases.length).toBeGreaterThan(0);
    expect(misplaced).toEqual([]);
  });

  it('gives each use case one class with one public method, execute', () => {
    const offenders = useCases
      .filter((file) => {
        const source = readFileSync(file, 'utf8');
        const classes = source.match(/^export class \w+UseCase\b/gm) ?? [];
        // Members at class level are indented two spaces; private ones are helpers of execute.
        const methods = [...source.matchAll(/^ {2}(?:async )?(\w+)\(/gm)]
          .map((match) => match[1])
          .filter((name) => name !== 'constructor');
        return classes.length !== 1 || methods.length !== 1 || methods[0] !== 'execute';
      })
      .map((file) => relative(SRC, file));

    expect(offenders).toEqual([]);
  });

  it('tests every use case next to it', () => {
    const untested = useCases
      .filter((file) => !existsSync(file.replace(/\.ts$/, '.spec.ts')))
      .map((file) => relative(SRC, file));

    expect(untested).toEqual([]);
  });
});
