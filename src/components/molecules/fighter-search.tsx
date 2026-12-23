import Form from "next/form";
import { MAX_NAME_LENGTH } from "@/modules/fights";
import { paths } from "@/lib/site";

/** Goes to the fighter, or to the list of names that match. */
export function FighterSearch({ id, className = "", suggestions = [] }: { id: string; className?: string; suggestions?: readonly string[] }) {
  return (
    <Form action={paths.fighters()} role="search" className={`flex ${className}`}>
      <label htmlFor={id} className="sr-only">
        Find a fighter
      </label>
      <input
        id={id}
        name="name"
        type="search"
        required
        placeholder="Find a fighter"
        list={suggestions.length > 0 ? `${id}-names` : undefined}
        autoComplete="off"
        maxLength={MAX_NAME_LENGTH}
        className="h-12 min-w-0 grow border border-r-0 border-muted/60 bg-charcoal px-4 text-bone placeholder:text-muted"
      />
      <button type="submit" className="h-12 shrink-0 cursor-pointer bg-lime px-5 font-bold text-charcoal hover:bg-bone">
        Search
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
