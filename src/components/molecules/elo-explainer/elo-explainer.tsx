/** How our Elo works, in the words of a fan. Used by the ranking pages. */
export function EloExplainer({ asOf }: { asOf: string }) {
  return (
    <div className="max-w-3xl space-y-4 leading-relaxed">
      <p>
        Elo is a rating system from chess. Beat someone good and your number goes up a lot. Beat
        someone you were supposed to beat and it barely moves. Everyone starts at 1500.
      </p>
      <ul className="list-disc space-y-2 pl-5 marker:text-muted">
        <li>
          A finish by the fighter who was winning counts the most. A comeback finish counts less.
        </li>
        <li>
          A clear decision counts more than a close one. A split decision or a draw barely moves the
          number.
        </li>
        <li>
          Win clearly and you stay ahead of the fighter you beat, until you lose, you meet again,
          one of you changes division, or two years pass. Clearly means a unanimous decision, or a
          finish when you weren&apos;t behind.
        </li>
        <li>
          A gap of 200 points means the higher fighter wins about 6 times in 10. MMA has a lot of
          upsets.
        </li>
        <li>
          Old fights keep teaching us. If the fighter you beat goes on a run, your win is worth
          more, so a number can move between fights.
        </li>
      </ul>
      <p className="text-muted">
        To be ranked, a fighter needs three UFC fights and one in the last 18 months, and can&apos;t
        have retired or left. Only fights in the UFC, on the Contender Series and on Road to UFC
        count, so newcomers with long careers elsewhere can start too low. This is our own ranking,
        not the UFC&apos;s. Fights through {asOf}.
      </p>
    </div>
  );
}
