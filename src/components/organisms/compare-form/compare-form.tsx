import Form from 'next/form';
import { MAX_NAME_LENGTH } from '@/modules/fights';
import { useT } from '@/i18n/server';
import { paths } from '@/lib/site';

/** Two names in, one comparison out. The ranked fighters are offered while typing; anyone else can be typed too. */
export function CompareForm({
  a = '',
  b = '',
  suggestions,
}: {
  a?: string;
  b?: string;
  suggestions: readonly string[];
}) {
  const t = useT().profileParts.compareForm;
  return (
    <Form
      action={paths.compare()}
      className="grid items-end gap-x-4 gap-y-4 sm:grid-cols-[1fr_1fr_auto]"
    >
      {(
        [
          ['a', t.first, a],
          ['b', t.second, b],
        ] as const
      ).map(([name, label, value]) => (
        <div key={name}>
          <label htmlFor={`compare-${name}`} className="mb-1.5 block text-sm text-muted">
            {label}
          </label>
          <input
            key={value}
            id={`compare-${name}`}
            name={name}
            type="text"
            required
            list="compare-names"
            defaultValue={value}
            autoComplete="off"
            maxLength={MAX_NAME_LENGTH}
            className="h-12 w-full field px-4"
          />
        </div>
      ))}
      <button type="submit" className="h-12 cursor-pointer btn px-7">
        {t.submit}
      </button>
      <datalist id="compare-names">
        {suggestions.map((name) => (
          <option key={name} value={name} />
        ))}
      </datalist>
    </Form>
  );
}
