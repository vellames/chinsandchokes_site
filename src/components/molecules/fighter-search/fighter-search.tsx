import { Form } from '@/components/atoms/form/form';
import { MAX_NAME_LENGTH } from '@/modules/fights';
import { useT } from '@/i18n/server';
import { paths } from '@/lib/site';

/** Goes to the fighter, or to the list of names that match. */
export function FighterSearch({
  id,
  className = '',
  suggestions = [],
}: {
  id: string;
  className?: string;
  suggestions?: readonly string[];
}) {
  const t = useT().parts.fighterSearch;
  return (
    <Form action={paths.fighters()} role="search" className={`flex ${className}`}>
      <label htmlFor={id} className="sr-only">
        {t.label}
      </label>
      <input
        id={id}
        name="name"
        type="search"
        required
        placeholder={t.label}
        list={suggestions.length > 0 ? `${id}-names` : undefined}
        autoComplete="off"
        maxLength={MAX_NAME_LENGTH}
        className="h-12 min-w-0 grow field border-r-0 px-4 placeholder:text-muted"
      />
      <button type="submit" className="h-12 shrink-0 cursor-pointer btn px-5">
        {t.submit}
      </button>
      {suggestions.length > 0 && (
        <datalist id={`${id}-names`}>
          {suggestions.map((name) => (
            <option key={name} value={name} />
          ))}
        </datalist>
      )}
    </Form>
  );
}
