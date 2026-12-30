import type { UseCase } from '@/application/use-case';
import type { DivisionEras } from '../domain/era';
import type { FighterRef } from '../domain/fight';
import type { Rankings } from '../domain/rating';
import type { RecordsOutput } from './get-records.use-case';

/** The big lists, already read from the cache. */
export interface SignpostsInput {
  readonly rankings: Rankings | null;
  readonly records: Pick<RecordsOutput, 'peaks' | 'upsets'>;
  readonly eras: readonly Pick<DivisionEras, 'slug'>[];
}

export interface SignpostsOutput {
  readonly divisions: readonly { slug: string; name: string; size: number }[];
  /** The slugs of the divisions with a page of eras. */
  readonly eras: readonly string[];
  /** The ids of the biggest upsets, the biggest first. */
  readonly upsets: readonly string[];
  /** The slugs of the fighters with the highest Elo ever, the highest first. */
  readonly peaks: readonly string[];
  /** The first of `peaks`. */
  readonly highest: FighterRef | null;
}

/**
 * What the page of a fight or a fighter needs to link to the big lists. There are thousands of those pages, and the
 * shared cache is paid by the size of what is read: this is a few KB, the lists are hundreds.
 */
export class GetSignpostsUseCase implements UseCase<SignpostsInput, SignpostsOutput> {
  async execute({ rankings, records, eras }: SignpostsInput): Promise<SignpostsOutput> {
    const { peaks, upsets } = records;
    return {
      divisions: (rankings?.divisions ?? []).map(({ slug, name, fighters }) => ({
        slug,
        name,
        size: fighters.length,
      })),
      eras: eras.map(({ slug }) => slug),
      upsets: upsets.map(({ id }) => id),
      peaks: peaks.map(({ fighter }) => fighter.slug),
      highest: peaks[0]?.fighter ?? null,
    };
  }
}
