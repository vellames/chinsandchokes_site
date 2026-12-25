import { Link } from '@/components/atoms/link/link';
import { CONTROLS, type FighterRef, type FighterStyle, PLACES, TARGETS } from '@/modules/fights';
import { useT } from '@/i18n/server';
import { paths } from '@/lib/site';
import { FighterThumb } from '@/components/atoms/fighter-thumb/fighter-thumb';

const percent = (share: number) => Math.round(100 * share);
/** 102 seconds → "1:42". */
const clock = (seconds: number) => {
  const whole = Math.round(seconds);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
};
/** One colour per place and per part of the body: the ground and the head are the ones to look at. */
const PLACE_LOOK = {
  distance: 'bg-tile text-bone',
  clinch: 'bg-edge text-charcoal',
  ground: 'bg-lime text-charcoal',
};
const TARGET_LOOK = {
  head: ['fill-lime', 'bg-lime'],
  body: ['fill-edge', 'bg-edge'],
  leg: ['fill-tile', 'bg-tile'],
} as const;

function Figure() {
  return (
    <svg aria-hidden="true" viewBox="0 0 220 420" className="mx-auto w-36 shrink-0 sm:w-40">
      <ellipse cx="110" cy="46" rx="33" ry="40" className={TARGET_LOOK.head[0]} />
      <path
        d="M64 98 156 98 178 124 188 214 166 218 154 146 150 226 70 226 66 146 54 218 32 214 42 124Z"
        className={TARGET_LOOK.body[0]}
      />
      <path
        d="M70 234 150 234 160 404 124 404 110 270 96 404 60 404Z"
        className={TARGET_LOOK.leg[0]}
      />
    </svg>
  );
}

/** Where a fighter's fights take place: standing, in the clinch or on the ground, in which position, and where the strikes land. */
export function FighterMap({ fighter, style }: { fighter: FighterRef; style: FighterStyle }) {
  const t = useT().profileParts.fighterMap;
  const { map, closest } = style;
  const most = Math.max(
    1,
    ...CONTROLS.flatMap((c) => [map.control[c].value, map.control[c].average]),
  );
  const width = (seconds: number) => `${(100 * seconds) / most}%`;
  return (
    <div className="mb-14">
      <h2 className="title text-3xl">{t.title}</h2>
      <p className="mt-2 mb-6 max-w-2xl text-muted">
        {t[map.onGround](fighter.name)}{' '}
        {t.controls(fighter.shortName, clock(map.controlled.value), clock(map.controlled.average))}
      </p>
      <ul aria-label={t.places} className="flex gap-1 px-1.5">
        {PLACES.map((place) => (
          <li
            key={place}
            // A place with almost no time still has room for its number.
            style={{ flex: `${Math.max(percent(map.where[place].value), 1)} 1 5.25rem` }}
            className={`slab min-w-0 py-3 text-center ${PLACE_LOOK[place]}`}
          >
            <span className="slab-in block">
              <span className="num block text-3xl">
                {t.percent(percent(map.where[place].value))}
              </span>{' '}
              <span className="block text-sm font-semibold">{t.place[place]}</span>
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm text-muted">
        {t.averagePlaces(
          percent(map.where.distance.average),
          percent(map.where.clinch.average),
          percent(map.where.ground.average),
        )}
      </p>
      <div className="mt-10 flex flex-wrap gap-x-14 gap-y-12">
        <div className="min-w-0 flex-[1_1_26rem]">
          <h3 id="map-control" className="font-bold">
            {t.byPosition}
          </h3>
          <div className="card mt-3">
            <table aria-labelledby="map-control" className="w-full">
              <tbody>
                {CONTROLS.map((position) => {
                  const { value, average } = map.control[position];
                  return (
                    <tr key={position} className="border-b border-line last:border-0">
                      <th scope="row" className="w-2/5 py-3 text-left font-semibold sm:w-[36%]">
                        {t.position[position]}
                      </th>
                      <td aria-hidden="true" className="py-3 pl-3">
                        <span className="relative block h-4 bg-fill">
                          <span
                            className={`block h-full ${value > average ? 'bg-lime' : 'bg-tile'}`}
                            style={{ width: width(value) }}
                          />
                          <span
                            className="absolute -top-1 -bottom-1 w-[3px] -translate-x-1/2 bg-edge"
                            style={{ left: width(average) }}
                          />
                        </span>
                      </td>
                      <td className="num w-16 py-3 pl-3 text-right text-[1.375rem]">
                        {clock(value)}
                        <span className="sr-only"> {t.average(clock(average))}</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-muted">{t.positionNote}</p>
        </div>
        <div className="min-w-0 flex-[1_1_22rem]">
          <h3 id="map-strikes" className="font-bold">
            {t.strikes}
          </h3>
          <div className="mt-3 flex items-center gap-5 sm:gap-8">
            <Figure />
            <div className="card min-w-0 grow">
              <table aria-labelledby="map-strikes" className="w-full">
                <tbody>
                  {TARGETS.map((target) => (
                    <tr key={target} className="border-b border-line last:border-0">
                      <th scope="row" className="py-3 text-left font-semibold">
                        <span
                          aria-hidden="true"
                          className={`mr-2.5 inline-block size-3.5 ${TARGET_LOOK[target][1]}`}
                        />
                        {t.target[target]}
                        <span className="block text-sm font-normal text-muted">
                          {t.average(t.percent(percent(map.strikes[target].average)))}
                        </span>
                      </th>
                      <td className="num py-3 pl-2 text-right text-[1.375rem]">
                        {t.percent(percent(map.strikes[target].value))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      {closest && (
        <Link
          href={paths.similar(fighter.slug)}
          className="group mt-9 flex items-center gap-4 bg-fill p-3.5"
        >
          <FighterThumb fighter={closest.fighter} />
          <span className="min-w-0 grow">
            <span className="block font-bold group-hover:underline">{t.alike(fighter.name)}</span>{' '}
            <span className="block text-muted">
              {(closest.star ? t.closestStar : t.closest)(closest.fighter.name)}
            </span>
          </span>
          <span aria-hidden="true" className="text-2xl">
            →
          </span>
        </Link>
      )}
    </div>
  );
}
