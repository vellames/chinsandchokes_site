import { Form } from '@/components/atoms/form/form';
import { MAX_NAME_LENGTH } from '@/modules/fights';

export interface PairField {
  /** The parameter it becomes in the address. */
  readonly name: string;
  readonly label: string;
  readonly value: string;
}

/** Two names in, one page out. The suggested fighters are offered while typing; anyone else can be typed too. */
export function PairForm({
  action,
  fields,
  submit,
  suggestions,
}: {
  action: string;
  fields: readonly [PairField, PairField];
  submit: string;
  suggestions: readonly string[];
}) {
  return (
    <Form action={action} className="grid items-end gap-x-4 gap-y-4 sm:grid-cols-[1fr_1fr_auto]">
      {fields.map(({ name, label, value }) => (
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
        {submit}
      </button>
      <datalist id="compare-names">
        {suggestions.map((name) => (
          <option key={name} value={name} />
        ))}
      </datalist>
    </Form>
  );
}
