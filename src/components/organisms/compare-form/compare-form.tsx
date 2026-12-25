import { PairForm } from '@/components/molecules/pair-form/pair-form';
import { useT } from '@/i18n/server';
import { paths } from '@/lib/site';

/** Two names in, one comparison out. */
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
    <PairForm
      action={paths.compare()}
      fields={[
        { name: 'a', label: t.first, value: a },
        { name: 'b', label: t.second, value: b },
      ]}
      submit={t.submit}
      suggestions={suggestions}
    />
  );
}
