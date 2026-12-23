import Form from "next/form";
import { MAX_NAME_LENGTH } from "@/modules/fights";
import { paths } from "@/lib/site";

/** Goes to the fighter, or to the list of names that match. */
export function FighterSearch({ id, className = "" }: { id: string; className?: string }) {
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
        autoComplete="off"
        maxLength={MAX_NAME_LENGTH}
        className="h-12 min-w-0 grow border border-r-0 border-muted/60 bg-charcoal px-4 text-bone placeholder:text-muted"
      />
      <button type="submit" className="h-12 shrink-0 cursor-pointer bg-lime px-5 font-bold text-charcoal hover:bg-bone">
        Search
      </button>
    </Form>
  );
}
