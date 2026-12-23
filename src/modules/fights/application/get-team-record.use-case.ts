import type { UseCase } from '@/application/use-case';
import { teamRecord, type TeamRecord, trainedAt } from '../domain/team-record';
import type { FightRepository } from './ports/fight.repository';

export interface TeamRecordInput {
  readonly name: string;
  /** How many of the latest fights to list. */
  readonly limit: number;
}

export interface TeamRecordOutput {
  readonly team: TeamRecord;
  /** How many fights we can tie to the team, listed or not. */
  readonly total: number;
}

/** What the team did in the fights we can tie to it. Null when nobody is known to have trained there. */
export class GetTeamRecordUseCase implements UseCase<TeamRecordInput, TeamRecordOutput | null> {
  constructor(private readonly repository: FightRepository) {}

  async execute({ name, limit }: TeamRecordInput): Promise<TeamRecordOutput | null> {
    const people = trainedAt(name, await this.repository.listGyms());
    if (people.length === 0) return null;
    const team = teamRecord(
      name,
      new Map(people.map((p) => [p.slug, p.gyms])),
      await this.repository.listFightsOf(people.map((p) => p.slug)),
    );
    if (!team) return null;
    return { team: { ...team, fights: team.fights.slice(0, limit) }, total: team.fights.length };
  }
}
